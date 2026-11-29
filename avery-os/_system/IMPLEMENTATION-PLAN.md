---
type: system
title: Prioritised implementation plan
updated: 2026-11-29
authority: canonical
tags: [system, plan]
---

# Prioritised implementation plan

Effort: S ≈ under 1 h · M ≈ half a day · L ≈ 1–2 days. **[A]** = Avery must do or approve · **[Ag]** = an agent can do it.

## Phase 0: Security first (this week) · P0
| # | Task | Who | Effort |
|---|---|---|---|
| 0.1 | Rotate the CRM password stored in Drive "FunSculpting — Handoff for David DaVinci"; delete it from the doc; give David a read-only CRM role | [A] | S |
| 0.2 | Confirm the GitHub PAT exposed in an earlier chat (`COWORK-HANDOFF.md` step 1) is revoked | [A] | S |
| 0.3 | Adopt a password manager (if none) and record *item names only* in [[tech-stack]] | [A] | S |
| 0.4 | Move `before&after …mp4` to a restricted folder; confirm consent exists | [A] | S |
| 0.5 | Restrict sharing on the 9 lead sheets; decide a retention policy (delete after CRM confirms) | [A] | S |

## Phase 1: Stand up the vault (week 1) · P1
| # | Task | Who | Effort |
|---|---|---|---|
| 1.1 | **Review every ❓ in `00_Context/` and the project READMEs**; correct roles/titles (James vs Mike CEO), statuses (ClearSync, retainer, David) | [A] | M |
| 1.2 | Create a private repo `averyracine/avery-os`; move `avery-os/` to its root (history-preserving `git subtree split`); move the CI workflow to `.github/workflows/` | [Ag] with approval | S |
| 1.3 | Branch protection on `main` + CODEOWNERS for `00_Context/`, `_system/`, `05_SOPs/` | [A] | S |
| 1.4 | Install Obsidian → open the vault folder → Obsidian Git plugin (pull on open, push every 10 min). Templates folder = `_templates` | [A] | S |
| 1.5 | Local pre-commit hook: gitleaks + `vault_lint.py` | [Ag] | S |
| 1.6 | Phase 1b audit: run `scripts/local_inventory.py ~/Desktop ~/Downloads ~/Documents`, review `report.md`, then share the sanitised report with an agent to add to `07_Sources/` | [A] then [Ag] | M |
| 1.7 | Locate missing files (V8.2 deck, V8.1 Claim Register, Mike transcript), likely local or in Claude projects | [A] | S |

## Phase 2: Connect every AI platform (week 2) · P1
| # | Task | Who | Effort |
|---|---|---|---|
| 2.1 | Claude Code: open the vault clone; confirm `CLAUDE.md` → `@AGENTS.md` loads | [A] | S |
| 2.2 | Cowork: grant the local vault folder; add a global instruction "Read avery-os/AGENTS.md first" | [A] | S |
| 2.3 | claude.ai Project "Avery OS": GitHub integration on `00_Context/`, `_system/AGENT-PROTOCOL.md`, `01_Projects/_PROJECT_INDEX.md`; project instructions = [[session-bootstrap]] Variant A | [A] | S |
| 2.4 | ChatGPT Project "Avery OS": GitHub app (read) or an upload of `00_Context/` + protocol; instructions = bootstrap Variant B. Check whether your plan has Developer-mode MCP | [A] | S |
| 2.5 | Codex: point it at the repo. `AGENTS.md` loads natively | [A] | S |
| 2.6 | Per-platform fine-grained tokens (read-only for chat tools) | [A] | S |

## Phase 3: Make it self-maintaining (weeks 3–4) · P2
Workflows A2, A4–A10 in [[AUTOMATION]]. Order: **A2 daily brief → A4 Fireflies→inbox (after fixing billing) → A10 weekly maintenance PR → A6 decision extraction → A7 Drive indexing → A12 Gmail filters.**

## Phase 4: Reorganise originals (weeks 3–6, in approval batches) · P2
[[FOLDER-ARCHITECTURE]] §2: batch 1 (root files → folders, duplicates → `_Archive`), batch 2 (renames), batch 3 (Gmail labels). An agent with the Drive connector prepares a move list; Avery approves; the agent executes, skipping files it can't move, and records every move in `07_Sources/` so the links in the source registry stay valid.

## Phase 5: Scale (when the vault exceeds ~300 notes or retrieval hurts) · P3
Local semantic search (qmd or basic-memory) as MCP for Claude Code/Codex · write-capable MCP for chat tools · n8n event pipelines (Calendly/financing → Supabase → weekly counts).

## Decisions needed from Avery
- **R-01** Make the vault its own private repo (recommended), or keep it inside `Bodi-OS`?
- **R-02** Consolidate Google identities: which account is canonical for Drive going forward (ISS vs IPW)?
- **R-03** Obsidian Sync for phone editing (paid), or desktop-only plus GitHub mobile for reading?
- **R-04** May agents commit handoff/log updates directly to `main`, or must everything go through PRs?
