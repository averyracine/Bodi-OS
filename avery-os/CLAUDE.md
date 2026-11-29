@AGENTS.md

## Claude-specific notes
- In Claude Code, `@path` imports load files eagerly, so don't add more imports here. Keep context lean and read project files on demand.
- Cowork/desktop: if the vault folder is mounted, use it directly. Otherwise use the GitHub connector against the vault repo.
- claude.ai Projects: upload `00_Context/*` and `_system/AGENT-PROTOCOL.md` as project knowledge. Writeback = return a handoff block for Avery to paste, or an inbox file via GitHub.
