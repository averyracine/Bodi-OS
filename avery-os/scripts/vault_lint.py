#!/usr/bin/env python3
"""Avery OS vault maintenance: lint, index, brief.

Zero dependencies (stdlib only) so it runs in CI, Codex cloud, Claude Code, or locally.

  python3 scripts/vault_lint.py            # lint (exit 1 on errors)
  python3 scripts/vault_lint.py --index    # regenerate 01_Projects/_PROJECT_INDEX.md
  python3 scripts/vault_lint.py --brief    # print daily context brief (Markdown)
  python3 scripts/vault_lint.py --json     # lint results as JSON (for automations)
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TODAY = dt.date.today()
SKIP_DIRS = {".git", ".obsidian", ".trash", "node_modules", "_templates"}

REQUIRED = {
    "project": ["id", "title", "status", "priority", "updated", "last_verified", "authority", "sensitivity"],
    "sop": ["id", "title", "updated", "last_verified"],
    "prompt": ["id", "title", "updated"],
    "decision-log": ["project", "updated"],
    "handoff": ["project", "updated"],
    "context": ["title", "updated", "last_verified"],
    "inbox": ["target", "status", "created"],
}
VALID_STATUS = {"idea", "active", "blocked", "paused", "done", "archived"}

# Secret / sensitive-data patterns. High-confidence => error, heuristics => warning.
SECRET_PATTERNS = [
    ("github token", r"\b(gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})"),
    ("anthropic key", r"\bsk-ant-[A-Za-z0-9_\-]{20,}"),
    ("openai key", r"\bsk-(proj-)?[A-Za-z0-9]{32,}"),
    ("stripe live key", r"\b[rs]k_live_[A-Za-z0-9]{20,}"),
    ("google api key", r"\bAIza[0-9A-Za-z_\-]{35}\b"),
    ("aws access key", r"\bAKIA[0-9A-Z]{16}\b"),
    ("slack token", r"\bxox[baprs]-[A-Za-z0-9-]{10,}"),
    ("private key", r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    ("jwt", r"\beyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}"),
    ("password assignment", r"(?i)\b(password|passwd|pwd|secret)\s*[:=]\s*['\"]?[^\s'\"`<>{}]{6,}"),
    ("ssn", r"\b\d{3}-\d{2}-\d{4}\b"),
]
PHONE = re.compile(r"(?<!\d)(\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}(?!\d)")
EMAIL = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
CARD = re.compile(r"\b(?:\d[ -]?){13,19}\b")
WIKILINK = re.compile(r"\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]")
FM = re.compile(r"\A---\n(.*?)\n---\n", re.S)


def luhn(num: str) -> bool:
    digits = [int(c) for c in num if c.isdigit()]
    if not 13 <= len(digits) <= 19:
        return False
    s = 0
    for i, d in enumerate(reversed(digits)):
        if i % 2:
            d *= 2
            d -= 9 if d > 9 else 0
        s += d
    return s % 10 == 0


def parse_frontmatter(text: str) -> dict:
    """Minimal YAML subset: `key: value`, inline lists, quoted strings, trailing comments."""
    m = FM.match(text)
    if not m:
        return {}
    out: dict = {}
    for line in m.group(1).splitlines():
        if not line.strip() or line.lstrip().startswith("#") or line.startswith(" "):
            continue
        if ":" not in line:
            continue
        key, val = line.split(":", 1)
        val = re.sub(r"\s+#.*$", "", val).strip()
        if val.startswith("[") and val.endswith("]"):
            items = [v.strip().strip("'\"") for v in val[1:-1].split(",")]
            out[key.strip()] = [i for i in items if i]
        else:
            out[key.strip()] = val.strip("'\"")
    return out


def to_date(v) -> dt.date | None:
    try:
        return dt.date.fromisoformat(str(v)[:10])
    except ValueError:
        return None


def iter_notes():
    for p in sorted(ROOT.rglob("*.md")):
        if any(part in SKIP_DIRS for part in p.relative_to(ROOT).parts):
            continue
        yield p


def load():
    notes = []
    for p in iter_notes():
        text = p.read_text(encoding="utf-8", errors="replace")
        notes.append({"path": p, "rel": str(p.relative_to(ROOT)), "text": text, "fm": parse_frontmatter(text)})
    return notes


def lint(notes):
    errors, warnings = [], []
    stems = defaultdict(list)
    titles = defaultdict(list)
    for n in notes:
        stems[n["path"].stem.lower()].append(n["rel"])
        if n["fm"].get("title"):
            titles[n["fm"]["title"].strip().lower()].append(n["rel"])
    all_targets = set(stems) | {n["rel"][:-3].lower() for n in notes}
    # folder notes: [[funsculpting-provider-sales]] -> 01_Projects/funsculpting-provider-sales/README.md
    all_targets |= {n["path"].parent.name.lower() for n in notes if n["path"].name == "README.md"}

    for n in notes:
        rel, fm, text = n["rel"], n["fm"], n["text"]
        typ = fm.get("type")
        # required fields
        for field in REQUIRED.get(typ, []):
            if not fm.get(field):
                errors.append(f"{rel}: missing frontmatter `{field}` for type `{typ}`")
        if typ == "project" and fm.get("status") and fm["status"] not in VALID_STATUS:
            errors.append(f"{rel}: invalid status `{fm['status']}`")
        if fm.get("sensitivity") == "restricted":
            errors.append(f"{rel}: sensitivity=restricted content must not live in this vault (store a pointer only)")
        # staleness
        lv, every = to_date(fm.get("last_verified")), fm.get("review_every_days")
        if lv and every and str(every).isdigit() and fm.get("status") not in {"done", "archived"}:
            age = (TODAY - lv).days
            if age > int(every):
                warnings.append(f"{rel}: STALE — last verified {age}d ago (review every {every}d)")
        # broken links
        body = FM.sub("", text, count=1)
        nocode = re.sub(r"`[^`\n]*`", "", re.sub(r"```.*?```", "", text, flags=re.S))
        for target in WIKILINK.findall(nocode):
            t = target.strip().rstrip("\\").lower().removesuffix(".md")
            if t and t not in all_targets and Path(t).name not in stems:
                warnings.append(f"{rel}: broken link [[{target}]]")
        # secrets
        for name, pat in SECRET_PATTERNS:
            for m in re.finditer(pat, text):
                snippet = m.group(0)[:6] + "…"
                errors.append(f"{rel}: possible {name} ({snippet}) — remove and rotate if real")
        for m in CARD.finditer(body):
            if luhn(m.group(0)):
                errors.append(f"{rel}: possible payment card number")
        phones = PHONE.findall(body)
        emails = [e for e in EMAIL.findall(body) if not e.endswith(("@anthropic.com", "@example.com"))]
        if len(phones) >= 3:
            warnings.append(f"{rel}: {len(phones)} phone numbers — contact lists belong in Drive, link instead")
        if len(emails) >= 5:
            warnings.append(f"{rel}: {len(emails)} email addresses — avoid storing contact lists")
        if len(text) > 40_000 and typ in {"project", "context"}:
            warnings.append(f"{rel}: {len(text)//1000}k chars — too long for agent context; split or move detail to log/sources")

    for k, v in stems.items():
        if len(v) > 1 and k not in {"readme", "decisions", "handoff", "log", "index"}:
            warnings.append(f"duplicate filename `{k}`: {', '.join(v)}")
    for k, v in titles.items():
        if len(v) > 1:
            warnings.append(f"duplicate title `{k}`: {', '.join(v)}")
    pending = [n["rel"] for n in notes if n["fm"].get("type") == "inbox" and n["fm"].get("status") == "pending"]
    return errors, warnings, pending


def projects(notes):
    rows = []
    for n in notes:
        fm = n["fm"]
        if fm.get("type") != "project":
            continue
        rows.append({**fm, "rel": n["rel"], "text": n["text"]})
    order = {"P0": 0, "P1": 1, "P2": 2, "P3": 3}
    status_order = {"active": 0, "blocked": 1, "paused": 2, "idea": 3, "done": 4, "archived": 5}
    rows.sort(key=lambda r: (status_order.get(r.get("status"), 9), order.get(r.get("priority"), 9), r.get("id", "")))
    return rows


def quickread(text: str) -> str:
    m = re.search(r"^> \*\*Agent quick-read[^*]*\*\*\s*(.+)$", text, re.M)
    txt = m.group(1).strip() if m else ""
    txt = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]+)\]\]", r"\1", txt).replace("|", "/")
    return txt if len(txt) <= 220 else txt[:217].rsplit(" ", 1)[0] + "…"


def write_index(notes):
    rows = projects(notes)
    # deterministic: date = newest project update, so CI's "index is current" check is stable
    newest = max((str(r.get("updated", "")) for r in rows), default=str(TODAY))
    lines = [
        "---", "type: index", "title: Master Project Index", f"updated: {newest}",
        "authority: generated", "tags: [index]", "---", "",
        "# Master Project Index",
        "",
        "> Generated by `scripts/vault_lint.py --index` from each project's frontmatter. **Do not hand-edit**; edit the project README instead.",
        "> Agents: match the task to a row using **aliases/keywords**, then open only that project's README.",
        "",
        "| Project | Status | Pri | Business | Aliases / keywords | Last verified | Quick-read |",
        "|---|---|---|---|---|---|---|",
    ]
    for r in rows:
        link = f"[[{Path(r['rel']).parent.as_posix()}/README\\|{r.get('title', r.get('id'))}]]"
        kw = ", ".join((r.get("aliases") or []) + (r.get("keywords") or []))
        biz = str(r.get("business", "")).replace("[[", "").replace("]]", "")
        lines.append(f"| {link} | {r.get('status','')} | {r.get('priority','')} | {biz} | {kw} | {r.get('last_verified','')} | {quickread(r['text'])} |")
    out = ROOT / "01_Projects" / "_PROJECT_INDEX.md"
    out.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"wrote {out.relative_to(ROOT)} ({len(rows)} projects)")


def brief(notes):
    errors, warnings, pending = lint(notes)
    rows = [r for r in projects(notes) if r.get("status") in {"active", "blocked"}]
    print(f"# Avery OS: daily brief ({TODAY})\n")
    print("## Active projects")
    for r in rows:
        print(f"- **{r.get('title')}** ({r.get('status')}, {r.get('priority')}): {quickread(r['text'])}")
        open_tasks = [t.replace("**", "") for t in re.findall(r"^- \[ \] (\*{0,2}P0.*)$", r["text"], re.M)]
        for t in open_tasks[:5]:
            print(f"  - [ ] {t}")
    stale = [w for w in warnings if "STALE" in w]
    if stale:
        print("\n## Stale (needs re-verification)")
        for s in stale:
            print(f"- {s}")
    if pending:
        print("\n## Pending inbox proposals (need Avery)")
        for p in pending:
            print(f"- {p}")
    if errors:
        print(f"\n## ⚠️ {len(errors)} lint errors. Run `python3 scripts/vault_lint.py`")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--index", action="store_true")
    ap.add_argument("--brief", action="store_true")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()
    notes = load()
    if a.index:
        write_index(notes)
        return 0
    if a.brief:
        brief(notes)
        return 0
    errors, warnings, pending = lint(notes)
    if a.json:
        print(json.dumps({"errors": errors, "warnings": warnings, "pending_inbox": pending}, indent=2))
    else:
        for e in errors:
            print(f"ERROR   {e}")
        for w in warnings:
            print(f"WARN    {w}")
        print(f"\n{len(notes)} notes · {len(errors)} errors · {len(warnings)} warnings · {len(pending)} pending inbox")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
