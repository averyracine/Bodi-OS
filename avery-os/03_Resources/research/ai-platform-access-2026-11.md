---
type: resource
title: AI platform context-access research (Nov 2026)
updated: 2026-11-29
last_verified: 2026-11-29
review_every_days: 60
authority: canonical
tags: [research, ai-platforms]
---

> Snapshot research. Platform capabilities change fast; re-verify before relying on any single row. OpenAI docs were unreachable from the research session, so ChatGPT/Codex rows are lower-confidence.

# Making a Markdown/Obsidian vault shared context across AI platforms (state as of 2026-11-29)

Legend: **[N]** = supported natively today · **[3P]** = via third-party/community tool · **[C]** = requires custom build · **[?]** = unverified / docs ambiguous or conflicting

**Research limits.** In this session `help.openai.com`, `developers.openai.com` and `learn.chatgpt.com` could not be resolved (blocked by the sandbox network policy). Every OpenAI claim below therefore comes from search-result snippets of those pages plus third-party coverage, not from a full read, so treat the OpenAI rows as lower confidence. I read the Anthropic docs (code.claude.com, claude.com/docs, support.claude.com) directly.

---

## 1. Capability matrix

| Platform / surface | (a) Local files | (b) MCP | (c) GitHub | (d) Google Drive | (e) Auto-loaded instruction file | (f) Write-back | (g) Memory |
|---|---|---|---|---|---|---|---|
| **Claude Code CLI / IDE / Desktop "Local"** | Yes, the working dir plus `--add-dir` [N] | Local stdio + remote HTTP/SSE [N] | Via `git`/`gh` in the shell; the official GitHub remote MCP also works [N] | Through a claude.ai connector or MCP [N/?] | `CLAUDE.md` (user, project, subdir-on-demand, `.claude/rules/`), `@imports` up to 4 hops. Reads `AGENTS.md` natively when no CLAUDE.md is present (v2.1.277+), or both together if configured [N] | Full: edits, commits, pushes [N] | Auto memory `MEMORY.md` (first 200 lines/25KB loaded) [N] |
| **Claude Code cloud (claude.ai/code, mobile, `--cloud`)** | No. Clones GitHub repos into a VM; a local repo can be uploaded as a bundle [N] | Repo `.mcp.json` servers (single-repo session) and claude.ai connectors (routed via Anthropic) [N] | Native via the GitHub App or `/web-setup`; push and PR [N] | Via a claude.ai connector [N] | Same CLAUDE.md/AGENTS.md rules from the repo; user-scope `~/.claude` is not present [N] | Commits, pushes, PRs, auto-fix [N] | Repo-committed files only. Auto memory scope in cloud not verified [?] |
| **Claude Cowork (desktop)** | Yes, folders you grant (sandboxed VM) [N] | Local MCP and plugins in desktop sessions; remote connectors everywhere; no local MCP in cloud sessions [N] | Through a connector or MCP [N] | Connector [N] | Global and folder instructions (UI-managed). Claude Code CLAUDE.md semantics partly apply; user-scope imports outside the folder are skipped in Cowork [N] | Reads and writes files in granted folders [N] | Per-project memory, optionally shared with account memory [N] |
| **claude.ai chat/Projects (web, desktop, mobile)** | No (upload only) [N] | Remote MCP custom connectors on all plans (Free: 1). Must be reachable from Anthropic IPs on 443. Local `claude_desktop_config.json` servers work only in the Desktop app [N] | Built-in GitHub integration on all plans. Read-only file contents, manual "Sync now", private projects only. No history, PRs or issues [N] | Connector: search, read, and create files. Project knowledge supports Docs/Sheets/Slides; plain `.md` files on Drive are not listed as a readable type [N]/[?] | Project instructions (UI) [N]; no file auto-load | Only through write-capable MCP connectors [N] | Memory + chat search (plan lists conflict across help articles) [N]/[?] |
| **ChatGPT (chat/Projects/custom GPTs)** | No (upload; Projects: Plus 25 files) [N] | Remote MCP only, via Developer mode (SSE/streamable HTTP, read+write with confirmation). Plan eligibility conflicts: current help snippet says Business/Enterprise/Edu; launch coverage said Plus/Pro [?]. App directory became a "plugin directory" on 2026-07-09 [N/?] | GitHub app/connector (read, on-demand retrieval; "sync" option on some plans) [N]/[?] | Google Drive app (sync on select plans) [N]/[?] | Project instructions / GPT instructions (UI) [N]; no file auto-load | Only via write-capable MCP in dev mode [?] | Saved memories + reference chat history (Plus/Pro); project-only memory option [N] |
| **OpenAI Codex CLI / IDE / app** | Yes [N] | stdio + streamable HTTP in `~/.codex/config.toml` / trusted `.codex/config.toml` [N] | git/gh [N] | Via MCP [3P] | `AGENTS.md` (global `~/.codex`, then root→cwd, one per dir, `AGENTS.override.md`, fallback names, ~32KiB cap per 3P). No `@import` syntax documented [N]/[?] | Full [N] | "Memories" feature, off by default, local per machine [N] |
| **Codex cloud (web)** | No; clones a GitHub repo [N] | Custom MCP in cloud not confirmed; "local MCP may not be available in the cloud" [?] | Native; produces diffs/PRs [N] | No [?] | `AGENTS.md` from the repo [N] | PRs [N] | No cloud sync of CLI memories [3P-reported] |
| **Gemini CLI** | Yes [N] | stdio/HTTP MCP [N] | git [N] | — | `GEMINI.md` hierarchical (global, project, subdirs), concatenated; `@file.md` imports; `context.fileName` can include `AGENTS.md` [N] | Full [N] | `/memory add` writes to GEMINI.md [N] |
| **Cursor** | Yes [N] | `.cursor/mcp.json`, `~/.cursor/mcp.json`; cloud agents use separately configured MCP [N]/[3P] | git [N] | — | `.cursor/rules/*.mdc`, `AGENTS.md`, and CLAUDE.md are also read; nesting is version-dependent [N]/[?] | Full [N] | Cursor "Memories" [N]/[?] |

