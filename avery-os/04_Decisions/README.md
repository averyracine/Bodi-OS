---
type: decision-log
project: "[[avery-os]]"
updated: 2026-11-29
authority: canonical
tags: [decisions]
---

# Cross-project decisions

Append-only. Project-specific decisions live in each project's `decisions.md`.

## G-001: Git-based Markdown vault as the shared AI context layer
- **Date:** 2026-11-29
- **Status:** proposed (needs Avery)
- **Decided by:** agent-proposed
- **Context:** Avery uses Claude Code, Cowork, claude.ai, ChatGPT and Codex, and wants shared context without lock-in. Not every platform can read local files.
- **Decision:** a private GitHub repo of Markdown + YAML is canonical; Obsidian is the editor; `AGENTS.md` is the entry point; originals stay in Drive/Gmail/Fireflies, referenced by pointer.
- **Alternatives considered:** Obsidian + Google Drive sync (conflict-prone, weak connector support for .md); a Notion/hosted KB (provider lock-in, connector failed here); a vector DB first (premature at this size).
- **Consequences:** chat tools get read access via GitHub and write back through handoff blocks; agentic tools commit directly.
- **Source:** `_system/CROSS-PLATFORM.md`
