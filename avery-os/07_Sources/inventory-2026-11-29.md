---
type: resource
title: Information & storage inventory (2026-11-29)
updated: 2026-11-29
authority: canonical
tags: [audit, inventory, sources]
---

# Information & storage inventory: 2026-11-29

> Deliverable 1. A read-only audit: nothing was moved, renamed, shared or deleted. Third-party contact data and patient names are excluded; spreadsheet and lead contents were not read.

## Sources covered
| Source | Account | Access | Coverage |
|---|---|---|---|
| Google Drive | inspiredsurgicalsupplies.com | ✅ connector (read) | 99 items, complete tree; 15 key docs read |
| Gmail | inspiringphysicians.com | ✅ connector (read) | labels, ~300-thread header sample, 3 threads read |
| Google Calendar | inspiringphysicians.com | ✅ | Sep 30 – Dec 29, 2026 |
| Fireflies | Avery (admin) | ✅ | 50 most recent meetings (Oct 29 – Nov 27); 3 summaries read |
| GitHub | averyracine/Bodi-OS | ✅ | full repo |
| **Local folders / Desktop / Downloads** | user's computer | ❌ **no computer attached** to this cloud session | not audited |
| **Exported AI conversations** (Claude, ChatGPT, Manus) | n/a | ❌ none found in Drive; exports not provided | not audited |
| Personal Gmail | personal | ❌ not connected (only the work Gmail is) | not audited |
| Slack, Notion, HubSpot, Asana, Linear, ClickUp, Monday, Atlassian, Canva, Figma, Ahrefs, Amplitude, Similarweb | n/a | ❌ connectors failed to connect (network policy) | not audited |
| Calendly, Apollo, Supabase, Stripe, Supermetrics, Windsor | connected | ⏸ deliberately not inspected (live business/financial data) | not audited |

## Top findings
1. **Three Google identities** (ISS Drive, IPW Gmail/Calendar, personal Gmail for Claude) split the work. Retrieval requires knowing which account holds what.
2. **No source of truth for claims and numbers.** Lease $4.4k vs $5.4k, operator scope, tenure and physician counts conflict across docs, and older docs contain now-banned claims. Fixed by [[claims-and-numbers]].
3. **Version sprawl:** 13 deck versions; START HERE says V7.2 is authoritative, the V9 doc says V8.2, and V8.2 isn't in Drive.
4. **52% of Drive files sit loose at root**; 16 Google Docs named `*.md`; 7+ duplicate sets; 2 empty folders.
5. **Security:** a plaintext CRM credential in a Drive doc; a GitHub PAT exposed in an earlier chat (revocation unconfirmed); 9 lead sheets with third-party PII; patient before/after footage in the ad-creatives folder.
6. **Activity gaps:** no Drive edits after Oct 13; no Practice Growth Calls booked after Nov 16; Fireflies billing lapsed ~Nov 27; ClearSync/BODI:OS silent since May.
7. **Missing documentation:** no decision log, SOP index, prompt library, org chart, finance tracking or meeting-notes repository. Bodi-OS has no spec or code.
8. **Gmail has no labels**: 382 unread, and every stream is mixed together.

---

## Appendix A: Google Drive audit
### 1. Summary stats

