#!/usr/bin/env python3
"""READ-ONLY inventory of local folders (Desktop, Downloads, Documents, project dirs).

Never moves, renames, opens-for-write or uploads anything. File *contents* are only
read for hashing (duplicate detection); nothing is printed from inside files.

  python3 scripts/local_inventory.py ~/Desktop ~/Downloads ~/Documents --out ~/avery-local-inventory
  -> inventory.csv (every file) + report.md (duplicates, naming issues, sensitive-looking names, stale)

Review report.md yourself before giving it to any AI. Paths can reveal private info.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import hashlib
import os
import re
from collections import Counter, defaultdict
from pathlib import Path

SKIP = {".git", "node_modules", ".Trash", "Library", ".cache", "__pycache__", ".venv", "venv"}
SENSITIVE = re.compile(r"(?i)(passw|credential|secret|token|api[_ -]?key|\.env$|\.pem$|\.key$|tax|w-?2|1099|ssn|passport|license|bank|statement|invoice|payroll|patient|phi|medical|lab[_ -]?result|contract|nda|agreement)")
BAD_NAME = re.compile(r"(?i)(^untitled|^document\d*|^image\d*|copy( \d+)?\.|\(\d+\)\.|final[_ -]?final|^scan|^img_\d+|\.md\.(docx|pdf)$)")
AI_EXPORT = re.compile(r"(?i)(conversations\.json|chat.?export|claude.*export|chatgpt|transcript)")
HASH_MAX = 200 * 1024 * 1024  # don't hash files > 200 MB


def sha1(p: Path) -> str:
    h = hashlib.sha1()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("roots", nargs="+")
    ap.add_argument("--out", default="avery-local-inventory")
    ap.add_argument("--no-hash", action="store_true")
    a = ap.parse_args()
    out = Path(a.out).expanduser()
    out.mkdir(parents=True, exist_ok=True)
    rows, by_hash, by_name = [], defaultdict(list), defaultdict(list)
    now = dt.datetime.now()
    for root in a.roots:
        root = Path(root).expanduser()
        for dirpath, dirnames, filenames in os.walk(root):
            dirnames[:] = [d for d in dirnames if d not in SKIP and not d.startswith(".")]
            for fn in filenames:
                p = Path(dirpath) / fn
                try:
                    st = p.stat()
                except OSError:
                    continue
                digest = ""
                if not a.no_hash and 0 < st.st_size <= HASH_MAX:
                    try:
                        digest = sha1(p)
                    except OSError:
                        pass
                mtime = dt.datetime.fromtimestamp(st.st_mtime)
                r = {
                    "path": str(p), "root": str(root), "top": p.relative_to(root).parts[0] if p.parent != root else "(root)",
                    "name": fn, "ext": p.suffix.lower(), "size": st.st_size, "modified": mtime.date().isoformat(),
                    "age_days": (now - mtime).days, "sha1": digest,
                    "flag_sensitive": bool(SENSITIVE.search(fn)), "flag_badname": bool(BAD_NAME.search(fn)),
                    "flag_ai_export": bool(AI_EXPORT.search(fn)),
                }
                rows.append(r)
                if digest:
                    by_hash[digest].append(r)
                by_name[re.sub(r"(?i)( ?\(\d+\)| copy( \d+)?|[_ -]v?\d+(\.\d+)*|[_ -]final)", "", p.stem).lower()].append(r)
    with (out / "inventory.csv").open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) if rows else ["path"])
        w.writeheader()
        w.writerows(rows)
    dups = [v for v in by_hash.values() if len(v) > 1]
    versions = [v for v in by_name.values() if len(v) > 2]
    L = [f"# Local inventory ({now.date()})\n", f"Roots: {', '.join(a.roots)}  \nFiles: {len(rows)}  \nTotal size: {sum(r['size'] for r in rows)/1e9:.2f} GB\n"]
    L.append("## Files per top-level folder\n")
    for (root, top), n in Counter((r["root"], r["top"]) for r in rows).most_common(40):
        L.append(f"- `{root}/{top}`: {n}")
    L.append("\n## Extensions\n" + ", ".join(f"{e or '(none)'}: {n}" for e, n in Counter(r["ext"] for r in rows).most_common(20)))
    L.append(f"\n## Exact duplicates ({len(dups)} sets, {sum(len(v)-1 for v in dups)} redundant files)\n")
    for v in sorted(dups, key=lambda v: -v[0]["size"])[:60]:
        L.append(f"- {v[0]['size']/1e6:.1f} MB × {len(v)}: " + " | ".join(f"`{r['path']}`" for r in v))
    L.append(f"\n## Version clusters (same base name, 3+ files): {len(versions)}\n")
    for v in versions[:40]:
        L.append("- " + " | ".join(f"`{r['name']}` ({r['modified']})" for r in sorted(v, key=lambda r: r["modified"])))
    for flag, title in [("flag_sensitive", "Sensitive-looking names: do NOT give to AI; consider password manager / restricted folder"),
                        ("flag_ai_export", "AI conversation exports / transcripts (candidates for summarising into the vault)"),
                        ("flag_badname", "Poorly named files")]:
        hits = [r for r in rows if r[flag]]
        L.append(f"\n## {title} ({len(hits)})\n")
        L += [f"- `{r['path']}`" for r in hits[:80]]
    stale = [r for r in rows if r["top"] in {"(root)"} and r["age_days"] > 180]
    L.append(f"\n## Loose files older than 180 days at a root ({len(stale)})\n")
    L += [f"- `{r['path']}` ({r['modified']})" for r in stale[:80]]
    (out / "report.md").write_text("\n".join(L) + "\n")
    print(f"wrote {out/'inventory.csv'} and {out/'report.md'} ({len(rows)} files)")


if __name__ == "__main__":
    main()