---

## 2. Platform notes

### Claude Code (CLI/desktop/web)
- **CLAUDE.md:** project, user (`~/.claude/CLAUDE.md`), `CLAUDE.local.md`, and `.claude/rules/` (recursive, path-scoped via frontmatter `paths`, symlinks supported). Ancestor files load at launch; subdirectory files load when Claude touches files there. `@path` imports resolve relative to the importing file, up to a max depth of 4 hops. Imports outside the working dir trigger a one-time approval dialog. Imports do not save context. [N] https://code.claude.com/docs/en/memory
- **AGENTS.md:** read natively since v2.1.277 when no CLAUDE.md/CLAUDE.local.md exists. The `claude-md-and-agents-md` setting loads both. The recommended portable pattern is a `CLAUDE.md` containing `@AGENTS.md` (or a symlink). [N] same page
- **Auto memory:** Claude writes `MEMORY.md` per repo; the first 200 lines/25KB are loaded. [N]
- **Cloud sessions:** Pro/Max/Ultra/Team/Enterprise premium. GitHub App or `/web-setup`. Clone, push and PRs require GitHub. A repo's `.mcp.json` loads in single-repo sessions. MCP connectors route via Anthropic, so they bypass the network allowlist. Servers added at user/local scope are not available. [N] https://code.claude.com/docs/en/claude-code-on-the-web , https://code.claude.com/docs/en/cloud-environments
- **Remote Control** lets you steer a local session (with local vault access) from phone or web. [N] https://code.claude.com/docs/en/remote-control

