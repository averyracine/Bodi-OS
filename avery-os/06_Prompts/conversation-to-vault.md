---
type: prompt
id: conversation-to-vault
title: Distil an AI conversation into vault updates
use_for: Turn a finished chat (any platform) into decisions, status updates and a handoff, without copying the transcript
platforms: [any]
inputs: [conversation, project]
tags: [prompt, writeback]
updated: 2026-11-29
authority: canonical
---

# Conversation → vault distiller

```text
Below is a conversation I had with an AI about {{project}}. Extract ONLY durable knowledge for my vault.
Output exactly these Markdown sections, concise, no transcript quotes longer than one sentence:

## Decisions
For each: D-title · Status (accepted only if I explicitly agreed; otherwise proposed) · Context · Decision · Alternatives · Source: "chat {{platform}} {{date}}"

## Current state changes
Bullets marked ✅ (verified in the conversation by evidence) or ❓ (claimed/assumed)

## New tasks
- [ ] P0–P3 task (owner, due if stated)

## Reusable assets
Prompts, SOP steps or snippets worth saving, with a suggested filename

## Handoff
Task · Outcome · Next step · Watch out for

NEVER include: passwords, API keys, tokens, account numbers, patient info, third-party phone/emails. If the conversation contains any, write "[REDACTED: <type> found — rotate?]".

--- CONVERSATION ---
{{conversation}}
```
