---
type: system
title: Avery OS
updated: 2026-11-29
authority: canonical
tags: [system]
---

# Avery OS

A persistent, provider-neutral knowledge vault that gives every AI agent (Claude Code, Cowork, claude.ai, ChatGPT, Codex and whatever comes next) the same context about Avery's businesses, projects, decisions and preferences, without re-explaining.

**Plain Markdown + YAML in a private git repo. Obsidian is the human UI. `AGENTS.md` is the universal entry point.**

| Start here | For |
|---|---|
| `AGENTS.md` → `00_Context/INDEX.md` | Agents (auto-loaded) |
| `07_Sources/inventory-2026-11-29.md` | Deliverable 1: audit of existing sources |
| `_system/FOLDER-ARCHITECTURE.md` | Deliverables 2–3: cloud/local folders + vault design |
| `_templates/` | Deliverable 4: project, decision, handoff, SOP, prompt and meeting templates |
| `_system/CROSS-PLATFORM.md` | Deliverable 5: how each AI platform reads and writes |
| `_system/AGENT-PROTOCOL.md` | Deliverable 6: rules for every agent |
| `_system/AUTOMATION.md` | Deliverable 7: maintenance + sync roadmap |
| `_system/SECURITY.md` | Deliverable 8: tiers, controls, incident playbook |
| `_system/IMPLEMENTATION-PLAN.md` | Deliverable 9: phased plan + decisions needed |
| `_system/TECHNICAL-HANDOFF.md` | Deliverable 10: next steps for Claude Code / Codex |

```bash
python3 scripts/vault_lint.py           # health check
python3 scripts/vault_lint.py --index   # rebuild the master project index
python3 scripts/vault_lint.py --brief   # daily brief
```
