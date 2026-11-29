---
type: project
id: cme-physician-training
title: CME physician training waitlist (tracking)
aliases: [CME, training waitlist, Scottsdale training]
keywords: [cme-physician-training page, waitlist_submit, custom HTML forms]
business: "[[businesses#Inspiring Physicians Worldwide (IPW)]]"
status: paused
priority: P3
owner: Avery
stakeholders: ["Avery"]
repos: [averyracine/Bodi-OS]
drive: []
tags: [project, training, analytics]
created: 2026-11-29
updated: 2026-11-29
last_verified: 2026-05-29
review_every_days: 60
authority: canonical
sensitivity: internal
---

# CME physician training waitlist

> **Agent quick-read (≤5 lines).** `/cme-physician-training/` on inspiredsurgicalsupplies.com uses custom JS forms (`.cme-card`, `.cme-state-info`), not Gravity Forms/CF7. Tracking is parked: to track it, hook the form's submit-success branch into a `waitlist_submit` dataLayer event + a 3rd Ads conversion. Depends on [[funsculpting-ads-conversion-tracking]] being finished.

## 7. Outstanding tasks
- [ ] P3 Inspect the page JS success handler; add `waitlist_submit`
