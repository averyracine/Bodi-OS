# V2 Source Ledger: every factual claim and where it comes from

Checked 2026-12-10 against the company's Google Drive (read-only) and the V1 audit (`docs/03_FACTS_AND_CLAIMS.md`).
**Governing document:** the Master FAQ 2026 (V9 Pre-Build Approval Package says so; the Consultation FAQ is legacy).
**Authority for clinical, pricing and rates:** Mike Berta (per "00_START HERE — David").
I did not open or reproduce credentials. The handoff doc's CRM login lines and the deck's dial-in code were skipped.

**Status key**
- **Sourced:** wording appears in the governing doc. Usable.
- **Deck-only:** appears in sales decks only, not the Master FAQ. Used with a qualifier, and needs Mike's sign-off.
- **Conflict:** sources disagree. Not stated as fact.
- **Not found:** not used.

## Source keys

| Key | Document | Drive ID | Date |
|---|---|---|---|
| MFAQ | 01_FunSculpting_Master_FAQ_2026.pdf (86 Q&A, v1.0) | 13mfr1e6OHlFOWjl2HqbtzPj5MYey4Jwq | 2026-08-28 |
| V9 | FunSculpting_V9_PREBUILD_APPROVAL_20260901 | 1VAcUftoGY_M_NwLruFik2yism4bSPG0lIcgIcolPveU | 2026-09-02 |
| NCP | New Caller Playbook (Oct 2026) | 120hxrGwfCwU5Xs33cOyNUpADOwj-Lj1ckcqk2DTCANI | 2026-10-09 |
| SH | 00_START HERE — David | 14CGFyzZq5RrdFPTb1fj_MVi2MZbRNsSmVt9ihQFZqSQ | 2026-09-08 |
| V7.2 | FunSculpting_V7.2_FINAL_MASTER.pptx (webinar deck) | 15LvvGs4raEm13icVxC5jWnnqUwcHY6wN | 2026-08-28 |
| MIKE | FUNSCULPTING PRESENTATION July 2026 (92 slides) | 1uAnW1_OpBEL74Q50qJy9ukQHhQPSYqZW | 2026-10-12 |
| SR | Sales Reference | 1H1voXnrBWzb5Ne1wMm2czLk9Kg_MChvEOXOAhBVaJpQ | 2026-08-25 |
| JFG | Josh's Field Guide (Setter) | 13uG2Uv3FWklQ_R8NUKp45lcMm7HQApjQUh9lBnOngjg | 2026-09-02 |
| INV | Investor Program FAQ | 1apDa-fj3uV8srPcTIqPCsxG8XGmXGBIx | 2026-08-31 |
| STORY | FunSculpting Story – FINAL with captions + logo (transcript) | 1D6x1YXeANlt2fXnp-JIVMA21fo6g5OnV | 2026-06-12 |
| CR | Claims & numbers register (repo, branch `claude/determined-heisenberg-7xxwcn`) | avery-os/02_Areas/compliance/claims-and-numbers.md | 2026-11-29 |

## Verification asked for in the brief

### Procedure: what the device does
- **The V1 films were correct to show a cannula-based procedure.**
  - MFAQ #1: "minimally invasive, office-based body contouring platform that utilizes tumescent local anesthesia, controlled infiltration, aspiration, and a vibration-assisted handpiece". It "physically removes targeted fat".
  - MFAQ #3: access is through small sites with a cannula.
  - MFAQ #6: the patient is awake.