### Claude Cowork / desktop
- Sandboxed VM; reads and writes only folders you grant. Local plugin MCP servers run in desktop sessions; local MCP does not run in cloud sessions. Plugins bundle skills, commands, subagents and MCP. [N] https://claude.com/docs/cowork/3p/local-access , support.claude.com/en/articles/14479288 (redirected; content seen via search snippet only)
- Global and folder instructions; per-project memory; scheduled tasks. Sources conflict on whether scheduled tasks require the desktop to be awake. [N]/[?] https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork , https://claude.com/docs/cowork/guide/projects
- Cowork skips user-scope imports that resolve outside the session working dir, and skips a symlinked `~/.claude/CLAUDE.md`. [N] https://code.claude.com/docs/en/memory

### claude.ai (Projects, connectors, MCP)
- **Custom connectors (remote MCP):** Free (1 connector), Pro, Max, Ultra, Team, Enterprise. Work on web, Desktop, Cowork and mobile. The server must be publicly reachable from Anthropic IP ranges on 443. Tools can read and write; approval is per tool. [N] https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- **GitHub integration:** all plans including Free. Reads file names, contents and branch content; does not read commits, PRs or issues. Projects need a manual "Sync now". Only private projects. Bounded by the context window. No write. [N] https://claude.com/docs/connectors/github
- **Google Drive connector:** built by Google. Search, read, and create files. Readable types: Docs/Sheets/Slides/PDF/Office/ODF/images. Plain `.md`/`.txt` files are **not listed** [?]. Project knowledge refreshes periodically. [N] https://claude.com/docs/connectors/google/drive
- **Memory + chat search:** paid plans per one article; another article lists Free as well [?]. https://support.claude.com/en/articles/11817273

### ChatGPT
- **Developer mode:** full MCP client (read+write tools; writes need confirmation; SSE + streamable HTTP; remote only). The current help snippet says "Business and Enterprise/Edu on web"; Oct-2025 coverage said Plus/Pro beta; third-party 2026 guides disagree. [?] https://help.openai.com/en/articles/12584461 (not fetchable here), https://www.infoq.com/news/2025/10/chat-gpt-mcp , https://venturebeat.com/dev/openai-adds-powerful-but-dangerous-support-for-mcp-in-chatgpt-dev-mode
- **App/plugin directory:** migrated from app directory to plugin directory on 2026-07-09 (per help snippet). [N]/[?] https://help.openai.com/en/articles/10847137
- **Synced apps:** Google Drive and GitHub "apps with sync" exist for select paid plans; best for Q&A/search. [N]/[?] same
- **Projects:** Plus/Go up to 25 files per project; project-only memory option. [N] https://help.openai.com/en/articles/8555545-projects-in-chatgpt , https://help.openai.com/en/articles/8590148-memory-faq
- **Memory:** saved memories + reference chat history (Plus/Pro globally since Jan 2026). [N] https://help.openai.com/en/articles/8590148
- **Custom GPTs:** instructions, knowledge files and OpenAPI "Actions" (a custom HTTP API you host). Exposing a vault this way is [C]. Not re-verified this session [?].

### OpenAI Codex
- **AGENTS.md:** global `~/.codex/AGENTS.override.md`→`AGENTS.md`; project root→cwd, at most one file per dir; override > AGENTS.md > `project_doc_fallback_filenames`. The ~32 KiB `project_doc_max_bytes` cap is reported only by 3P sources. No documented `@import`. [N]/[?] https://developers.openai.com/codex/guides/agents-md
- **MCP (CLI/IDE):** stdio and streamable HTTP (`url`, `bearer_token_env_var`, `http_headers`). [N] https://developers.openai.com/codex/mcp
- **Cloud:** setup script runs with internet access; agent internet is off by default (configurable allowlist); reads AGENTS.md; creates PRs. Custom MCP in Codex cloud is unconfirmed. [N]/[?] https://developers.openai.com/codex/cloud/environments , https://community.openai.com/t/custom-mcp-server-in-codex-web/1378356
- **Memories:** opt-in (`[features] memories = true`), stored under `$CODEX_HOME/memories_v2/`, local only. [N] https://developers.openai.com/codex/memories