| Metric | Count |
|---|---|
| Total items found | **99** (13 folders + 86 files) |
| Owned by me | 9 folders, 74 files |
| Shared (owned by others) | 4 folders, 12 files: Mike's Inspiring Physicians account owns 3 folders and 10 files; Kerime's personal gmail owns 1 folder and 2 files |
| Files loose at My Drive root | **45** (52% of all files) |
| Empty folders | 2 (`Partner Review (Oct 2026)`, `Creative Library (staging, not shared)`) |
| Google Docs | 31 (16 of them titled `*.md`) |
| Google Sheets | 9 (all lead, call or booking data) |
| Google Slides | 11 (deck versions V4 to V8) |
| PPTX | 2 (V7.2 FINAL MASTER; Mike's original July deck) |
| PDF | 13 |
| Video (mp4/mov) | 16, about 600 MB in total |
| Images | 3 (logos) |
| Date range | 2026-04-29 to 2026-10-13. **No Drive activity after Oct 13, 2026.** |
| Businesses detected | FunSculpting, Inspiring Physicians, Inspired Surgical Supplies (ISS), ClearSync Health / BODI:OS (peptides/telehealth) |
| Shared drives | none seen (all parents trace to My Drive root `0AINe7KOLFmhgUk9PVA`) |

---

### 2. Folder tree

```
My Drive (root 0AINe7KOLFmhgUk9PVA)
├── [45 loose files — decks V4–V8, call lists, .md docs, ClearSync, LinkedIn, prompts]
├── FunSculpting — David Handoff/                         14qCq0ImLEstuWmgLSfr2poCd42F_sB-b  (me)
│   ├── 00_START HERE — David (doc)
│   ├── 01a_Landing Page Links / Synopsis / Business Model (doc, shared: Kerime gmail)
│   ├── 02a_Customer Call — Four Clinic Rollout (doc, shared: Mike)
│   ├── 02b_Physician Customer — Webinar + Feedback (doc, shared: Mike)
│   ├── 02c_CALL LIBRARY — All Recordings (doc)
│   ├── 06a_Why Fun Sculpting.pdf (shared: Mike)      <- "06" exists only as a file prefix; there is no 06 folder
│   ├── 01_FINAL PRESENTATION (START HERE)/               1oUYsLtHDJ4de5ITBGUOVPR3naBgtkgpA  (me)
│   │   └── FunSculpting_V7.2_FINAL_MASTER.pptx (25 MB)
│   ├── 02_FAQ INVESTOR PROGRAM (COVER 50%)/              1dSbG4EzuRYvecJmo3YXPMbBzcIGKWLWe  (shared: Kerime gmail)
│   │   └── Fun Sculpting Investor Program FAQ.pdf
│   ├── 03_FAQ + CLINICAL REFERENCE (ALL FAQS)/           1SQxj_kAAs2jTAsXqt63ctPqJ-gFR35Cu  (shared: Mike)
│   │   ├── 01_FunSculpting_Master_FAQ_2026.pdf
│   │   ├── 02_FunSculpting_Consultation_FAQ.pdf   <- flagged as a compliance liability by the V9 doc
│   │   ├── 03_FunSculpting_Stem_Cell_FAQ.pdf
│   │   └── Fun Sculpting Investor Program FAQ.pdf  <- duplicate of the copy in 02
│   ├── 04_FINANCING + APPLICATION (DONE ELECTRONICALLY)/ 1VA-KctQp-mPWdUS_2csVSJY8deGLtANJ  (shared: Mike)
│   │   ├── 01_FunSculpting_System_Application_Guide (doc)
│   │   └── 02_Taycor_Blank_Financing_Documents.pdf
│   ├── 05_PRODUCT ASSETS + CREATIVES (EXISTING ASSETS)/  1KkjJlbXwCe_1qsuQCDRfqmfosw3W-diD  (me)
│   │   ├── 00_WHAT IS IN HERE (doc)
│   │   ├── 01_Product + Mechanism Videos/                1AlaSch_NCa1e1cwDdCEvzgJ7NX3Rfhqf  (6 videos)
│   │   ├── 02_Ad Creatives/                              1DqcQIOLxPizroF3oUg_f9MBpkrAoHZ6M  (10 videos)
│   │   └── 03_Logos + Brand/                             1Nqq_28Uz2yoGBe5nx2VAwlFvVGezOXfX  (3 images)
│   └── Fun Sculpting Brochure /                          1ZMZNv7jaAj0RUpnrGDnVacBstBkcFht9  (shared: Mike; trailing space in name)
│       └── All in one FunSculpting Brochure Final.pdf
├── FunSculpting — INTERNAL (not shared with David)/      1qtPU48QCG2yuwQofVt8qYFADCflGvXPU  (me)
│   ├── ARCHIVE — START HERE (superseded 2026-08-28)
│   ├── ARCHIVE — Handoff for David Eravaci (long version)
│   ├── FunSculpting — Handoff for David DaVinci   <- contains a plaintext CRM password
│   ├── FunSculpting — What's Working
│   ├── FunSculpting — Sales Reference
│   └── FUNSCULPTING PRESENTATION July 2026 (Mike's original, 92 slides).pptx
├── FunSculpting — Creative Library (staging, not shared)/ 1_4cZ1U4FbREw8LYRhk2V1ChxuYQ5flFA  (EMPTY)
└── FunSculpting — Partner Review (Oct 2026)/             1UIgRGl7WYMdEBhQyDfrkIHdTY27tSLk7  (EMPTY)
```

The prior brief said there were numbered subfolders 01 to 06. In fact the Handoff folder has subfolders 01, 02, 03, 04 and 05, plus a folder named `Fun Sculpting Brochure `. "06" appears only as the file `06a_Why Fun Sculpting.pdf`.

---

### 3. Full file table

Owner is `me`, `shared:inspiringphysicians.com` (Mike) or `shared:gmail.com` (Kerime). Dates are last-modified, UTC.

#### 3a. Folders
| Title | Type | Parent | Owner | Modified | ID |
|---|---|---|---|---|---|
| FunSculpting — David Handoff | folder | root | me | 2026-08-31 | 14qCq0ImLEstuWmgLSfr2poCd42F_sB-b |
| FunSculpting — Partner Review (Oct 2026) | folder (empty) | root | me | 2026-10-10 | 1UIgRGl7WYMdEBhQyDfrkIHdTY27tSLk7 |
| FunSculpting — Creative Library (staging, not shared) | folder (empty) | root | me | 2026-08-28 | 1_4cZ1U4FbREw8LYRhk2V1ChxuYQ5flFA |
| FunSculpting — INTERNAL (not shared with David) | folder | root | me | 2026-08-28 | 1qtPU48QCG2yuwQofVt8qYFADCflGvXPU |
| 01_FINAL PRESENTATION (START HERE) | folder | David Handoff | me | 2026-08-31 | 1oUYsLtHDJ4de5ITBGUOVPR3naBgtkgpA |
| 02_FAQ INVESTOR PROGRAM (COVER 50%) | folder | David Handoff | shared:gmail.com | 2026-08-31 | 1dSbG4EzuRYvecJmo3YXPMbBzcIGKWLWe |
| 03_FAQ + CLINICAL REFERENCE (ALL FAQS) | folder | David Handoff | shared:inspiringphysicians.com | 2026-08-31 | 1SQxj_kAAs2jTAsXqt63ctPqJ-gFR35Cu |
| 04_FINANCING + APPLICATION (DONE ELECTRONICALLY) | folder | David Handoff | shared:inspiringphysicians.com | 2026-08-31 | 1VA-KctQp-mPWdUS_2csVSJY8deGLtANJ |
| 05_PRODUCT ASSETS + CREATIVES (EXISTING ASSETS) | folder | David Handoff | me | 2026-08-31 | 1KkjJlbXwCe_1qsuQCDRfqmfosw3W-diD |
| Fun Sculpting Brochure | folder | David Handoff | shared:inspiringphysicians.com | 2026-08-31 | 1ZMZNv7jaAj0RUpnrGDnVacBstBkcFht9 |
| 01_Product + Mechanism Videos | folder | 05_PRODUCT ASSETS | me | 2026-08-31 | 1AlaSch_NCa1e1cwDdCEvzgJ7NX3Rfhqf |
| 02_Ad Creatives | folder | 05_PRODUCT ASSETS | me | 2026-09-04 | 1DqcQIOLxPizroF3oUg_f9MBpkrAoHZ6M |
| 03_Logos + Brand | folder | 05_PRODUCT ASSETS | me | 2026-08-31 | 1Nqq_28Uz2yoGBe5nx2VAwlFvVGezOXfX |

#### 3b. Root (My Drive) — 45 loose files
| Title | Type | Owner | Modified | Size | ID |
|---|---|---|---|---|---|
| Carl - FunSculpting Recovery Calls (Oct 13) - LOG OUTCOMES HERE | sheet (leads PII) | me | 2026-10-13 | 3 KB | 1LS77jv4adXjSayxIxaoAjmdaeVIQEI7IMZFQYMleAxc |
| FunSculpting — New Caller Playbook (Oct 2026) | doc | me | 2026-10-09 | 8 KB | 120hxrGwfCwU5Xs33cOyNUpADOwj-Lj1ckcqk2DTCANI |
| FunSculpting — Caller Call Sheet (Oct 9, 2026) — newest leads first | sheet (leads PII) | me | 2026-10-09 | 10 KB | 1Oo4_m8p6CK5LkLZqHhXH-sfJBzGVfFPuOepmY3vNtRg |
| FunSculpting_ProviderDemo_Ad_CopySheet.md | doc | me | 2026-09-14 | 4 KB | 1YMbk7c49-9QZgRrSUd2uCYvt64zdas6Wfw6ionNbX14 |
| FunSculpting — Josh Call List #3 (Sep 2, 2026) | sheet (leads PII) | me | 2026-09-03 | 6 KB | 18PsJIfAk8_dAbzj_Ft9LzQYbxH4HqwtJU6hof0OCnAo |
| FunSculpting — Josh's Field Guide (Setter) | doc | me | 2026-09-02 | 10 KB | 13uG2Uv3FWklQ_R8NUKp45lcMm7HQApjQUh9lBnOngjg |
| FunSculpting_V9_PREBUILD_APPROVAL_20260901.md (copy A, later, 36 KB) | doc | me | 2026-09-02 00:09 | 36 KB | 1VAcUftoGY_M_NwLruFik2yism4bSPG0lIcgIcolPveU |
| FunSculpting_V9_PREBUILD_APPROVAL_20260901.md (copy B, earlier, 33 KB) | doc | me | 2026-09-02 00:02 | 33 KB | 1s9fylI9pm4nSlDxRyJWkxAuABE6J07FCDMlPtEsOlWM |
| FunSculpting_Booking_Reconciliation | sheet (leads PII) | me | 2026-09-01 | 9 KB | 10LqwJncoH2KvbOE3T3wi1hLe9OyWGFWxelkS6mX3qlA |
| FunSculpting — Josh Call List #2 (Aug 31, 2026) — Inbound leftovers + cold outbound | sheet (leads PII) | me | 2026-08-31 | 10 KB | 162VbLPO6ggqiUDfQ5KU7OkbIDgSqEN9hnH-isA1NhHc |
| FunSculpting_V8_Core_Deck | slides | me | 2026-08-29 | 81 KB | 1pWPAM_yxxgsTYhwKZeJJ_3NJKQpLOV68ZnwwMO7dLxA |
| FunSculpting_V8_1_Presenter_Cheat_Sheet.pdf | pdf | me | 2026-08-29 | 151 KB | 1NwaexptCo5zsr-DBXvWIMzyG-jRTXmWA |
| FunSculpting_Call_List_20260827 | sheet (leads PII) | me | 2026-08-27 | 4 KB | 1cq-Fj1MIWsUxBklJ3_gvagZ1_MzaaSHr9kqlDhjzjo0 |
| PROMPT_FOR_CHATGPT.md | doc | me | 2026-08-27 | 5 KB | 1EIZnx7TRsrbskFfu-xbj9RPhJV7laZz-3ILiBMZL8OA |
| FunSculpting_V6_POWERPOINT_MASTER | slides | me | 2026-08-27 | 6.2 MB | 1egAUgDOPZpYXUaZVukKvoyoSqCDrSEWz_NXj29_Aqns |
| FunSculpting_V5_3_1_ALL_VIDEO_RESTORED | slides | me | 2026-08-27 | 7.4 MB | 18UadzsV7eOx3-YpUcRJLc2EF8ArRDkPTgy-zlRBDyOU |
| FunSculpting_V5_3_ALL_VIDEO_RESTORED | slides | me | 2026-08-27 | 7.4 MB | 1uNpAHCQS92L6C9sDsaYJgLz7U2tZUplV27SzLKCQ5mk |
| FunSculpting_Higgsfield_Generation_Specs.md | doc | me | 2026-08-27 | 13 KB | 1lHMPVXqlpZ5w5VjCPSh-QDUPR_EXJbCYSGg63qyANy0 |
| FunSculpting — Meta/ISS Leads, No Booking (Josh call list, Aug 26 2026) | sheet (leads PII) | me | 2026-08-27 | 4 KB | 1j9ReM3IBA4yJ97XQSQ1XHz7AjY_j5kVb9xsZ3bE6UNw |
| FunSculpting_Meta_Lead_Call_Script_20260819.md | doc | me | 2026-08-25 | 9 KB | 1rtYWeKOjcGSgoaMysmIogelIziiphWCp-cS7FvMaMJU |
| FunSculpting — Practice Growth Call Recap — [named prospect / clinic] — Aug 17, 2026 | doc (3rd-party) | me | 2026-08-25 | 6 KB | 1dTfGRuotS4mbSO41u6dv0nyBHJmIYd8_h9dGqXeeI5o |
| FunSculpting_V5_2_VIDEO_WORKING | slides | me | 2026-08-23 | 7.4 MB | 19N-yH1sIwChLNQ7C-LdAjmigEu8UaEdJkAQXZwghs6g |
| FunSculpting_V5_1_VIDEO_RESTORED | slides | me | 2026-08-22 | 7.4 MB | 1iEcLDzOycWVeytyvvuhQP6WyYF19MjrWKQqwfI50Eos |
| FunSculpting_V5_MEETING_READY (copy A 22:00) | slides | me | 2026-08-21 | 7.6 MB | 14Ykg3L0afKxIPdMe8LqXMhP_bXKwGzzvxnWRJ-U4ZNg |
| FunSculpting_V5_MEETING_READY (copy B 21:57) | slides | me | 2026-08-21 | 7.6 MB | 1fnM5NdgfSqtd5tmQveH-tXOZh78cqExqy2QdzJkQy20 |
| FunSculpting_Mechanism_Storyboard.pdf (copy A 19:09) | pdf | me | 2026-08-21 | 943 KB | 1Tnjt61fGOMUaFM3go5EY_pHxiWJ_wimE |
| FunSculpting_Mechanism_Storyboard.pdf (copy B 21:06) | pdf | me | 2026-08-21 | 1.9 MB | 1nGiPB8hsZb21gwGx4ppyka-vwSkCLvLX |
| FunSculpting_V4_CoreAppendix (copy A 18:01) | slides | me | 2026-08-21 | 5.1 MB | 18Q7BjVaiUU2jqwIVMB6iFRC5RJ86TZ2mmkv3iebA-co |
| FunSculpting_V4_CoreAppendix (copy B 07:42) | slides | me | 2026-08-21 | 5.1 MB | 1WTFghDgO1WJnVvVziQ22JY6ncyNaqE2X4yxzgcipqdY |
| FunSculpting_Call_List_v3_20260819 | sheet (leads PII) | me | 2026-08-19 | 21 KB | 1QqTub7kNjwrqSUwvcY02eirjGuvjN5pUPNe0K6cr6ak |
| FunSculpting_Call_List_20260819 | sheet (leads PII) | me | 2026-08-19 | 15 KB | 1L2SuFY0WZQ_KXoT9mA1SAFx67y8yfP4d7z9TicsCY28 |
| ChatGPT_Handoff_FunSculpting_Higgsfield_Ad.md | doc | me | 2026-08-18 | 4 KB | 1goliYMEX63u0_NC94sJKocVvSy_pVvF1CzhqWeNiUwE |
| IdleRoom_Ad_v1_Review_Packet.md | doc | me | 2026-08-18 | 6 KB | 1t7j3mIE4VWkNibDjYPiOWbK577auR4vamvgvEpb8E44 |
| Manus_Ads_Fix_Brief_20260812.md | doc | me | 2026-08-12 | 5 KB | 1-P8sDjozwi_koEihmYXyF4e5prEUIERLOnfprRKSHf4 |
| Claude — Updates for Avery | doc | me | 2026-07-22 | 1 KB | 10O2TB6_6mPs5OI4PN5DARL1vaJVn_HmOwV42S-AtmCE |
| Claude — Calendly Co-Host Setup (Action Needed) | doc | me | 2026-07-03 | 1 KB | 1rZ2z87biIAngW7gpJm06MY0nGX0nd6JDW_Sz6FwX_fo |
| linkedin-outreach-funsculpting-IP.md (copy A 06-15) | doc | me | 2026-06-15 | 6 KB | 1XrtqYLFVGg2jSEn5mc1CJxdj3HaZx0WYrPETjZCpiwE |
| linkedin-outreach-funsculpting-IP.md (copy B 06-14 19:40) | doc | me | 2026-06-14 | 5 KB | 1a07RoEIrTL9GD4zrQOaK8Eu4xSN4mYYsH2P40TJ9uBA |
| linkedin-outreach-funsculpting-IP.md (copy C 06-14 19:37) | doc | me | 2026-06-14 | 5 KB | 1ANRKFnMd3JgG_tzvO4Bqif5Uyz2259KRlrt-pqYzI6A |
| Inspiring_Physicians_Campaign_Plan.md (copy A 21:45) | doc | me | 2026-06-08 | 12 KB | 1lMCq0qdVe1gqC_gWrGFhyY_noXGsEjh_u6T7vl0wbqg |
| Inspiring_Physicians_Campaign_Plan.md (copy B 21:41) | doc | me | 2026-06-08 | 12 KB | 1vsu8vUik8FTeKeuAb97IPk-dkExk_RmQ-e1VJGY_OPI |
| FunSculpting_Social_Media_Handoff_Jacob.md | doc | me | 2026-05-28 | 6 KB | 1VmmoGRfeD6IXvjviXxXvs9K9dipZpmda37tJAE_5m00 |
| clearsync-website-improvements.md | doc | me | 2026-05-27 | 18 KB | 1QvnwNydTbXXySnVjrRkOmke67Kq8pd6ZZ3RbZCHC5O4 |
| ClearSync_Investor_OnePager.pdf | pdf (confidential) | me | 2026-05-25 | 4 KB | 1oUahvhe_Msvan1LvG7IacNLz4h2yYbeu |
| linkedin-posts.md | doc | me | 2026-04-29 | 6 KB | 1YbxdOruPZzChSF8xWBgrxA418eWLUGWiOj2fTcm9SqE |

#### 3c. FunSculpting — David Handoff (direct children)
| Title | Type | Owner | Modified | ID |
|---|---|---|---|---|
| 00_START HERE — David | doc | me | 2026-09-08 | 14CGFyzZq5RrdFPTb1fj_MVi2MZbRNsSmVt9ihQFZqSQ |
| 01a_Landing Page Links / Synopsis / Business Model | doc | shared:gmail.com | 2026-08-31 | 1dswXJ5LTvyyE1pK_bxYgRVWuD6XP83Q7mmDM12exrY4 |
| 02a_Customer Call — Four Clinic Rollout | doc | shared:inspiringphysicians.com | 2026-08-28 | 1GLPRAypdgG80x0k3YcDk8aL82293CfrB6nmitW5IIvE |
| 02b_Physician Customer — Webinar + Feedback | doc | shared:inspiringphysicians.com | 2026-08-28 | 1XIYTGb8nYF-egzqZLUPoF7-Yp55wz65yZVZJsndE87g |
| 02c_CALL LIBRARY — All Recordings | doc | me | 2026-08-31 | 1IZMDa3B85GbJkC8Bu5ozMVl1d57qxVAyRMGzp5qR2ec |
| 06a_Why Fun Sculpting.pdf | pdf | shared:inspiringphysicians.com | 2026-08-28 | 1agQRnhRKU1naaMXBpMR7evhwF44tD17Z |

#### 3d. Handoff subfolders
| Title | Type | Folder | Owner | Modified | ID |
|---|---|---|---|---|---|
| FunSculpting_V7.2_FINAL_MASTER.pptx (25 MB) | pptx | 01_FINAL PRESENTATION | me | 2026-08-28 | 15LvvGs4raEm13icVxC5jWnnqUwcHY6wN |
| Fun Sculpting Investor Program FAQ.pdf | pdf | 02_FAQ INVESTOR | shared:gmail.com | 2026-08-31 | 1apDa-fj3uV8srPcTIqPCsxG8XGmXGBIx |
| 01_FunSculpting_Master_FAQ_2026.pdf | pdf | 03_FAQ + CLINICAL | shared:inspiringphysicians.com | 2026-08-28 | 13mfr1e6OHlFOWjl2HqbtzPj5MYey4Jwq |
| 02_FunSculpting_Consultation_FAQ.pdf | pdf | 03_FAQ + CLINICAL | shared:inspiringphysicians.com | 2026-08-28 | 1Ye9_DeVns0igLKLZ4_oyJHS4OMbbmlKN |
| 03_FunSculpting_Stem_Cell_FAQ.pdf | pdf | 03_FAQ + CLINICAL | shared:inspiringphysicians.com | 2026-08-28 | 1UkfIn2teoBF9JETEmMTzYMz3xJSMLPsa |
| Fun Sculpting Investor Program FAQ.pdf (duplicate) | pdf | 03_FAQ + CLINICAL | shared:inspiringphysicians.com | 2026-08-31 | 1u5f68KsuEo8YHZN5U1u5Ns35Sw5bssWL |
| 01_FunSculpting_System_Application_Guide | doc | 04_FINANCING | shared:inspiringphysicians.com | 2026-08-28 | 1OPgGIN1fELKPuQ8SUNNVwdwm6IZt1dM0SiNHDZGeOFE |
| 02_Taycor_Blank_Financing_Documents.pdf | pdf (financial form) | 04_FINANCING | shared:inspiringphysicians.com | 2026-08-28 | 1gBzu2waqNBVKrWwZ1atSPSYCxl1NIGEX |
| All in one FunSculpting Brochure Final.pdf (6.9 MB) | pdf | Fun Sculpting Brochure | shared:inspiringphysicians.com | 2026-08-31 | 1UgNb8Gy4DPZhEqIYbSL7RO4uI6E1py2_ |
| 00_WHAT IS IN HERE | doc | 05_PRODUCT ASSETS | me | 2026-08-31 | 1IvbxfJkMn-mDtrOfzQwpZuAtZopE_R7xsLKGRm1-7T8 |
| 02_Traditional_Lipo__slide38.mp4 | video | 05/01_Videos | me | 2026-08-31 | 1vexee8dLTIE8NWQpLJPGm_KelTxxg_Aj |
| 03_laser_lipolysis.mp4 | video | 05/01_Videos | me | 2026-08-27 | 1m-fSpCKVMHgxdj13_WtGxuXd0g-EF4sj |
| 04_Cryolipolysis__slide40.mp4 | video | 05/01_Videos | me | 2026-08-31 | 1m08iczjdVRpxk6R_a4Fg-Z1pD1eiJa_X |
| 06_Liquid_Gold__slide50.mp4 | video | 05/01_Videos | me | 2026-08-31 | 1PXhnySss-0NDbwKzG5knPt7-Vi533OfR |
| 07_funsculpting_mechanical_retraction_FINAL.mp4 | video | 05/01_Videos | me | 2026-08-28 | 1mkGBfeU3ZTieRMXptmmC0cmi6cTi1KiA |
| Fun Sculpting Maintains Tissue Integrity.mp4 (44 MB) | video | 05/01_Videos | me | 2026-06-12 | 1cCUZL51ndJ2EX1-4eHLBlft4H9pWuUEt |
| FunSculpting_IdleRoom_Ad_V3.4_FINAL_9x16.mp4 | video | 05/02_Ad Creatives | me | 2026-08-20 | 1WWJtI0qmu0wg_3exuBvS8EcHwy6LgeMW |
| FunSculpting_Provider_Short_18s_9x16.mp4 | video | 05/02_Ad Creatives | me | 2026-08-12 | 1_HFkwv0ntn3M8qdyZqEIc8LCbYeoF9pb |
| bring funsculpting 2.mov | video | 05/02_Ad Creatives | me | 2026-06-23 | 1PhUNqccDoaUnWwB2pQRLq3iv8mhvtQCl |
| before&after [patient].mp4 (patient likeness) | video | 05/02_Ad Creatives | me | 2026-06-29 | 1PDFc3MlLXek3ESjAxYSEwLpN1_op2EOm |
| FunSculpting Story - FINAL with captions + logo.mp4 | video | 05/02_Ad Creatives | me | 2026-06-12 | 1D6x1YXeANlt2fXnp-JIVMA21fo6g5OnV |
| FunSculpting Story - CAPTIONED with emojis.mp4 | video | 05/02_Ad Creatives | me | 2026-06-12 | 14sQCggm27O7f60BzQ_c5q_Y2jnjpkGEz |
| FunSculpting Story - Mike & James with machine b-roll.mp4 | video | 05/02_Ad Creatives | me | 2026-06-12 | 16brHSCY05Nh0F_gXSYv2pphPZ1nOt0fO |
| _stage_bts_funsculpting.mp4 (76 MB raw) | video | 05/02_Ad Creatives | me | 2026-08-18 | 1DOAviXjKM2wiBWCkSmBhGX2V8gxIQ3dM |
| info2 funsculpting.mp4 (155 MB raw) | video | 05/02_Ad Creatives | me | 2026-05-10 | 1GBLzNL1tEfu0k3Plf8FN5dWegEfSyyGz |
| info doctor shoot.mp4 (119 MB raw) | video | 05/02_Ad Creatives | me | 2026-05-10 | 18q3dD0a_Tx882qlTvLHBXo1yFZBIyonX |
| funsculpting.png | image | 05/03_Logos | me | 2026-08-31 | 1cAr5jfZd6Fogeyc7yO9synLfsNJ2fFWv |
| funsculpting-logo-transparent.png | image | 05/03_Logos | me | 2026-08-31 | 1mxSNrRyz2iCHLbvR17C7jhVx-8Pwa3Je |
| logo-v2-on-white.jpg | image | 05/03_Logos | me | 2026-08-31 | 194N8_mOf-quqwMxRicEkwdbKyw63DHPO |

#### 3e. FunSculpting — INTERNAL (not shared with David)
| Title | Type | Owner | Modified | ID |
|---|---|---|---|---|
| ARCHIVE — START HERE (superseded 2026-08-28) | doc | me | 2026-08-28 | 1b6Bgc6yHbTNAeRU5SWYOcSvcd6RnuC-8alNXjFGygcw |
| ARCHIVE — Handoff for David Eravaci (long version) | doc | me | 2026-08-28 | 1HdGsVoN1j4u4UrJHFtuW7oCxLzZplGadDgKtQ5vb3ak |
| FunSculpting — Handoff for David DaVinci (contains credential) | doc | me | 2026-08-25 | 1efZd0JXd4Ij5IYdrkK40iSCft8Hy8KvNGjZd5cNH2Mk |
| FunSculpting — What's Working | doc | me | 2026-08-25 | 1WUTwQAIIASf2qMZq-rsk4YrOGBr8f9-rZCpE2kz9WCc |
| FunSculpting — Sales Reference | doc | me | 2026-08-25 | 1H1voXnrBWzb5Ne1wMm2czLk9Kg_MChvEOXOAhBVaJpQ |
| FUNSCULPTING PRESENTATION July 2026 (Mike's original, 92 slides).pptx (26 MB) | pptx | me | 2026-10-12 | 1uAnW1_OpBEL74Q50qJy9ukQHhQPSYqZW |

---

### 4. Key document summaries (15 read)

1. **00_START HERE — David** (Handoff root, last edited Sep 8). This is the canonical map for David's handoff. FunSculpting is described as one physician-facing platform with six cash-pay service lines. It sets the reading order (V7.2 pptx, Four Clinic Rollout call, Master FAQ, Financing, Assets) and names **V7.2 FINAL MASTER.pptx (75 slides)** as the authoritative deck. The deck must be presented from PowerPoint, because Slides strips the 9 embedded videos. Deal flow: call, then Taycor financing app, then intro to James, then James closes. It also covers the "locked numbers" ($249.5K system; lease about $4.4–5.4K/mo; $6,500 per case; 550+ placed), forwarding rules (never forward the call recording that captured a second prospect), and CRM access at iss-leads.vercel.app ("look, don't touch"). Roles: Avery (owner), Mike (clinical, pricing, rates), James (CEO, closer). It also lists staff phone numbers.
2. **00_WHAT IS IN HERE** (05_PRODUCT ASSETS, Aug 31). The index for the assets folder. It lists 9 deck videos by slide number, the ad creatives (IdleRoom V3.4 is the converter, about $204 spend for one booked call), the long-form Story cuts, and 3 raw files (internal, not yet reviewed). The asset rule: Mike can appear on camera but never operates the device; Dr. Dean is the operator. **Mismatch:** it promises 9 videos plus a hero loop, a still and the storyboard PDF, but the folder holds only 6 videos. Some clips are "still being added."
3. **FunSculpting_V9_PREBUILD_APPROVAL_20260901.md** (root, 2 copies). A Claude-authored approval package for V9 of the deck. **Status: nothing built; V8.2 untouched.** It adds Avery's 2026-09-02 "governing rule": the story must run competitors first, then our method. The Master FAQ overrides parts of Mike's script. The Consultation FAQ is flagged as a compliance liability that is still being handed out. It lists blocking unverified claims (10× stem-cell yield, "Level 1 aseptic", no BMI limit, recovery times, BBL as an "add-on", whether $249.5K is the current price) and 5 open questions (PA scope; canonical lease of $4,400 vs $5,400; runtime; and others). It references V8.2 files and a V8.1 Claim Register that are **not in Drive**.
4. **FunSculpting — New Caller Playbook (Oct 2026)** (root). The newest SOP-like doc: a setter's script whose only goal is to book a 30-minute Practice Growth Call with Avery and Mike. It covers openers by lead age, 4 qualifying questions, booking on the phone, texting rules, voicemail cadence (3 tries), banned phrases ("FDA approved", "non-invasive", prices) and a do-not-call list. Internal only.
5. **FunSculpting — Josh's Field Guide (Setter)** (root, Sep 2). Pre-flight Q&A for Josh (appointment setter): the job is booking, not selling. It gives the regulatory phrasing (510(k) cleared), the banned claims list, the "stem-cell firewall", training details (40 h didactic, 2 live cases plus 4 proctored), the provider mix across 550+ placements, and **a commission of $5,000 per install**. The New Caller Playbook is effectively the generalized successor.
6. **FunSculpting — What's Working** (INTERNAL, Aug 25). An operator brief for David built from live Meta spend and the CRM. About $11.35K of spend produced about 25 booked calls and 1 signed $249.5K deal (Philadelphia Medical Group, Aug 6), roughly $450 per booked call blended. BundleMultiplier creative pointed at Calendly is the workhorse. Instant forms, Messenger and the website form produced zero pipeline. Meta's conversion column is unreliable, so ads should be judged on CRM bookings. It also lists setup items (pixel, Calendly integration, UTMs) and mistakes already paid for.
7. **FunSculpting — Handoff for David DaVinci** (INTERNAL, Aug 25). The long-form predecessor to START HERE. It still names **V5.3** as the master deck, which makes it superseded. It contains the call library links, close-sequence email template, financing rules, full ad inventory with ad IDs, and "locked facts". **It contains a plaintext CRM username and temporary password.** Open items: a sandbox Taycor link, a CRM read-only role, and media upload.
8. **01a_Landing Page Links / Synopsis / Business Model** (Handoff, owned by Kerime's gmail). A short note with landing pages (misspelled "funscultping.com"), InspiringPhysicians.com, and an agency lead-gen synopsis: leads at about $140 each, Meta access granted to an agency, and a Miro business-flow board link. It suggests David's side (Kerime) is bringing an agency.
9. **Inspiring_Physicians_Campaign_Plan.md** (root, 2 copies, Jun 8). A multi-offer funnel plan for the Inspiring Physicians umbrella. Offers: FunSculpting demo, then Physician Training, then Focus Essentials supplements. Channels are Google Search, LinkedIn and email (Apollo outbound kept separate from inbound in the iss-leads CRM). Targets: 40 bookings/month at a CPL under $150, on about $5K/month spend. Status is a plan only, and it uses revenue claims ("$25–50K/mo") that the later compliance docs ban.
10. **FunSculpting_Social_Media_Handoff_Jacob.md** (root, May). A social brief for Jacob: dual B2B/D2C audiences, the GLP-1 hook, James as brand face, and brand colors and fonts (navy #0a1628 plus gold #e89c4a; Fraunces and Manrope). **Outdated and non-compliant** by current rules: it says "non-invasive", "zero physician time" and "$30–90K/mo", and uses the retired calendly.com/inspiredsurgical/30min link.
11. **linkedin-outreach-funsculpting-IP.md** (root, 3 copies, Jun). LinkedIn connection and InMail sequences for FunSculpting and Inspiring Physicians. Its claims conflict with later docs: "non-invasive", "harmonic", "$1,500 per procedure", "25 years / 1,000+ physicians", plus a different Calendly link and an 800 number. Superseded by the compliance rules.
12. **Manus_Ads_Fix_Brief_20260812.md** (root). A Claude-to-Manus (AI agent) handoff listing Meta Ads fixes: appeal disapproved traffic ads, a self-resumed paused campaign, budget rebalancing, a failing CAPI dataset ID, and dead cards on an ad account. It references the Supabase `iss_leads` CRM and two ad accounts (ISS and one labeled "Kenneth"). A point-in-time ops doc, now stale.
13. **PROMPT_FOR_CHATGPT.md** (root, Aug 27). A prompt that asks ChatGPT to write Seedance/Higgsfield image-to-video prompts for 2 mechanism videos ("Preserved Architecture" and "Mechanical Retraction"). It is a precise spec of the 3-axis mechanism and the visual and claim constraints. It is related to `FunSculpting_Higgsfield_Generation_Specs.md` and `ChatGPT_Handoff_FunSculpting_Higgsfield_Ad.md`.
14. **clearsync-website-improvements.md** (root, May 27). A different business: **ClearSync Health** (clearsynchealth.com), an Arizona telehealth wellness and peptide platform on Next.js and Supabase. It is a website audit covering contrast bugs, copy rewrites, SEO/JSON-LD, OG assets and HIPAA posture. It notes the Supabase PHI project is waiting on a BAA/Team plan, and that the meta tags mention a "BØDI.OS AI coach" that is not on the site.
15. **ClearSync_Investor_OnePager.pdf** (root, May 2026, marked Confidential). Avery is the founder. Product: the **BODI:OS** AI nutrition and fitness app plus a telehealth funnel with Strive Compound pharmacy fulfillment, covering peptides, HRT/TRT and ketamine. Four revenue streams. 18-month plan: AZ launch Q3 2026, BODI:OS v1 Q4 2026, $1M ARR by month 12. The ask is a $1.5–2.5M seed. **This is the only Drive evidence of the Bodi-OS project.**

Also skimmed: **Claude — Calendly Co-Host Setup** (Jul 3). A Claude note asking approval to add 2 Calendly seats for Mike and James at about $48/mo; it mentions the last 4 digits of a card. **Claude — Updates for Avery** (Jul 22). A Claude note confirming a Jul 24 reconnect call invite with a prospect and Mike. Both are transient AI status notes.

Not read: content of the 9 lead/call sheets (third-party PII; per policy only titles noted), the PPTX and Slides decks, videos, the FAQ PDFs, financing docs, the Practice Growth Call Recap (names a third-party prospect), 02a/02b customer call docs, the Call Library, ARCHIVE docs, Sales Reference, IdleRoom packet, Higgsfield specs, the ad copy sheet, linkedin-posts and the Meta call script.

---

### 5. Duplicates & version conflicts

**Exact or near-exact duplicates (same title):**
| Title | Copies | Notes |
|---|---|---|
| FunSculpting_V9_PREBUILD_APPROVAL_20260901.md | 2 (root) | Created 7 minutes apart. A (1VAcUf…, 36 KB) is later and larger, probably the version with the 09-02 governing rule. B (1s9fyl…, 33 KB) is likely superseded. |
| FunSculpting_V5_MEETING_READY | 2 (root) | 3 minutes apart, about 7.6 MB each |
| FunSculpting_V4_CoreAppendix | 2 (root) | Same day, 5.1 MB each |
| FunSculpting_Mechanism_Storyboard.pdf | 2 (root) | Different sizes (943 KB vs 1.9 MB), so they are different renders |
| linkedin-outreach-funsculpting-IP.md | 3 (root) | 06-14 19:37, 06-14 19:40, 06-15 |
| Inspiring_Physicians_Campaign_Plan.md | 2 (root) | 4 minutes apart |
| Fun Sculpting Investor Program FAQ.pdf | 2 (folder 02 and folder 03) | Identical size (188,035 B). Different owners (Kerime and Mike). |
| FunSculpting_V5_3 vs V5_3_1 _ALL_VIDEO_RESTORED | 2 | Near-identical size; V5_3_1 is the later one |

**Deck version sprawl (11 Slides files, 2 pptx, plus referenced versions not in Drive):**
V4_CoreAppendix ×2 → V5_MEETING_READY ×2 → V5_1_VIDEO_RESTORED → V5_2_VIDEO_WORKING → V5_3_ALL_VIDEO_RESTORED → V5_3_1 → V6_POWERPOINT_MASTER → **V7.2_FINAL_MASTER.pptx (authoritative per START HERE)** → V8_Core_Deck (Slides, 81 KB, probably text-only) → V8_1_Presenter_Cheat_Sheet.pdf → *V8.2_MEETING_READY.pptx (referenced, not in Drive)* → *V9 (approved plan only, not built)*. There is also Mike's original 92-slide July deck (pptx), which was modified on **Oct 12**, later than any other deck.

The source of truth is unclear: START HERE says V7.2 is authoritative, but V8 and V8.1 exist and the V9 doc says V8.2 is the current baseline.

**Call-list sprawl (9 sheets):** Call_List_20260819 → Call_List_v3_20260819 → Meta/ISS Leads No Booking (Aug 26) → Call_List_20260827 → Josh #2 (Aug 31) → Booking_Reconciliation (Sep 1) → Josh #3 (Sep 2) → Caller Call Sheet (Oct 9) → Carl Recovery Calls (Oct 13). These are snapshots exported from the CRM, and they overlap heavily.

**Content conflicts between docs (important for a knowledge vault):**
- Lease figure: $4,400 vs $5,400 (V9 open question).
- Who can operate: START HERE says "NP, PA, MD, DO or naturopath"; the Master FAQ (per V9) is stricter on PAs.
- Old "locked facts" in the DaVinci handoff include "Level 1 aseptic" and "93–94% stem-cell viability". V9 says these are undocumented.
- Positioning: "non-invasive", "staff-run / zero physician time" and specific revenue claims (Jacob, LinkedIn and IP campaign docs) are now banned phrases (Playbook, Josh guide).
- Company tenure and reach: "20+ years" vs "25 years"; "600+" vs "1,000+" physicians trained; 550+ systems placed.
- Booking links: three different Calendly links are in circulation (`/practice-growth-call` is current; `/inspiredsurgical/30min` is retired; `/funsculpting-demo` is legacy).
- David's surname is spelled differently across docs ("Eravaci" vs "DaVinci").
- Meta ad account act_1515… is called "Avery's personal" in one doc and "Kenneth" in another.

---

### 6. Naming problems

- **16 Google Docs named `*.md`.** They were uploaded from markdown and converted, so the extension is misleading. Examples: PROMPT_FOR_CHATGPT.md, all the V9/linkedin/IP plan/Jacob/clearsync/Manus/Higgsfield/IdleRoom/ad-copy docs, and linkedin-posts.md.
- Vague or raw video names: `info2 funsculpting.mp4`, `info doctor shoot.mp4`, `_stage_bts_funsculpting.mp4`, `bring funsculpting 2.mov`, `before&after [patient].mp4` (includes a person's first name).
- Video numbering does not match slide order (acknowledged in 00_WHAT IS IN HERE). Some clips carry `__slideNN`, some do not (`03_laser_lipolysis.mp4`, `Fun Sculpting Maintains Tissue Integrity.mp4`).
- Brand spelled three ways: `FunSculpting`, `Fun Sculpting`, `FUNSCULPTING`. A landing-page link is misspelled `funscultping.com`.
- The folder `Fun Sculpting Brochure ` has a trailing space and does not follow the 0N_ numbering. "06a" is a loose file with no 06 folder.
- Inconsistent date formats: `20260819`, `(Aug 31, 2026)`, `(Oct 13)`, `July 2026`.
- Version-suffix chaos: `_V5_3_1`, `V7.2`, `V8_1`, `_FINAL`, `_FINAL_MASTER`, `_MEETING_READY`, `_WORKING`, `_RESTORED`.
- AI-agent status notes titled "Claude — …" are mixed with business docs.
- Person names in file titles: Carl, Josh, Jacob, David, and a named third-party prospect and clinic in the call recap.

---

### 7. Outdated / superseded

| File | Why |
|---|---|
| ARCHIVE — START HERE (superseded 2026-08-28) | Self-labeled superseded |
| ARCHIVE — Handoff for David Eravaci (long version) | Self-labeled archive |
| FunSculpting — Handoff for David DaVinci | Points to V5.3 as master. Superseded by 00_START HERE (V7.2). Also holds a credential. |
| FunSculpting_V4 … V6 decks (9 Slides files) | Superseded by V7.2. The Slides copies cannot play the embedded video anyway. |
| FunSculpting_V8_Core_Deck / V8_1 cheat sheet | Intermediate; V8.2 and V9 are referenced as later (not in Drive) |
| FunSculpting_V9_PREBUILD copy B (1s9fyl…) | Earlier, smaller duplicate |
| Call lists Aug 19 → Sep 2 (7 sheets) | Point-in-time snapshots superseded by the CRM and the Oct sheets |
| FunSculpting_Meta_Lead_Call_Script_20260819.md | Likely superseded by the Josh Field Guide and the New Caller Playbook |
| FunSculpting_Social_Media_Handoff_Jacob.md | May 2026, retired booking link, now-banned claims |
| linkedin-outreach ×3, linkedin-posts.md, IP Campaign Plan ×2 | Pre-compliance claims; plans with no recorded execution |
| Manus_Ads_Fix_Brief_20260812.md | Point-in-time ops brief |
| Claude — Updates for Avery / Calendly Co-Host Setup | Transient July status notes |
| 02_FunSculpting_Consultation_FAQ.pdf | The V9 doc says it violates the Master FAQ's banned terms and should be retired |

---

### 8. Sensitive / restricted (titles only; contents not reproduced)

| File | Why sensitive |
|---|---|
| **FunSculpting — Handoff for David DaVinci** | **Plaintext CRM username and temporary password.** Rotate the password and remove it from the doc. |
| 00_START HERE — David; Handoff for David DaVinci | Internal staff mobile numbers. CRM URL with no read-only tier. |
| 9 sheets: Carl Recovery Calls; Caller Call Sheet Oct 9; Josh Call List #2, #3; Meta/ISS Leads No Booking; Call_List_20260819; Call_List_v3_20260819; Call_List_20260827; Booking_Reconciliation | Third-party lead PII. Per the Playbook these are rows with names, phones, emails and prefilled booking links. Some leads did not consent to texting. |
| FunSculpting — Practice Growth Call Recap — [named prospect] — Aug 17 | Named third-party prospect and business notes. The related recording contains a second prospect's call and must never be forwarded. |
| New Caller Playbook; Josh's Field Guide; What's Working | Named third-party leads, clinics and do-not-call lists; deal values |
| 04_FINANCING: 02_Taycor_Blank_Financing_Documents.pdf; 01_System_Application_Guide | Financing and credit application material. Blank, but financial/credit-related; owned by Mike. |
| Fun Sculpting Investor Program FAQ.pdf (×2) | Investor and financial program terms |
| ClearSync_Investor_OnePager.pdf | Marked "Confidential"; fundraising terms; founder's personal email |
| Claude — Calendly Co-Host Setup | Billing detail (card last 4 digits, plan cost) |
| Manus_Ads_Fix_Brief; What's Working; Handoff DaVinci | Ad account, business manager and pixel IDs; ad spend |
| before&after [patient].mp4 | Patient before/after footage. Likeness and consent risk (PHI-adjacent). |
| info doctor shoot / info2 / _stage_bts (raw) | Unreviewed raw footage, flagged internal-only in 00_WHAT IS IN HERE |
| FUNSCULPTING PRESENTATION July 2026 (Mike's original).pptx | Internal; founder narration; kept out of David's folder |
| clearsync-website-improvements.md | Mentions a PHI Supabase project with BAA not yet signed (compliance posture) |
| 01a_Landing Page Links… (owned by an external gmail) | Mentions a third-party agency email with Meta access |

No tax returns, bank statements, IDs, signed contracts or actual patient medical records were found.

---

### 9. Businesses / projects / people detected

**Businesses and projects**
- **FunSculpting**: a minimally invasive, FDA 510(k)-cleared body contouring and adipose-harvest system sold B2B to practices (about $249.5K system price). Nearly all of the Drive (about 90% of files).
- **Inspiring Physicians (Worldwide)**: the parent/umbrella brand (inspiringphysicians.com). Its offers are FunSculpting, Physician Training / Core Dimension Training, **Focus Essentials** supplements, regenerative and stem-cell work (L2Bio, SmartHarvest logo), and an Investor Program ("cover 50%").
- **Inspired Surgical Supplies (ISS)**: Avery's work domain. Runs the "ISS" Meta ad account and the `iss-leads` CRM (Vercel + Supabase). Effectively the sales and marketing arm and distributor.
- **ClearSync Health / BODI:OS**: Avery's own venture, an Arizona telehealth platform (peptides, HRT/TRT, ketamine) with Strive Compound pharmacy plus the **BODI:OS** AI nutrition and fitness app. Only 2 files in Drive (website audit and investor one-pager). **No Bodi-OS product, spec or roadmap docs are in Drive.**
- **Peptides**: only inside ClearSync docs. **CME**: no hits. **Waitlist**: ClearSync site copy only. **Invoice, budget, P&L**: none.
- **Tools and AI**: Claude/Cowork (status notes, V9 package, Manus brief), ChatGPT (prompt docs), Manus (AI agent), Higgsfield/Seedance (AI video), Fireflies (call recordings), Calendly, Taycor (financing), Meta Ads, Google Ads, Apollo, Supermetrics, Miro, Supabase, Vercel, Next.js.
- **Creative concepts**: IdleRoom ad, BundleMultiplier, UntappedPatients, Shania talking-head, the FunSculpting Story.

**People (first names and roles only)**
- **Avery**: owner of this Drive. Runs marketing, ads, CRM and sales calls for FunSculpting; founder of ClearSync.
- **Mike**: clinical, pricing and rates authority at Inspiring Physicians. On-camera talent (never operates the device). Owns the shared FAQ, financing and brochure folders.
- **James**: CEO and founder; closer; brand face.
- **David**: incoming partner/operator receiving the "Handoff" package. Runs his own team and ad budget. Read-only CRM user.
- **Kerime**: external (personal gmail). Owns the Investor FAQ folder and the 01a synopsis doc; likely on David's side.
- **Josh**: appointment setter, $5K per install commission (Aug–Sep).
- **Carl**: caller on recovery calls (Oct).
- **Jacob**: social media contractor (May).
- **Dr. Dean**: on-camera device operator; also quoted as a ClearSync provider.
- **Shania**: talking-head ad talent.
- **Ben**: new rep coached by Mike.
- **Kenneth**: name attached to one Meta ad account.
- Customers and prospects appear by name only in sheets and call docs (one closed deal: Philadelphia Medical Group). Not enumerated here.

---

### 10. Gaps (what is missing)

- **No SOP index or operating manual.** SOP-like content is scattered across the Playbook, the Josh guide, the Meta call script and START HERE.
- **No decision log.** Decisions (V7.2 authoritative, competitors-first rule, banned claims, Calendly-only rule) live inside long docs.
- **No single claims and numbers register.** The V8.1 Claim Register is referenced but absent, and the "locked facts" conflict between docs.
- **Missing referenced files:** V8.2_MEETING_READY.pptx, the V8.2 Mike call change handoff, the V8.1 Claim Register, the V8 build handoff, the 66-minute Mike + Avery transcript, the V5.3 pptx with video, CUT_A and CUT_C clips, and the deck clips 01 Living Adipose, 05 3D Whip, 08 Mechanism, 09 One Patient 48hr, the hero loop and still.
- **Empty folders:** `Partner Review (Oct 2026)` has nothing in it despite its name. `Creative Library (staging)` is empty; the media went to 05 instead.
- No folder for ClearSync / BODI:OS, Inspiring Physicians strategy, or ISS operations.
- No finance tracking (P&L, ad budget ledger, commissions owed), contracts or agreements folder, or org chart / roles and contacts doc.
- No meeting notes repository. Recordings live in Fireflies; only 2 short customer-call docs exist.
- No master lead list in Drive (the CRM is the source of truth; the sheets are stale exports). No data retention or cleanup policy for those lead sheets.
- No prompt library. Prompts are scattered (PROMPT_FOR_CHATGPT, ChatGPT_Handoff, Higgsfield specs).
- No Drive activity since Oct 13, 2026. Six weeks of work may exist elsewhere (local machine, repo, Claude).

---

### 11. Access limitations hit

- 4 folders and 12 files are owned by others (Mike's domain and Kerime's gmail). They are read-only for Avery (`canEdit=false`, `canMoveItemWithinDrive=false`), so a reorganization cannot move them. Avery can only shortcut them, or ask the owners.
- Several files Avery owns inside shared folders (all videos and logos in 05, the V7.2 pptx) also show `canMoveItemWithinDrive=false`. A connector-driven move may be refused; plan to do those moves in the Drive UI.
- The `sharedWithMe = true` query returned nothing, even though shared files exist. Everything shared sits inside Avery's own folder tree. Shared items were enumerated with `owner != 'me'` instead.
- Negated parent queries (`not parentId = …`) returned empty, so orphans could not be ruled out with that method. As a cross-check, a recency listing of about 50 items surfaced nothing outside the known tree.
- Search pages were capped at about 5–45 results regardless of pageSize. All folder and child listings were paginated until no token remained.
- Not checked: Trash, shared drives (no evidence any exist), and file permissions/sharing visibility (who can see what).
- By policy, the 9 lead sheets, PPTX/Slides decks, videos, FAQ and financing PDFs, and named-prospect docs were not opened. Their content is described from titles and other docs only.

---

## Appendix B: Gmail, Calendar, Fireflies audit
### 1. Gmail

#### Labels and volume
- System labels only. There is one user label, `[Imap]/Drafts`, and it is empty. **No filing system exists.**
- Totals: Sent 821 threads (966 messages). Inbox 616 threads, 382 unread. Important 239. Drafts 66. Starred 1. Spam 3.
- Categories: Updates 340 (274 unread). Primary/Personal 188. Promotions 60. Social and Forums 0.
- Last 90 days: about 770 threads in Sent and about 390 in the Inbox. Sent is large because of automated self-notifications and batch cold outreach.

#### Top domains (by count, from about 300 sampled thread headers)
| Domain | Role |
|---|---|
| inspiringphysicians.com | Internal team: Avery, Mike, James. Most of the human traffic |
| fireflies.ai | Meeting recaps, meeting prep, billing problems |
| taycor.com | Equipment-financing partner (2 reps) |
| inspiredsurgicalsupplies.com | Website contact-form notifications (ISS) |
| supermetrics.com | Marketing analytics newsletters |
| n8n.io | Automation platform: security and instance notices |
| claude.com / anthropic.com | Claude account notices |
| openai.com | ChatGPT Ads product updates |
| google.com | Search Console (funsculpting.com), Drive shares, security alerts, calendar |
| calendly.com | Booking notifications (a few) |
| merlamedia.com | PR agency proposal |
| higgsfield.ai, manus.im, paddle.com, link.com, supabase.io | Tool and billing notices |
| Many clinic and med-spa domains, plus personal Gmail/Outlook addresses of physicians | Prospects and clients |

#### Recurring subjects and themes
1. **Cold outbound to med spas.** Subjects follow the pattern "Dr. {Last}, expanding {Clinic}'s services". There are dozens per batch, sent mid-November. Earlier batches used hook subjects such as "Emsculpt + GLP stack", "Body lane for Beauty. Body. Brain." and "CoolSculpting package math". There are many bounce notices.
2. **Post-webinar follow-up.** Subjects follow the pattern "Next Steps: Webinar Replay & Launching / Funding Application — Fun Sculpting".
3. **Financing pipeline.**
   - Self-sent automated alerts: "Financing page opened (desktop/mobile), visit N today" and "Financing application: {Business} (FS-YYMMDD-XXXXX)".
   - Taycor application status threads.
   - MMM Solutions financing-structure threads.
4. **Daily "FunSculpting call sheet — {Day}"**, emailed to the personal Gmail address. Looks automated.
5. **Independent Sales Representative Agreements.** Sent to about 8 new 1099-style reps in late October.
6. **Physician recruiting.** Subjects follow the patterns "Introduction: Dr. X and Dr. Vitaly – Physician Role at RegenCore, Palo Alto" and "Physician Candidate Recap – Dr. X". These place providers into client clinics.
7. **Center of Excellence / Exclusive Territory Protection offers** to high-value physicians.
8. **Weekly "National Sales Call Recap"** from Mike to the rep team.
9. **Fireflies meeting recaps** for every provider webinar.

#### Threads opened (3)
- **"FunSculpting Retainer Proposal – Draft"** (Avery to self). This is Avery's own "Practice Growth Retainer": a website rebuild plus local SEO, Google Business Profile, reviews and content for med spas, at $1k, $1.5k or $2k per month with a 3-month minimum. It is a separate agency-style revenue line.
- **"National Sales Call Recap – Nov 23"** (from Mike). The national rep team's targets are 8–10 in-person physician-office visits per day, booking webinars, and an "AI Field Sales Guide" with ChatGPT prompts. Two new providers were trained in Scottsdale.
- **"Worth 60 seconds: who we're really looking for"** (from Mike). Rep-hiring criteria for building regions: coachability, work ethic, integrity, consistency.

#### SaaS and tools in use (from email evidence)
- **AI and automation:** Fireflies (AI Credits subscription **canceled after 3 failed payments**, late November), n8n (self-hosted or cloud instance), Supabase (new signup to confirm), Claude/Anthropic, OpenAI (ChatGPT Ads advertiser), Manus, Higgsfield (AI video; payment needs updating).
- **Analytics and marketing:** Google Search Console (funsculpting.com), Supermetrics, Google Drive/Slides ("FunSculpting_Presentation_2026_Redesign"), TapeACall (sales-call recordings).
- **Booking and meetings:** Calendly, Google Meet, Zoom.
- **Payments:** Link (Stripe), Paddle.
- **Not seen in the sampled email:** Google Ads, GTM, WordPress, GitHub, Apollo or Stripe dashboard notices. They may use other addresses or have notifications turned off.

#### Sensitive categories (counted only, not read)
Keyword counts are rough and overlap with business mail.

| Category | Count | Notes |
|---|---|---|
| Tax | 2 clear threads | Tax returns for a related entity, "ACS". About 31 keyword hits, mostly noise |
| Insurance claim | 1 | |
| Banking / payments | About 8 clear | Transaction summary, wire instructions on a client invoice, failed-payment notices. About 183 keyword hits, mostly noise |
| Account security alerts | At least 2 | |
| Possible personal medical/procedure scheduling | 1 | |
| Legal / attorney | 0 obvious | |
| Personal or relationship | 1 forwarded personal-network message | |

---

### 2. Google Calendar
- **Calendars:** the primary Workspace calendar and US Holidays. No secondary or project calendars.
- **Window covered:** about Sep 30 to Dec 29. There are **33 events**, and **none are recurring.**
- **Dominant type (about 27 events):** "{Prospect name} and Avery Racine + Michael Berta". This is a Calendly-generated 1:1 demo or discovery call, usually with 3 attendees: prospect, Avery and Mike.
- **Other types:**
  - Discovery call with a health company (7 attendees).
  - "Practice Growth Call" with a clinic.
  - "FunSculpting x RegenCore — call with James".
  - "Center of Excellence pricing call".
  - 2 canceled "TEST Claude Funnel" events. These were booking-funnel tests.
  - One upcoming meeting with a financial advisor on Nov 30. Flagged as personal finance and not opened.
- **Cadence:** about 2–4 demo calls per week from October to mid-November. Nothing is booked from Nov 17 onward apart from the Nov 30 item. **Demo bookings dropped off on Avery's calendar after mid-November.** Recruiting and webinars appear to have moved to Mike's calendar, judging from Fireflies.
- **No routines on the calendar:** no standups, focus blocks or personal routines.

---

### 3. Fireflies
- **User:** Avery (admin). About 4,440 minutes consumed. No integrations. **No channels or folders.**
- `get_transcripts` returned **50 meetings, the cap, all from Oct 29 to Nov 27.** The full 120-day window has more; it was not paginated. **All 50 were organized by Mike**, so the bot is recording his calendar under Avery's workspace.
- **Meeting types (out of 50):**

| Type | Count | Examples |
|---|---|---|
| "FunSculpting Provider Webinar" sessions | About 20 | Some are 1-minute duplicates, and one has a bogus 2,578-minute duration |
| Provider-recruitment interviews (MD, PA, NP) | About 14 | Placing clinicians into client clinics in Palo Alto, Philadelphia, Toledo and elsewhere |
| Clinic prospect demos / physician intros | About 10 | Booked through field reps, with titles carrying the rep and Regional Sales Manager names |
| Clinic-specific webinar confirmations | 3 | |
| Investor meeting | 1 | |
| Stem-cell model call | 1 | |
| Unnamed | 1 | |

- **Strategy-relevant summaries (3):**
  1. **Investor meeting (Nov 6).** An outside investor group wants to diversify by buying 1–2 devices through a new LLC that leases them to doctors on revenue share. Scottsdale due-diligence visit proposed for Nov 30–Dec 4; Mike owes lease agreements and training materials.
  2. **Stem-cell / RegenCore model call (Oct 30).** Compared an adipose-derived stem-cell add-on with umbilical-cord products, using lab, vial and storage fees and about $10k packages. The marketing offer is 90 days of support with 20 guaranteed leads; signing the lease triggers training and onsite support.
  3. **Palo Alto provider recruitment (Nov 18).** Recruiting part-time PAs, NPs and MDs for a clinic owned by a chiropractor. Training is 40 hours of didactics, 10 videos, Scottsdale hands-on and 4 proctored cases, with CME credit available. Device is about $250k, or a lease of about $4.4k–$5.5k per month; cases average about $6.5k.

---

### 4. Businesses and projects detected

| Entity / project | Evidence |
|---|---|
| **FunSculpting** (the core business) | Device sales and leasing to clinics. Domains funsculpting.com and go.funsculpting.com. Webinars, demos, financing, outbound email |
| **Inspiring Physicians (Worldwide)** | Umbrella brand and email domain. Mike's title is "National Sales Manager, Fun Sculpting \| Inspiring Physicians Worldwide" |
| **Inspired Surgical Supplies (ISS)** | Mike is listed as CEO. Contact-form submissions go to Avery and a sales inbox |
| **Equipment financing program** | Taycor partner, plus Medshift as an alternative. Custom financing landing page with visit tracking and application IDs (FS-…) |
| **Physician recruiting / placement service** | Interviews and introductions of candidates to client clinics (RegenCore, RootedRX/Toledo, Philadelphia) |
| **Provider training / CME** | Scottsdale training center: 40 hours of didactics, proctored cases, CME credits |
| **Center of Excellence / Exclusive Territory program** | Premium territory offer to select physicians |
| **Regenerative / stem-cell add-on** | Adipose stem-cell harvesting and storage model pitched alongside body contouring |
| **National field-rep network** | Independent sales rep agreements, Regional Sales Managers, weekly national sales call |
| **Avery's "Practice Growth Retainer"** | Agency service: website rebuild plus local SEO, GBP and reviews for med spas ($1–2k/month) |
| **Investor / device-leasing LLC deal** | Investor meeting; due diligence in progress |
| **PR initiative** | Merla Media PR proposal (September–November) |
| **ChatGPT Ads** | Avery is enrolled as an advertiser |
| **A related entity, "ACS"** | Appears only in tax emails (sensitive; not explored) |
| **Bodi-OS / peptides** | **No email or calendar evidence.** Peptides appear only as a service a client clinic might offer, in one Fireflies summary. CME appears only inside meeting summaries |

---

### 6. Recurring workflows that could be automated or put in the vault
1. **Demo booking → pre-call brief → recap → "Next Steps" email.** This already partly happens through Fireflies prep and recap emails. Template the follow-up ("Webinar Replay + Funding Application") and log each prospect to a CRM note.
2. **Financing funnel.** Page-visit and application alerts currently arrive as self-emails. Route them to a pipeline table instead (Supabase or n8n) with a daily digest, and automate the Taycor handoff.
3. **Daily call sheet.** Already generated. Store it in the vault and connect it to outcomes.
4. **Cold outbound batches.** Add personalization, bounce handling and domain verification; bounce rates are visible.
5. **Rep onboarding.** Contractor agreement → signature tracking → training kit (AI Field Sales Guide).
6. **Provider recruiting pipeline.** Interview → recap → introduction to clinic → Scottsdale training scheduling. This is highly repetitive.
7. **Weekly National Sales Call recap.** Auto-draft it from the recording.
8. **Investor / Center of Excellence deal rooms.** Standard document packet: lease agreements, training materials, references.
9. **Retainer clients (new).** Monthly local SEO, GBP and review reporting through Supermetrics.
10. **Inbox hygiene.** 382 unread and no labels. Auto-label by stream: Prospects, Financing, Recruiting, Reps, Vendors/Billing, Notifications.

---

### 7. Access limitations
- **Gmail:** works.
  - The search `category:primary` with `-in:sent` returned an empty result. `in:inbox` worked.
  - Search previews show only the oldest ~5 messages per thread.
  - Domain counts are a sample of about 300 threads, not complete.
- **Calendar:** works. One window of about 90 days was pulled, and the output was too large to show inline, so it was parsed offline. Only Avery's own calendar was read.
- **Fireflies:** works. The 50-meeting cap was hit, so only Oct 29–Nov 27 was seen and earlier meetings in the 120-day window were not paginated. No channels.
  - **Billing warning:** the AI Credits subscription was canceled on about Nov 27 after failed payments. Recording and summaries may stop.
- **Other connectors:** these MCP servers failed to connect through the proxy: Slack, Notion, HubSpot, Klaviyo, Asana, Linear, ClickUp, Monday, Atlassian, Canva, Figma, Ahrefs, Amplitude, Similarweb. Calendly, Apollo, Supabase, Stripe, Drive, Supermetrics, Windsor and GitHub are connected but were not used in this audit.
