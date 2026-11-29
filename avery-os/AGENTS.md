# Avery OS: agent entry point

You are working in **Avery OS**, Avery's persistent knowledge vault (Markdown + YAML, Obsidian-compatible, git-versioned).
This file is auto-loaded by Codex, Cursor, Gemini CLI and others. `CLAUDE.md` imports it for Claude.

**Before doing anything:**
1. Read `00_Context/INDEX.md`, which routes you to the right project.
2. Follow `_system/AGENT-PROTOCOL.md`: read minimally, mark claims ✅ verified / ❓ assumed, write handoffs, and propose (don't apply) changes to canonical context.
3. Never store secrets, financial account data, patient information or third-party contact lists here. See `_system/SECURITY.md`.

**Key commands (if you have a shell):**
- `python3 scripts/vault_lint.py`: validate frontmatter, links, staleness, duplicates and secret patterns
- `python3 scripts/vault_lint.py --index`: regenerate `01_Projects/_PROJECT_INDEX.md` from project frontmatter
- `python3 scripts/vault_lint.py --brief`: print a daily context brief (active projects, P0 tasks, stale notes, pending inbox)

**Commit format:** `vault(<area>): <change> [agent:<platform>]`. Keep commits small, never force-push, and never rewrite `decisions.md` or `log.md` history.