### Others
- **Gemini CLI:** `~/.gemini/GEMINI.md` + project + subdirs are concatenated; `@file.md` imports (Memory Import Processor); `context.fileName` array can include `AGENTS.md`. [N] https://geminicli.com/docs/cli/gemini-md/ , https://geminicli.com/docs/reference/memport/
- **Cursor:** `.cursor/rules/*.mdc` (frontmatter required), root `AGENTS.md` and `CLAUDE.md` are read. [N] https://cursor.com/docs/rules
- **AGENTS.md standard:** donated by OpenAI to the Linux Foundation's Agentic AI Foundation (Dec 2025), alongside MCP and goose. The "60k projects" figure is secondary [?]. https://openai.com/index/agentic-ai-foundation/ , https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation

---

## 3. Vault tooling

### Obsidian access for agents
- **Plain filesystem** (Claude Code / Codex / Gemini / Cursor reading the vault dir, or the reference `@modelcontextprotocol/server-filesystem` MCP). Simplest and needs Obsidian not running. [N]/[3P]
- **Obsidian official CLI** (1.12.x, GA in desktop v1.12.4, Feb 2026): remote-controls the running app; `move` rewrites wikilinks; `eval`. Good for link-safe refactors from agents. [N] https://obsidian.md/changelog/2026-02-27-desktop-v1.12.4/ , https://obsidian.md/help/cli
- **Local REST API plugin** (coddingtonbear) + MCP bridges (MarkusPfundstein/mcp-obsidian, cyanheads/obsidian-mcp-server, AlexW00 obsidian-rest-mcp). Localhost, API key, self-signed TLS. The plugin reportedly also exposes MCP itself [?]. No official Obsidian MCP. [3P] https://dev.to/grove_chatforest/obsidian-mcp-servers-eight-servers-three-architectures-no-official-blessing-gjn , https://glama.ai/mcp/best/obsidian
- All of the above are **local**. To reach them from claude.ai or ChatGPT you must tunnel them publicly with auth (e.g. Cloudflare Tunnel + OAuth). [C], and risky.

### Sync options
| Option | Conflicts | Mobile | Agent-friendliness |
|---|---|---|---|
| **Obsidian Sync** | Last-modified wins for .md; settings JSON merged; version history | Best (official) | Agents can't reach it directly; you still need a desktop copy, then git |
| **Git (Obsidian Git plugin)** | Real merges and conflict markers; full audit trail | Weak: isomorphic-git, no SSH, memory limits, "unstable" per README; iOS needs Working Copy; GitSync (Rust) alternative | **Best**: Claude Code cloud, Codex cloud, claude.ai GitHub integration, ChatGPT GitHub app and GitHub MCP all consume it |
| **Google Drive** | Silent duplicate/overwrite risk; no merge | No official Drive-folder vault support on mobile | claude.ai/ChatGPT Drive connectors don't list `.md` as a readable type [?] |
- Don't run Obsidian Sync and another sync layer live on the same vault (Obsidian warns of corruption). A common safe combo: Obsidian Sync for devices, plus **one desktop** that commits to git on a schedule (one-way publisher). https://obsidian.md/help/sync-notes , https://github.com/Vinzent03/obsidian-git , https://forum.obsidian.md/t/sync-conflicts-with-google-drive-obsidian-sync/108275

### Semantic search (cheap/local)
- **ripgrep only.** Free and exact. Agents (Claude Code, Codex) are very effective with grep plus a good index file. [N]
- **qmd** (tobi): BM25 (SQLite FTS5) + sqlite-vec + local GGUF rerank, all local; MCP stdio/HTTP; Claude Code plugin. Note ~2GB of models and no auth on HTTP. [3P] https://github.com/tobi/qmd
- **basic-memory:** Markdown + SQLite knowledge graph, MCP, Obsidian-compatible; optional hosted cloud (remote MCP, paid) [3P]. https://github.com/basicmachines-co/basic-memory
- **Smart Connections:** in-Obsidian local embeddings (bge-micro default) + community MCP bridges (msdanyg/smart-connections-mcp). Small projects. [3P] https://community.obsidian.md/plugins/smart-connections , https://github.com/msdanyg/smart-connections-mcp

