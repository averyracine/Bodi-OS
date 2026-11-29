---
type: system
title: Agent Operating Protocol
updated: 2026-11-29
authority: canonical
tags: [system, protocol]
---

# Agent Operating Protocol (v1)

Applies to every AI agent (Claude Code, Cowork, claude.ai, ChatGPT, Codex, Gemini, others) that reads or writes Avery OS.

## A. Read path: load as little as possible
1. **Read `00_Context/INDEX.md`** (about 1 page). It routes you.
2. **Pick the project** from `01_Projects/_PROJECT_INDEX.md` using its `aliases` and `keywords` columns. If none fits, say so. Don't guess.
3. **Read that project's `README.md` quick-read + "Current state" + "Agent handoff instructions"**, then `handoff.md` (if present). Stop there unless the task needs more.
4. **Go deeper only on demand**: `decisions.md`, `log.md`, `07_Sources/source-registry.md` → the original Drive or repo file. Originals are authoritative over vault summaries.
5. Read `00_Context/profile.md` / `working-style.md` only for writing, communication or prioritisation tasks.

Budget rule: before reading more than about 5 vault files for a single task, state why.

## B. Truth rules
- Every claim you write is either **✅ verified** (with date and source) or **❓ assumed**. Unmarked statements in "Current state" count as assumed.
- If a vault note conflicts with the original source, **trust the source**, report the conflict in your handoff, and file an inbox item. Don't silently "fix" either one.
- If `last_verified` is older than `review_every_days`, treat "Current state" as stale. Say so in your reply.

## C. Write path
| What | Where | Permission |
|---|---|---|
| Session handoff | `01_Projects/<p>/handoff.md` "Latest" block | Always allowed (overwrite your block, move old one to `log.md`) |
| Work log entry | `01_Projects/<p>/log.md` (append) | Always allowed |
| Status/tasks after completing work | project `README.md` §2, §7, §10 | Allowed. Bump `updated`; bump `last_verified` only if you actually checked |
| New decision Avery made in-session | `decisions.md` append, `Decided by: Avery` | Allowed |
| Decision *you* recommend | `decisions.md` with `Status: proposed`, or `08_Inbox/` | Allowed. Never mark accepted yourself |
| Changes to §1 Overview, §3 Objectives, §11 guardrails, anything in `00_Context/`, `_system/`, SOPs | `08_Inbox/YYYY-MM-DD-<slug>.md` proposal | **Needs Avery's approval** |
| New project | copy `_templates/project.md` into `01_Projects/<slug>/` + add an index row | Allowed with `authority: agent-proposed` |
| Deleting/renaming vault notes, editing originals in Drive/repos | n/a | **Never without explicit approval** |

### Conflict and duplicate safeguards
- **Search before creating**: `rg -il "<keyword>" avery-os/` (or the platform's search). If a note already covers the topic, extend it.
- **One canonical home per fact.** Elsewhere, link `[[note#heading]]`. Don't copy.
- **Git is the arbiter.** Pull before editing, commit small, and use a commit message like `vault(<project>): <what> [agent:<platform>]`. Agents without git write to `08_Inbox/` (or return a patch for Avery to paste). They never write to canonical notes.
- **Concurrent edits**: if `updated` changed since you read the file, re-read before writing. Never resolve a merge conflict by discarding the other side. Keep both and flag it.
- **Append-only files** (`decisions.md`, `log.md`): only append.

## D. Security rules (non-negotiable)
Never write any of the following into the vault. It's a git repo that several AI providers read.
- passwords, API keys, tokens, OAuth secrets, recovery codes (reference them as `see 1Password: <item name>`)
- bank/card numbers, tax IDs, SSNs, full financial statements
- patient information/PHI, before/after photos with identifiable people, clinical records
- third-party contact lists (lead phone numbers/emails). Link the Drive sheet instead
- full email bodies or full meeting transcripts. Store summaries and a source link only

If you encounter a secret in any source: don't copy it, don't echo it, tell Avery where it is, and recommend rotation. `scripts/vault_lint.py` and the CI secret scan will block commits that contain secret patterns.

## E. Session end checklist
1. Update `handoff.md` Latest block.
2. Update project §2 Current state, §7 tasks, §10 Recent changes.
3. Append decisions (accepted or proposed).
4. Run `python3 scripts/vault_lint.py` if you have a shell.
5. Tell Avery what changed, what's unverified, and what needs approval.
