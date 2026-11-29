---
type: project
id: funsculpting-ads-conversion-tracking
title: FunSculpting — Google Ads conversion tracking
aliases: [conversion tracking, GTM, google ads tags]
keywords: [GTM-MP5XDZ, GA4, WPCode, Calendly, demo_booked, financing_click, Taycor]
business: "[[businesses#Inspired Surgical Supplies (ISS)]]"
status: blocked
priority: P1
owner: Avery
stakeholders: ["Avery: owner/approver", "Cowork agent: executor (browser)"]
repos: [averyracine/Bodi-OS]
drive: []
tags: [project, funsculpting, marketing, analytics]
created: 2026-05-29
updated: 2026-11-29
last_verified: 2026-05-29
review_every_days: 14
authority: canonical
sensitivity: internal
---

# FunSculpting: Google Ads conversion tracking

> **Agent quick-read (≤5 lines).** Make Google Ads optimise for FunSculpting demo bookings. Code + GTM spec are done (May 2026). Blocked on creating 2 conversion actions in Google Ads (1 Conversion ID + 2 labels), then GTM Preview verification and human-approved Publish. Never publish GTM without Avery's sign-off.

## 1. Overview
The FunSculpting provider landing page (`inspiredsurgicalsupplies.com/funsculpting/`) had GTM and GA4 but **no Google Ads conversion tag**, so paid campaigns couldn't optimise for leads. This project adds a dataLayer bridge (WPCode snippet) and Google Ads tags in GTM.

## 2. Current state
- ✅ verified (2026-05-29, repo): WPCode snippet and GTM spec are final and paste-ready. See `marketing/funsculpting-conversion-tracking/` in `averyracine/Bodi-OS`.
- ✅ verified (2026-05-29, repo): Cowork execution brief written (`COWORK-HANDOFF.md`).
- ❓ unknown since 2026-05-29: whether Cowork created the conversion actions, installed the snippet, or published GTM. **Re-verify in Google Ads → Goals → Conversions and GTM → Versions.**
- ❓ unknown: whether the leaked GitHub PAT (Step 1 of the handoff) was revoked.

## 3. Objectives
| Objective | Metric | Target | Due |
|---|---|---|---|
| Ads can optimise for real bookings | `FunSculpting – Demo Booked` primary conversion recording | Fires once per completed Calendly booking | ❓ |
| Observe financing intent | `Financing Click` secondary conversion | Recording, not used for bidding | ❓ |

## 4. Architecture
WordPress (Kadence + Elementor + WPCode) → WPCode footer snippet (page-scoped to `/funsculpting/`) pushes `demo_booked` (Calendly `event_scheduled` postMessage), `financing_click` (outbound to `app.taycor.com`, 350 ms hold), `calculate_revenue` (optional) → GTM **GTM-MP5XDZ** → Conversion Linker + 2 Google Ads conversion tags. GA4 **G-BCQCHJNLRB** already loads via GTM. See [[tech-stack]].

## 5. Key stakeholders
- Avery: owner, approves the GTM publish
- Cowork agent: browser execution of the handoff steps

## 6. Important decisions
- 2026-05-29: [[decisions#D-001]]: Demo Booked = Primary; Financing Click = Secondary (cross-domain click, not a funded app)
- 2026-05-29: [[decisions#D-002]]: implement via WPCode + GTM only, with no theme edits
- 2026-05-29: [[decisions#D-003]]: no form-submit tracking on `/funsculpting/` (no GF/CF7 forms there)

## 7. Outstanding tasks
- [ ] P0 Confirm the exposed GitHub PAT is revoked (Avery)
- [ ] P1 Create the 2 conversion actions in Google Ads; record the Conversion ID + labels in GTM (do not record them in this vault unless Avery agrees they're non-sensitive; they're public in page source, so storing them is acceptable)
- [ ] P1 Install the WPCode snippet; GTM Preview verification on desktop + phone
- [ ] P1 Avery approves → publish GTM
- [ ] P3 CME waitlist `waitlist_submit` conversion (parked, see [[cme-physician-training]])

## 8. Known issues / risks
- Calendly links only convert to popups once `widget.js` loads; an early click falls back to a normal link, and no conversion is recorded for that click.
- The financing conversion measures intent only.
- ⚠️ (found 2026-11-29) The snippet matches `calendly.com/inspiredsurgical` links, but the current booking link is `/practice-growth-call`. Check which account/slug the page's CTAs use now, or `demo_booked` may never fire. See [[claims-and-numbers]] § Booking links.

## 9. Relevant resources
- Repo: `averyracine/Bodi-OS` → `marketing/funsculpting-conversion-tracking/` (README, `gtm-config.md`, `wpcode-funsculpting-footer.html`, `COWORK-HANDOFF.md`)
- Landing page: `https://inspiredsurgicalsupplies.com/funsculpting/`

## 10. Recent changes
- 2026-11-29 (Claude Code): project note created from repo contents during the Avery OS audit
- 2026-05-29 (Claude Code): tracking package + Cowork handoff merged (PRs #1, #2)

## 11. Agent handoff instructions
- **Start by reading:** this file → `handoff.md` → `marketing/funsculpting-conversion-tracking/COWORK-HANDOFF.md`.
- **Do not:** edit theme files, change DNS/plugins/hosting, publish GTM, or fire a conversion on popup open.
- **Approval required for:** GTM publish; any change to conversion goal settings.
- **Definition of done:** Preview shows a single `demo_booked` and a single `financing_click` per action on desktop and mobile; GTM version published by Avery; conversions show "Recording" in Google Ads.