### llms.txt-style index
- llms.txt is still a proposal (Jeremy Howard, 2024); major LLM providers don't consume it. Ahrefs found 97% of files got zero requests (May 2026). [?] https://www.ahrefs.com/blog/llmstxt-study/
- **Use the idea, not the standard:** keep a hand- or script-maintained `INDEX.md` (one line per note: path + summary) and reference it from AGENTS.md. Every platform can read it, including the claude.ai GitHub integration with only a few selected files. [C, trivial]

### Secret scanning
- **gitleaks:** v8 deprecated `detect`/`protect` in favour of `gitleaks git` / `dir` / `stdin`. Pre-commit: `gitleaks git --pre-commit --staged` (verify flags against your installed version). Use it in pre-commit and in a GitHub Action. [3P] https://github.com/gitleaks/gitleaks , https://gitlab.com/gitlab-org/gitlab/-/issues/495414
- **GitHub push protection:** free for public repos plus user-level push protection for public repos. **Private repos need the paid GitHub Secret Protection add-on.** For a private personal vault, rely on gitleaks locally and in CI. [N] https://docs.github.com/en/code-security/getting-started/github-security-features , https://github.blog/news-insights/product-news/push-protection-is-generally-available-and-free-for-all-public-repositories/

### Remote MCP exposure of the git repo
- **Official GitHub remote MCP server** `https://api.githubcopilot.com/mcp/` (GA Sep 2025; OAuth or PAT; streamable HTTP): read files, search code, create/update files and commits. Works in Claude Code (`claude mcp add --transport http github https://api.githubcopilot.com/mcp/`). Using it as a claude.ai custom connector has reported OAuth/DCR issues [?]. From ChatGPT dev mode it is plausible but not verified [?]. https://github.blog/changelog/2025-09-04-remote-github-mcp-server-is-now-generally-available/ , https://github.com/github/github-mcp-server/issues/1221
- Alternative: a self-hosted remote MCP (e.g. qmd or basic-memory HTTP behind Cloudflare Tunnel + OAuth) [C].

---

## 4. Recommended architecture

1. **Canonical store = a private GitHub repo of the vault.** A desktop runs Obsidian with the Obsidian Git plugin (or a cron `git commit/push`). Phones use Obsidian Sync (or GitSync on Android). Only one machine bridges Sync↔git. Don't put the live vault in Google Drive.
2. **One instruction source:** root `AGENTS.md` (vault conventions, folder map, write rules, "read INDEX.md first"). Add `CLAUDE.md` = `@AGENTS.md` + Claude-specific notes, and set Gemini `context.fileName: ["AGENTS.md","GEMINI.md"]`. Cursor and Codex read AGENTS.md natively. Keep it under ~200 lines and push detail into linked files.
3. **`INDEX.md` + per-folder `README.md`/MOCs**, generated by a script or CI. Cheap, universal retrieval; ripgrep for agents with a shell.
4. **Agentic surfaces with full read/write:** Claude Code (local + cloud), Codex (CLI + cloud), Gemini CLI and Cursor work on the git checkout and commit through PRs or a `inbox/`-branch convention.
5. **Chat surfaces:** claude.ai uses the GitHub integration in a private Project (selected folders + INDEX.md; manual Sync), plus the GitHub MCP for write if the connector works. ChatGPT uses the GitHub app for read; dev-mode MCP for write only if your plan allows it [?].
6. **Optional semantic layer:** qmd locally (MCP to Claude Code/Codex). Only expose a remote MCP if chat surfaces truly need semantic search [C].
7. **Guardrails:** gitleaks pre-commit + CI; `.gitignore` `.obsidian/workspace*`, plugin data and caches; keep secrets and private health/finance notes out of the repo or in a separate, non-shared vault folder excluded from git.
8. **Memory:** treat each platform's memory as a cache. Have agents write durable learnings back into the vault (e.g. `memory/` notes), so git remains the source of truth.
