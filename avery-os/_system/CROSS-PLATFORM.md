---
type: system
title: Cross-platform AI access architecture
updated: 2026-11-29
authority: canonical
tags: [system, architecture]
---

# Cross-platform AI access architecture

Evidence: [[ai-platform-access-2026-11]] (full matrix + sources). Labels: **[N]** native today · **[3P]** third-party/community · **[C]** custom build · **[?]** unverified.

## Verdict: Obsidian alone isn't enough
Obsidian is a good **editor and viewer**, but no AI platform reaches it the same way. The thing every platform *can* reach is a **private GitHub repo of plain Markdown**:
- Agentic tools (Claude Code local/cloud, Codex CLI/cloud, Gemini CLI, Cursor) clone it and commit to it **[N]**.
- Chat tools reach it through GitHub integrations (claude.ai, read-only **[N]**; ChatGPT GitHub app, read **[N/?]**) or through GitHub's remote MCP server **[N/?]**.

**So the architecture is: git repo = source of truth · Obsidian = human UI · AGENTS.md + INDEX.md = universal entry point · Drive/Gmail/Fireflies = systems of record, referenced by pointer.** None of this depends on one AI provider. Every file is plain Markdown + YAML that any tool can read.

```
          ┌────────────── systems of record (T2/T3 stay here) ──────────────┐
          │  Google Drive (ISS)   Gmail/Calendar (IPW)   Fireflies   Calendly │
          └───────────────▲─────────────── pointers + summaries ─────────────┘
                          │ (connectors, on demand, per task)
 Obsidian desktop ──git──►│◄── private GitHub repo `avery-os` (canonical T1) ──►  Claude Code / Codex / Gemini / Cursor
 (Obsidian Git plugin)    │        AGENTS.md → 00_Context/INDEX.md → project      (clone, read, commit, PR)
 Phone: Obsidian Sync ────┘        CI: vault_lint + gitleaks + weekly brief
 (bridged by ONE desktop)                         │
                                                  ├──► claude.ai Project (GitHub integration, read) → handoff pasted back
                                                  ├──► Cowork (mounted folder = read/write)
                                                  └──► ChatGPT Project (GitHub app read / dev-mode MCP if plan allows)
```

## Platform playbook
| Platform | How it gets context | How it writes back | Status |
|---|---|---|---|
| **Claude Code (local)** | Opens the vault clone; `CLAUDE.md` → `@AGENTS.md` auto-loads | Commits directly; small commits | [N] |
| **Claude Code (web/cloud)** | Session on the `avery-os` repo; same files | Branch + PR (or direct commits for handoff/log) | [N] |
| **Claude Cowork / desktop** | Grant the local vault folder; or the GitHub connector | Edits files in the folder; Obsidian Git commits | [N] |
| **claude.ai Projects** | Project with the GitHub integration, scoped to `00_Context/`, `_system/AGENT-PROTOCOL.md`, `01_Projects/_PROJECT_INDEX.md` (+ the active project). Manual "Sync now" | Returns a HANDOFF block ([[session-bootstrap]]); Avery or an agent commits it | [N] read · [C/?] write via MCP |
| **ChatGPT** | Project files (upload a snapshot of `00_Context/`) or the GitHub app | HANDOFF block pasted back; dev-mode MCP writes only if your plan has it | [N] read · [?] write |
| **Codex CLI / cloud** | `AGENTS.md` hierarchy, native | Commits / PRs | [N] |
| **Gemini CLI, Cursor, others** | `AGENTS.md` (Cursor native; Gemini via `contextFileName` setting) | Commits | [N] |
| **Any future tool** | Point it at `AGENTS.md`. If it can't read files, use [[session-bootstrap]] Variant B | HANDOFF block | n/a |

## Component decisions
| Concern | Recommendation | Why / rejected alternatives |
|---|---|---|
| Storage & sync | **Git (GitHub private)** for desktop + agents. **Obsidian Sync** only if you need mobile editing, bridged by one always-on desktop | Google Drive sync of a vault risks silent conflicts, and Drive connectors may not read `.md` [?]. Never run two sync layers live on the same files |
| Version control | Git, with small commits and a `vault(<area>): … [agent:<platform>]` message | Gives every agent edit an audit trail and makes every edit revertible |
| Instructions | One `AGENTS.md`; `CLAUDE.md` imports it | AGENTS.md is the cross-tool standard (Linux Foundation AAIF) |
| Index / retrieval | `00_Context/INDEX.md` + the generated `_PROJECT_INDEX.md` + ripgrep | Free, and works on every platform. llms.txt adds nothing here |
| Semantic search | **Defer.** Revisit when the vault exceeds about 300 notes. Then use local **qmd** or **basic-memory** as MCP for Claude Code/Codex [3P] | Paid or remote vector stores aren't justified at this size, and their HTTP MCPs often ship without auth |
| Obsidian ↔ agents | Filesystem (agents edit files) **[N]**. Obsidian CLI for link-safe renames **[N]** | Local REST API + MCP bridges are [3P] and local-only. Exposing them remotely is [C] and a security risk |
| Drive integration | Keep originals in Drive. The vault holds `07_Sources/source-registry.md` pointers. Agents with the Drive connector fetch originals on demand | Avoids duplicate, stale copies |
| Platform memory | Treat ChatGPT/Claude memory as a **cache**. Durable facts go to the vault | Memory is per-vendor and opaque, and isn't portable |
| Permissions | Per-platform fine-grained tokens; read-only for chat tools; branch protection + CODEOWNERS on `00_Context/`, `_system/` | See [[SECURITY]] |

## Supported today vs custom build
- **Works today, no code:** git vault, AGENTS.md/CLAUDE.md loading, Claude Code + Codex read/write, Cowork folder access, claude.ai/ChatGPT read via GitHub, paste-in bootstrap.
- **Small custom pieces (included in this repo):** `scripts/vault_lint.py` (index, lint, staleness, secret patterns, daily brief) and a CI workflow.
- **Custom builds, only if needed later:** a write-capable remote MCP for chat tools (e.g. GitHub remote MCP with a scoped PAT, or a small authenticated server); semantic search MCP; an n8n pipeline from Fireflies/Calendly into `08_Inbox/`.

## Still to verify (couldn't confirm from docs)
ChatGPT Developer-mode plan availability and GitHub-app write support · custom MCP in Codex cloud · whether claude.ai's Drive connector reads `.md` · whether Cowork scheduled tasks need the desktop awake.
