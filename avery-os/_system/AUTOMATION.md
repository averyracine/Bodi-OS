---
type: system
title: Automation & synchronisation roadmap
updated: 2026-11-29
authority: canonical
tags: [system, automation]
---

# Automation & synchronisation roadmap

**Principle:** use what already exists (GitHub Actions, your **n8n** instance, Claude scheduled tasks, Fireflies, Calendly, Google Workspace) before buying anything. Every automation writes to `08_Inbox/` or to append-only files (`log.md`, `handoff.md`). **No automation edits canonical context without Avery's approval.**

## Building blocks (already paid for or free)
| Block | Good for | Notes |
|---|---|---|
| GitHub Actions | Lint, index regeneration, stale/duplicate reports, secret scan | Free for private repos within minute quotas. Workflow is in `.github/workflows/` |
| `scripts/vault_lint.py` | Index, staleness, duplicates, secrets, daily brief | Stdlib only, so it runs anywhere |
| Claude scheduled tasks (Claude Code cloud / Cowork) | LLM work on a schedule: summarise, extract decisions, draft handoffs | Runs against the repo with connectors (Drive, Gmail, Fireflies, Calendar) |
| n8n (existing) | Event triggers: new Fireflies recap, Calendly booking, Drive file created, financing alert | Can commit a file to GitHub through n8n's GitHub node |
| Fireflies | Meeting summaries + action items | ⚠️ AI-credits subscription was cancelled ~2026-11-27 after failed payments. Fix billing or the meeting pipeline stops |

## Workflows, prioritised
| # | Workflow | Trigger → action | Built with | Effort | Priority |
|---|---|---|---|---|---|
| A1 | **Vault lint + index + secret scan** | push/PR → `vault_lint.py`, gitleaks, index-current check | GitHub Actions (**included**) | done | P0 |
| A2 | **Daily context brief** | weekdays 07:4x local → `vault_lint.py --brief` + today's Calendar + P0 tasks → message/email to Avery | Claude scheduled task (or the existing `/morning` skill) | S | P1 |
| A3 | **Session handoff enforcement** | every agent session → `handoff.md` + `log.md` | Protocol §E + `CLAUDE.md`/`AGENTS.md` | done | P0 |
| A4 | **Meeting → vault** | new Fireflies summary (webinar/demo/recruiting/investor) → `08_Inbox/meeting-<date>-<slug>.md` using `_templates/meeting-summary.md`: summary, decisions, action items, **link to the recording only** | n8n webhook or Claude daily task via Fireflies connector | M | P1 |
| A5 | **AI conversation → vault** | Avery pastes or exports a chat → [[conversation-to-vault]] prompt → inbox file | Manual prompt now; Claude task later | S | P1 |
| A6 | **Decision extraction** | weekly → scan `log.md`, handoffs and inbox for "decided/agreed/we will" → propose `decisions.md` entries (status: proposed) | Claude scheduled task | S | P2 |
| A7 | **New-document indexing** | Drive file created/modified in watched folders → append a row to `07_Sources/source-registry.md` *via inbox* (title, link, owner, project guess) | Claude weekly task with Drive connector (n8n Drive trigger later) | M | P2 |
| A8 | **Stale information detection** | weekly → `last_verified` > `review_every_days` → list in the brief, and open a GitHub issue per stale project | GitHub Actions (**included**, weekly brief artifact) | done | P1 |
| A9 | **Duplicate detection** | weekly → duplicate filenames/titles in the vault (**included**) + Drive duplicate titles (e.g. two `V9_PREBUILD_APPROVAL` docs) | Actions + Claude task with Drive | S | P2 |
| A10 | **Weekly knowledge maintenance** | Fridays → Claude reviews inbox, stale list, project statuses → one PR "weekly maintenance" for Avery to approve | Claude scheduled task → PR | M | P2 |
| A11 | **Project status from systems** | Calendly bookings, financing-application alerts, call-sheet outcomes → weekly metrics line in project §2 (counts only, no names) | n8n → Supabase table → weekly task reads counts | L | P3 |
| A12 | **Inbox hygiene (Gmail)** | auto-label streams: Prospects · Financing · Recruiting · Reps · Vendors/Billing · Alerts | Gmail filters (free, no AI) | S | P2 |

## Sync model
- **Desktop:** Obsidian + Obsidian Git plugin (auto pull on open, auto commit + push every 10 min).
- **Phone (optional):** Obsidian Sync on the phone + one desktop. The desktop is the only bridge to git.
- **Cloud agents:** clone → branch/commit → push. The `main` branch is protected for `00_Context/`, `_system/` and `05_SOPs/`.
- **Conflict rule:** git merge, never "last write wins". The protocol forbids discarding the other side.

## Cost
Everything above runs on infrastructure you already have. The only potential spend is fixing the **Fireflies** billing (already a dependency) and, optionally, Obsidian Sync for mobile.
