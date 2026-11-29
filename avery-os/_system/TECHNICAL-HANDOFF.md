---
type: system
title: Technical handoff for Claude Code / Codex
updated: 2026-11-29
authority: canonical
tags: [system, handoff]
---

# Technical handoff: Claude Code / Codex

**Goal:** finish standing up Avery OS. Read `AGENTS.md`, `_system/AGENT-PROTOCOL.md` and `_system/IMPLEMENTATION-PLAN.md` first.

## What exists (2026-11-29)
- The vault lives at `avery-os/` inside `averyracine/Bodi-OS`, on branch `claude/determined-heisenberg-7xxwcn` (draft PR).
- `scripts/vault_lint.py` (stdlib only): lint, `--index`, `--brief`, `--json`. Checks: required YAML per `type`, project `status` enum, broken `[[links]]` (code spans ignored), staleness (`last_verified` + `review_every_days`), duplicate filenames/titles, secret patterns (errors), bulk phones/emails (warnings), oversized context notes.
- `scripts/local_inventory.py`: read-only local folder audit → CSV + report.
- `.github/workflows/vault-maintenance.yml`: gitleaks + lint + index-current check + weekly brief artifact. **Inert until moved to a repo root.**
- 10 project notes, global context, templates, protocol, security, cross-platform, automation and folder-architecture docs.

## Tasks, in order
1. **Extract to its own repo** (after Avery approves R-01):
   ```bash
   git subtree split --prefix=avery-os -b avery-os-export
   ```
   Then push that branch to a new private repo `averyracine/avery-os` as `main`. Do not delete `avery-os/` from `Bodi-OS` until Avery confirms the new repo works.
2. **Pre-commit hook** (`.githooks/pre-commit` + `git config core.hooksPath .githooks`):
   ```bash
   #!/usr/bin/env bash
   set -e
   command -v gitleaks >/dev/null && gitleaks git --pre-commit --staged --redact -v
   python3 scripts/vault_lint.py
   ```
3. **`.obsidian/` baseline**: commit only `app.json`, `templates.json`, `core-plugins.json`. `.gitignore` already excludes workspace/cache files.
4. **CODEOWNERS**: `/00_Context/ @averyracine`, `/_system/ @averyracine`, `/05_SOPs/ @averyracine`.
5. **Daily brief automation (A2):** a Claude scheduled task on weekdays that runs `python3 scripts/vault_lint.py --brief`, adds today's Calendar events (titles only) and sends the brief to Avery. No vault writes.
6. **Weekly maintenance (A10):** a scheduled task that pulls, runs lint, reviews `08_Inbox/` and stale notes, and opens one PR titled `vault: weekly maintenance YYYY-MM-DD`. It never merges.
7. **Fireflies → inbox (A4)**, once billing is fixed: daily, for meetings in the last 24 h, write `08_Inbox/meeting-<date>-<slug>.md` from `_templates/meeting-summary.md`. Use **summary + link only**; no transcript, no prospect or candidate contact details.

## Acceptance tests
- `python3 scripts/vault_lint.py` exits 0 on `main`.
- `python3 scripts/vault_lint.py --index && git diff --exit-code 01_Projects/_PROJECT_INDEX.md` passes.
- A test file containing a fake `ghp_…` token makes the linter exit 1.
- A fresh agent given only "read AGENTS.md, then tell me the status of the FunSculpting deck" reaches `funsculpting-presentation-v9/README.md` in ≤4 file reads.

## Guardrails
No Drive moves, renames, shares or trashes without an approved move list. Never open the T3 sources listed in `07_Sources/source-registry.md`. Never copy lead/candidate/patient data. Commit format: `vault(<area>): <change> [agent:<platform>]`.
