---
type: sop
id: weekly-vault-review
title: Weekly vault review
owner: Avery
applies_to: [avery-os]
tags: [sop, maintenance]
updated: 2026-11-29
last_verified: 2026-11-29
review_every_days: 90
authority: canonical
---

# SOP: Weekly vault review (≈20 min, Fridays)

**When to use:** weekly, or when the weekly-maintenance PR arrives.
**Guardrails:** never approve an inbox item that adds secrets, lead data or patient info.

## Steps
1. `git pull` and run `python3 scripts/vault_lint.py --brief`.
2. **Inbox:** for each `08_Inbox/*.md`, apply the change to the target note (or reject), then set `status: applied|rejected`. Delete applied items after a month.
3. **Stale:** for each STALE project, check reality (Ads, CRM, Calendar) and update §2 + `last_verified`, or lengthen `review_every_days`.
4. **Decisions:** accept or reject `Status: proposed` entries.
5. **Index:** `python3 scripts/vault_lint.py --index`, then commit `vault(weekly): review YYYY-MM-DD`.

## Verification
The linter shows 0 errors; the inbox has no `pending` items older than 7 days.
