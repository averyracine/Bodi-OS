---
type: project
id: funsculpting-sales-pipeline
title: FunSculpting — Sales pipeline & demand gen
aliases: [sales, pipeline, demos, setters, call sheet, webinars]
keywords: [Practice Growth Call, iss-leads CRM, Calendly, Taycor, setters, reps, RSM, cold email, Meta ads, recovery calls]
business: "[[businesses#FunSculpting]]"
status: active
priority: P0
owner: Avery
stakeholders: ["Avery: funnel, CRM, ads, co-hosts calls", "Mike: webinars, reps, pricing", "James: closer", "Setters/reps: booking"]
repos: []
drive: ["https://docs.google.com/document/d/120hxrGwfCwU5Xs33cOyNUpADOwj-Lj1ckcqk2DTCANI (New Caller Playbook)", "https://docs.google.com/document/d/1WUTwQAIIASf2qMZq-rsk4YrOGBr8f9-rZCpE2kz9WCc (What's Working)"]
tags: [project, funsculpting, sales]
created: 2026-11-29
updated: 2026-11-29
last_verified: 2026-11-29
review_every_days: 7
authority: canonical
sensitivity: internal
---

# FunSculpting: sales pipeline & demand gen

> **Agent quick-read (≤5 lines).** The core revenue engine: ads + cold email + reps + setters → Practice Growth Call (Avery + Mike) → Taycor financing → James closes. The CRM (`iss-leads`) is the source of truth; Drive call sheets are stale exports. Demo bookings dropped to ~0 after Nov 16 and Fireflies billing lapsed, so check both first.

## 1. Overview
B2B pipeline selling or leasing the FunSculpting system to practices. Channels: Meta ads (ISS account), Google Ads → `/funsculpting/`, batch cold email to med spas, a national independent rep network with RSMs, phone setters, and Mike's provider webinars.

## 2. Current state
- ✅ (2026-11-29, Calendar) 2–4 Practice Growth Calls/week in Oct–early Nov; **none booked after Nov 16**.
- ✅ (2026-11-29, Gmail) mid-Nov cold-email batches to med spas with a high bounce rate.
- ✅ (2026-11-29, Gmail) ~8 new independent reps signed late Oct; Mike runs a weekly National Sales Call (recap Nov 23: 8–10 office visits/day target, "AI Field Sales Guide").
- ✅ (2026-11-29, Gmail) Fireflies AI-credits subscription cancelled ~Nov 27 after failed payments.
- ✅ (Aug 2026, "What's Working") ≈$450 per booked call blended; the BundleMultiplier creative → Calendly is the workhorse; instant forms, Messenger and the web form produced zero pipeline.
- ❓ Current Meta/Google spend and Oct–Nov booking → close rates (CRM not inspected).

## 3. Objectives
| Objective | Metric | Target | Due |
|---|---|---|---|
| Booked Practice Growth Calls | calls/week | ❓ set target | |
| Cost per booked call | $ | < $450 (Aug baseline) | |
| Closed systems | deals/month | ❓ | |

## 4. Architecture
Lead sources → `iss-leads` CRM (Vercel + Supabase) → setter call sheets (daily automated email; n8n?) → Calendly `/practice-growth-call` → Fireflies recap → "Next Steps: Webinar Replay & Funding Application" email → Taycor application (financing-page alerts with `FS-…` IDs) → James close → Scottsdale training. See [[tech-stack]].

## 5. Key stakeholders
See [[people-roles]].

## 6. Important decisions
- (Aug–Oct 2026, Drive) Banned-claims list for all setter/rep scripts. See [[claims-and-numbers]].
- (Aug 2026) Judge ads on CRM bookings, not Meta's conversion column.
- (Aug 2026) Calendly-only booking; the web form, instant forms and Messenger were deprioritised.

## 7. Outstanding tasks
- [ ] P0 Diagnose the booking drop after Nov 16 (ads paused? Calendly link? rep handoff?)
- [ ] P0 Fix Fireflies billing, or decide on a replacement (meetings feed decisions + recaps)
- [ ] P1 Clean the cold-email list and verify the sending domain (bounces)
- [ ] P1 Route financing-page alerts into a pipeline table plus a daily digest instead of self-emails
- [ ] P2 Gmail filters per stream (Prospects / Financing / Recruiting / Reps / Vendors / Alerts)

## 8. Known issues / risks
- Stale lead sheets with third-party PII spread across Drive root (9 sheets). Retention policy needed.
- Three Calendly links in circulation.
- Older scripts carry banned claims.

## 9. Relevant resources
`07_Sources/source-registry.md` → "Sales & setters".

## 10. Recent changes
- 2026-11-29 (Claude Code): note created from the Avery OS audit.

## 11. Agent handoff instructions
- **Start by reading:** this file → [[claims-and-numbers]] → the New Caller Playbook (Drive) if writing scripts.
- **Do not:** copy lead rows into the vault; send email or change ads without approval; use banned claims.
- **Approval required for:** any outbound send, ad budget change, CRM write.
- **Definition of done:** bookings are tracked weekly in §2 as counts only.
