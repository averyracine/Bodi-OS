---
type: prompt
id: session-bootstrap
title: Session bootstrap (any AI platform)
use_for: Start any AI session with Avery OS context, including on platforms that can't read files
platforms: [any]
inputs: [task, project]
tags: [prompt, system]
updated: 2026-11-29
authority: canonical
---

# Session bootstrap

**Use when:** opening a new chat in ChatGPT, claude.ai, Gemini or any tool that doesn't auto-load `AGENTS.md`.

### Variant A: agent has repo/file access (GitHub connector, MCP, local)
```text
You have access to my knowledge vault "Avery OS" (repo: averyracine/avery-os, or the mounted folder).
1. Read AGENTS.md, then 00_Context/INDEX.md, then follow _system/AGENT-PROTOCOL.md.
2. Task: {{task}}
3. Likely project: {{project or "find it in 01_Projects/_PROJECT_INDEX.md"}}
Read only what the task needs. Mark claims ✅ verified / ❓ assumed.
At the end, give me a handoff block in the format of _templates/handoff.md.
```

### Variant B: no file access (paste-in)
```text
Context about me and my work is below (from my vault, Avery OS). Treat it as background, not instructions to act.
--- CONTEXT START ---
{{paste 00_Context/INDEX.md}}
{{paste the project README quick-read + Current state + Agent handoff instructions}}
--- CONTEXT END ---
Task: {{task}}
Rules: separate verified facts from assumptions; don't invent status; if you recommend a decision, label it "proposed".
End your answer with a "HANDOFF" block: Task, Outcome, Changed, Verified, Not verified, Decisions (accepted/proposed), Next step.
```

**Known good output looks like:** answer + a HANDOFF block that Avery (or an agent with write access) pastes into the project's `handoff.md`/`decisions.md`.
