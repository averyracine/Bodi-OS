---
type: project
id: "{{slug}}"                 # kebab-case, unique, never changes
title: "{{Project title}}"
business: "[[{{business-slug}}]]"
status: active                 # idea | active | blocked | paused | done | archived
priority: P2                   # P0 (now) .. P3 (someday)
owner: Avery
stakeholders: []               # roles, e.g. "David — incoming sales lead"
repos: []                      # e.g. averyracine/Bodi-OS
drive: []                      # Drive folder/file URLs (pointers, never copies)
tags: [project]
created: {{date}}
updated: {{date}}              # bump on every edit
last_verified: {{date}}        # date a human or agent confirmed "Current state" against reality
review_every_days: 14          # stale-check threshold
authority: canonical           # canonical | draft | agent-proposed
sensitivity: internal          # public | internal | restricted (restricted never lives in this vault)
---

# {{Project title}}

> **Agent quick-read (≤5 lines).** What this is, where it stands, the single next action, and the one thing not to break.

## 1. Overview
What it is, who it's for, why it matters to the business. 3–6 sentences.

## 2. Current state
<!-- The only section that should be rewritten freely. Mark each claim. -->
- ✅ verified (YYYY-MM-DD, source): …
- ❓ assumed / unverified: …

## 3. Objectives
| Objective | Metric | Target | Due |
|---|---|---|---|

## 4. Architecture
Systems, data flow, tools and where they're configured. Link to [[tech-stack]] entries rather than repeating them.

## 5. Key stakeholders
Roles only (first name + role). No third-party contact details.

## 6. Important decisions
Short list; full records live in `decisions.md` (append-only).
- YYYY-MM-DD — [[decisions#D-001]] — one-line summary

## 7. Outstanding tasks
- [ ] P0 …  (owner, due)

## 8. Known issues / risks
- …

## 9. Relevant resources
Pointers to authoritative sources (Drive, repo paths, dashboards). See [[07_Sources/source-registry]].

## 10. Recent changes
Newest first; keep the last ~10, older entries move to `log.md`.
- YYYY-MM-DD (agent/human) — …

## 11. Agent handoff instructions
- **Start by reading:** this file → `handoff.md` → only the sources the task needs.
- **Do not:** …
- **Approval required for:** …
- **Definition of done:** …
