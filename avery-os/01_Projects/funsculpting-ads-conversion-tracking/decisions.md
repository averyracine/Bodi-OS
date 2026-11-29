---
type: decision-log
project: "[[funsculpting-ads-conversion-tracking]]"
tags: [decisions]
updated: 2026-11-29
authority: canonical
---

# Decisions: FunSculpting conversion tracking

## D-001: Demo Booked primary, Financing Click secondary
- **Date:** 2026-05-29
- **Status:** accepted
- **Decided by:** Avery (via the Claude Code session that produced the package)
- **Context:** Ads needs one clean optimisation signal.
- **Decision:** `demo_booked` (completed Calendly booking) is the Primary conversion, Count One. `financing_click` is Secondary/observation.
- **Alternatives considered:** counting financing as primary. Rejected because it's a cross-domain click, not a funded application.
- **Consequences:** bidding optimises for booked demos only.
- **Source:** `marketing/funsculpting-conversion-tracking/README.md`

## D-002: WPCode + GTM only
- **Date:** 2026-05-29 · **Status:** accepted · **Decided by:** Avery
- **Decision:** no core/theme edits; all logic lives in a page-scoped WPCode snippet plus GTM.
- **Source:** `COWORK-HANDOFF.md` guardrails

## D-003: No form-submit tracking on /funsculpting/
- **Date:** 2026-05-29 · **Status:** accepted · **Decided by:** Avery
- **Context:** live inspection found no Gravity Forms/CF7 on the page.
- **Decision:** drop form tracking there. The CME waitlist page is a separate, parked task.
- **Source:** `README.md` notes
