---
type: system
title: Folder architecture (cloud, local, vault)
updated: 2026-11-29
authority: canonical
tags: [system, architecture]
---

# Folder architecture

Built from the 2026-11-29 inventory ([[inventory-2026-11-29]]), not a generic template. **Nothing below has been moved.** Every Drive move is a proposal that needs Avery's approval (and a check of each file's `canMoveItemWithinDrive`, since 12 files are owned by Mike or Kerime and can't be moved by Avery).

## 1. Design rules
1. **Organise by business → function, not by date or by person.** Today's names ("Josh Call List #3", "David Handoff") encode people and dates, which go stale.
2. **Numbered top-level folders** so order is stable and agents can reference them (`10_FunSculpting/30_Sales`).
3. **One `_Archive` per business.** Superseded versions go there instead of being deleted.
4. **T2/T3 data gets its own restricted folders** (`_Restricted`), shared only with named people, with "editors can share" off.
5. **File naming:** `YYYY-MM-DD_<Business>_<Thing>_<vN>.<ext>` for versioned work products. No `.md` suffix on Google Docs. Spell it `FunSculpting` everywhere.

## 2. Proposed Google Drive structure (ISS workspace)
```
My Drive/
├── 00_Inbox (triage weekly)
├── 10_FunSculpting/
│   ├── 10_Sales-Enablement/        ← CURRENT deck V7.2, Master FAQ, Brochure, Playbook, Sales Reference
│   │   └── Decks/_Archive/         ← V4–V6, V8, V8.1, duplicate V5/V4 copies
│   ├── 20_Marketing/
│   │   ├── Ad-Creatives/           ← finals only (IdleRoom V3.4, Provider Short, Story cuts)
│   │   ├── Raw-Footage/            ← info*/stage_bts/bring… renamed with dates
│   │   ├── Brand/                  ← logos, colours, fonts
│   │   ├── Copy-and-Campaigns/     ← ad copy sheet, LinkedIn, campaign plans (+ _Archive for banned-claim versions)
│   │   └── AI-Generation-Specs/    ← Higgsfield specs, ChatGPT/Manus briefs
│   ├── 30_Sales-Ops/
│   │   └── _Restricted-Lead-Exports/ ← the 9 call/lead sheets (or delete after CRM confirms; retention policy)
│   ├── 40_Partners/
│   │   ├── David-Handoff/          ← existing folder, moved intact (shared link keeps working)
│   │   └── Partner-Review-2026-10/ ← currently empty
│   ├── 50_Financing/               ← Taycor guides (Mike-owned: shortcut, not move)
│   ├── 60_Investors-CoE/           ← Investor FAQ (dedupe), leasing LLC docs
│   ├── 70_Recruiting/              ← recap/intro templates (no candidate files)
│   ├── 80_Internal/                ← "What's Working", internal handoffs (credential removed)
│   └── _Archive/                   ← ARCHIVE docs, transient "Claude — …" notes
├── 20_Inspiring-Physicians/        ← IP campaign plan, training/CME, Focus Essentials
├── 30_ClearSync-Health/
│   ├── BODI-OS/                    ← product specs (none yet)
│   └── _Restricted/                ← investor one-pager
├── 40_Agency-Practice-Growth/      ← retainer proposal, client folders
└── 90_Restricted/                  ← patient-likeness media (before/after), anything T3 that must stay in Drive
```
**Highest-value moves (approval batch 1):** the 45 root files → their folders; the 9 duplicate copies → `_Archive`; the credential doc → cleaned, then `_Archive`; the before/after video → `90_Restricted`.
**Renames (batch 2):** strip `.md` from the 16 Google Docs; date-prefix raw videos; fix the trailing space in "Fun Sculpting Brochure ".

## 3. Gmail (IPW workspace): labels instead of folders
`FS/Prospects` · `FS/Financing` · `FS/Recruiting` · `FS/Reps` · `FS/Investors` · `Vendors-Billing` · `Alerts/Automated` · `Personal/Restricted`. Filters are free and need no AI. Proposal only.

## 4. Local machine (not audited: no computer attached)
Mirror the Drive top level, so the same mental map applies everywhere:
```
~/Work/
├── avery-os/             ← vault (git clone). The ONLY place Obsidian opens
├── code/                 ← git repos (Bodi-OS app, clearsync site, iss-leads CRM)
├── 10_FunSculpting/ … 40_Agency/  ← local working files; sync finished items to Drive
└── _Inbox/               ← Downloads triage target (weekly)
```
Desktop/Downloads triage is Phase 1b: attach the computer (Remote Control) or run the read-only inventory script in the technical handoff locally.

## 5. Avery OS vault structure
```
avery-os/
├── AGENTS.md / CLAUDE.md   entry point every agent auto-loads
├── 00_Context/             global agent context: INDEX (read first), businesses, people-roles, tech-stack, glossary, profile
├── 01_Projects/            one folder per project: README (11-section standard), decisions, handoff, log
│   └── _PROJECT_INDEX.md   generated master index (aliases + keywords + quick-reads)
├── 02_Areas/               ongoing responsibilities with no end date: compliance (claims register), finance (pointers only), personal-development, tech-infra
├── 03_Resources/           research + learning (e.g. AI platform matrix)
├── 04_Decisions/           cross-project / life decisions (project decisions live in the project)
├── 05_SOPs/                repeatable procedures
├── 06_Prompts/             reusable prompts (platform-neutral)
├── 07_Sources/             source registry + inventories (pointers to originals)
├── 08_Inbox/               agent proposals + automation drops awaiting Avery
├── 09_Archive/             finished/abandoned projects (moved whole)
├── _templates/             project, decisions, handoff, SOP, prompt, meeting, inbox
├── _system/                protocol, security, cross-platform, automation, plan, handoff
└── scripts/                vault_lint.py (index, lint, brief)
```
Why this shape: `00_Context` + generated index = cheap routing for agents (two small files before any project). Projects are self-contained folders, so an agent loads one folder, not the vault. Areas vs projects (PARA) separates "finish it" from "maintain it". Inbox + append-only logs make multi-agent writes safe.

### Metadata conventions
- **Required YAML** per type: enforced by `vault_lint.py` (see the `REQUIRED` map).
- **Tags:** `project`, business slug (`funsculpting`, `clearsync`, `agency`), function (`sales`, `marketing`, `analytics`, `compliance`).
- **Links:** `[[note]]` or `[[note#heading]]`. One canonical home per fact.
- **Freshness:** `updated` (any edit) vs `last_verified` (checked against reality), plus `review_every_days`.
- **Authority:** `canonical` · `draft` · `agent-proposed` · `generated`.