- **It is NOT non-invasive.** MFAQ #3: "Fun Sculpting should not be described as non-invasive." NCP and JFG also ban the term. **V2 contains no "non-invasive" language.**
- **Approved plain-English name** (MFAQ #3): "Minimally invasive body contouring performed under local tumescent anesthesia." MFAQ #85 also allows "awake body contouring".
  - **V2 wording:** "minimally invasive body contouring, done in the office, with the patient awake under local anesthesia." It is a paraphrase of MFAQ #1, #3 and #6, and simplifies "local tumescent anesthesia" to "local anesthesia". **Needs Mike's OK.**
- **FDA status:** MFAQ #11 says the system has a 510(k) clearance. **Not used in V2**, because the verbatim Indications for Use text is still missing (V9). Never write "FDA approved".

### Operator roles
- MFAQ #13: "All states for MD, DO's and PA's can perform these procedures."
- NP, PA and RN authority varies by state (MFAQ #17–19). MFAQ #86 bans "Anyone can perform it".
- **Conflict:** START HERE allows naturopaths and excludes RNs. No FAQ mentions naturopaths.
- **V2 decision:**
  - The narration says "a trained provider performs it", using NCP's own words. No credential list, no delegation.
  - "Your team" appears only on front-desk and outreach tasks, never on the procedure.
- **Workflow footage:** no approved clinician or staff workflow footage was found. The three raw shoots are interviews only and have not been reviewed frame by frame. **V2 shows no people performing roles.** The room is shown without staff.

### Pricing model
- **No sessions or memberships.** HO: "No 'sessions packages' language." **V2 has no session-package language.**
- **No per-use fee:** MFAQ #52, "no per-use equipment fee charged simply for activating the system". Disposables still apply (#51).
- **$6,500 per case: sourced.** MFAQ #57: "conservative illustration is a $6,500 average procedure… not a guarantee." A range of $3,500–$6,500 appears in HO.
- **$250 disposables: sourced.** MFAQ #58: "approximately $250 in direct disposable supplies per standard case."
- **$4,400/month payment: conflict.**
  - $4,400 appears in V7.2 and MIKE ("Assumes Monthly Loan Payment of $4,400").
  - $5,400 appears in INV #46.
  - A real July 2026 approval came to $5,418.35/month (SR).
  - **V2 uses $4,400 because the brief specifies it.** It is labeled "illustrative monthly equipment payment" and the narration says payment terms vary. **Mike must approve, or swap in $5,400.** The card is data-driven, so a swap is a one-line change (`src/v2/nam2/script.ts`).
- **Break-even: conflict.**
  - "One case can cover the lease" (V7.2).
  - "3–5 patients/month" (SH).
  - MFAQ #60 hedges: "illustrations—not promised results".
  - JFG bans "One case a month and you're already profiting".
  - **V2 states no break-even point.** It shows the arithmetic and says the call models break-even on the practice's own costs.
  - The narration never uses the words "profit" or "covers the lease".
- **The arithmetic** (checked): $6,500 − $250 − $4,400 = $1,850; 2 × ($6,500 − $250) − $4,400 = $8,100; 0 cases = −$4,400.
- **The card states the exclusions:** "Before labor, marketing, facility and other overhead."

### Launch offer: what is included
| Deliverable (brief) | Source | Status | V2 wording |
|---|---|---|---|
| Provider training | MFAQ #22: 40 h didactic → 10 procedural videos → 2 supervised live cases → 4 proctored cases at the practice | Sourced | "Provider training: coursework, then supervised and proctored cases" |
| Front-desk consult booking | V7.2 "Phone & consultation training", "front-end staff training" | Deck-only | "Front-desk training: phone and consult scripts" |
| Forms and SOPs | V7.2 "pre/post consent forms"; no SOP document found | Deck-only (forms); SOPs not found | "Consent forms" only. **"SOPs" is not claimed.** |
| Existing-patient outreach | MFAQ #78 (ask about the existing patient base); MFAQ #73 "Patient lead activation"; V9 script on GLP-1 and hormone patients in the database | Sourced as a practice activity; **not found as a supplied service** | Shown under **Your team**: "Tell existing patients", with "Patient lead activation" listed as support (MFAQ #73) |
| Launch marketing | V7.2: "90-day launch campaign: Google Ads + Meta Ads, run for you through the first 90 days"; MFAQ #73 "Marketing launch" | Deck-only (90-day detail); sourced ("Marketing launch") | "Launch marketing campaign" with no duration claimed. **"90 days" is held until Mike confirms.** |
| Ad spend | Not documented for practices. The $11,350 figure is FunSculpting's own spend. | Not found | The card says "Ad budget: set on your call". No claim that spend is included or excluded. |
| Lead guarantee | "Guarantee 20 leads per month" (V7.2, MIKE); banned by NCP, JFG and MFAQ #69–70 | Banned | **Not used.** No lead numbers anywhere. |
| Practice responsibility | INV #49: "The practice is responsible for actively implementing and marketing" | Sourced | Basis for the supplies vs. your-team split |

### First consults (lead sources)
- **GLP-1 / weight-management patients:**
  - NCP: "their patients finish a GLP-1 course, lose the weight, and are left with stubborn areas."
  - V9: "the fastest patients… are already in your database, especially your GLP-1 and hormone patients."
- **Required caveat**, MFAQ #36: it is "not a substitute for medical weight management". V2 says "body contouring for areas that remain after weight loss", never weight loss itself.
- **Patient eligibility:** V2 says "if eligible" and makes no BMI or candidacy claims. BMI is a blocked claim in CR.

### Origin story (Film 2)
| Claim | Source | Status |
|---|---|---|
| A dermatologist was injured in a car accident | MIKE slide 10 notes; STORY transcript ("He was a dermatologist"; "got in a crash… went underneath the embankment… messed up his arm") | Company's own account, unverified independently. **Narration attributes it: "According to the company's account".** |
| Autobahn | MIKE; STORY | Company's account. **Not used**: location is not needed and is unverified. |
| He could no longer make the 2–4 inch back-and-forth stroke | MIKE: "'I can't move my hand two to four inches the way traditional lipo requires.'" | Company's account. Used as the manual-stroke schematic. |
| Engineers built a device that makes an amplitude / whipping motion at the cannula tip | STORY transcript; MIKE ("three-dimensional whipping rotation"); MFAQ #1 ("vibration-assisted handpiece") | Sourced (mechanism class). The motion drawing is a **labeled schematic**, not an engineering drawing. |
| ~200 iterations; infrasonic frequency | MIKE; MFAQ #10 corroborates | Sourced but **not used** (not needed in 60 s) |
| Physician's name, accident date or year, engineers' identity, prototype images | — | **Not found.** V2 names no one and dates nothing. |
| "No rupture of adipocytes / no stress on stem cells" | MIKE | **Banned** (MFAQ #10; V9 flags it for removal). Not used. |
| Outcomes, recovery, anesthesia beyond "local" | — | Not used in Film 2 |

### People and voice
- **James Finnegan:** CEO and founder (SR). HO calls the origin video a "Mike and James" piece. **Who was injured is not documented.** V2 does not say the founder is the dermatologist.
- **Dr. Dean:** the on-camera operator in ads. Mike never operates on camera ("00_WHAT IS IN HERE").
- **Narrator:** not recorded yet. See the handoff.

## V3 additions (webinar order)
| Line | Source | Status |
|---|---|---|
| "No surgery center needed. It fits a treatment room you already have." | Webinar (Physician Intro 11-13; Provider Webinar 12-07: "You don't need… a surgery center… an 8 by 8 treatment room"); MFAQ Q53–54 | Webinar wording. On-screen qualifier: "Facility requirements vary by state." **PENDING Mike** |
| "No heat. No freezing. A vibration-assisted cannula physically removes the fat." | MFAQ #1 (vibration-assisted handpiece), #9 (no RF, laser or ultrasound energy); webinar "rip, tear, cut, heat or freeze" | Sourced |
| "There's no per-use fee. Disposables run about $250 a case." | MFAQ #52, #58 | Sourced |
| "You went to medical school to practice medicine, not marketing." | Provider Webinar 12-07 ("…to be a medical doctor, not a marketing guru") | Paraphrase of a live line; positioning, not a factual claim |
| Training: 40 h coursework, 10 procedure videos, 2 supervised live cases, 4 proctored cases in your office | MFAQ #22 | Sourced |
| "Your first patients may already be in your chart, like GLP-1 patients left with stubborn areas." | NCP; V9; MFAQ #36 caveat on screen | Sourced as a practice activity |
| Autobahn (spoken) | MIKE; STORY | Company's account. **Now used**, at the reviewer's request, inside the attribution "According to the company's account". |
| "He was facing the loss of his practice." | V7.2 / MIKE decks | Company's account (decks only; not said on calls) |
| "Close to two hundred designs" | MIKE ("nearly 200"); MFAQ #10 | Sourced (company account) |

## Device assets inventory
| Asset | Where | Used in V2 |
|---|---|---|
| Device plate (cart: AMPLITUDE module, aspiration unit, infiltration pump, canister), cut from ExtraRoom ad | `remotion/public/img/device_plate.png` | Yes. It is the only real product image available. It is placed in a 3D room at a cart height of 1.38 m, with the orange studio rim neutralized in-shader. |
| Mechanism Storyboard PDFs (schematic) | Drive 1Tnjt61f…, 1nGiPB8h… | Not downloaded. The V2 schematic is drawn fresh and labeled "Schematic". |
| Mechanical retraction clip, comparison clips (traditional lipo, laser, cryo) | Drive (under 10 MB) | Not used (comparison clips invite competitor claims) |
| Story / B-roll videos (38–44 MB), raw doctor shoots (119–155 MB) | Drive | Over the connector's download cap; no workflow footage could be confirmed |
| Logos | Drive | V1 wordmark kept |
| Product photography, prototype images, engineering drawings | — | **Missing** |
| Clinician and front-desk workflow footage | — | **Missing** |

## Open items for Mike (blocking final, not blocking review)
1. **Procedure line:** approve the V2 plain-English line (Film 1, reveal).
2. **Payment:** $4,400 or $5,400 as the illustrative monthly payment, and is the economics card approved for this film at all?
3. **Included services:**
   - Confirm phone/consult training and consent forms are included.
   - Is "90-day" launch marketing current?
   - Is ad spend separate, and how should we say it?
4. **Operators:** confirm "a trained provider performs it" is acceptable wording.
5. **Origin story:**
   - Is the account approved for a film?
   - Who was the dermatologist? Can he be named?
   - Is "hand" or "arm" accurate?
6. **Schematic:** does the device-motion schematic misrepresent the mechanism?
