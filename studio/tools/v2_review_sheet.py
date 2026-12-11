"""Timecoded review sheets for the V2 masters (docs/v2/02_REVIEW_SHEETS.md), from the narration timelines.
Each row: timecode (HH:MM:SS:FF @30), beat, the spoken line, what is on screen, its source, and what to check."""
import json, os
ROOT = os.path.join(os.path.dirname(__file__), '..')
ON = {  # beat -> (on-screen summary, check)
 'NAM2': {
  'open': ('Empty treatment room. Big type: "An empty treatment room still costs money." then "Before you buy another device / Ask what it takes to build a service around it."', 'Reads at phone size'),
  'room': ('Empty room. "No surgery center needed." / "It fits a treatment room you already have." / "Facility requirements vary by state."', 'Facility wording approved (Mike); webinar line, MFAQ Q53–54 qualifier'),
  'reveal': ('Real device photo in rendered room; logo; "Minimally invasive body contouring" / "Patient awake · local anesthesia"; label "Product photo, rendered room".', 'Procedure wording approved (Mike)'),
  'diff': ('"No heat" and "No freezing" struck through; "Physical removal" checked; "A vibration-assisted cannula removes the fat."', 'Matches MFAQ #1/#9; no competitor named'),
  'fees': ('"$0 per-use fee"; "Disposables ~$250 per case".', 'MFAQ #52/#58 still current'),
  'box': ('"Business in a box" with four drawn icons, then one full-screen card per item: Provider training; Front-desk training; Consent forms; Launch marketing ("Ad budget set on your call"). Then quote: "You went to medical school to practice medicine, not marketing."', 'Each card matches the spoken item; included services confirmed (Mike)'),
  'training': ('"Provider training": 40 hours coursework → 10 procedure videos → 2 supervised live cases → 4 proctored cases in your office.', 'MFAQ #22 path still current'),
  'patients': ('"Your first patients": 1 Patients already in your chart → 2 GLP-1 patients with stubborn areas → 3 Consult: body contouring, if eligible. "Body contouring is not a substitute for medical weight management."', 'Caveat visible; no weight-loss claim'),
  'econ': ('"One illustrative month" ("Example, not a forecast"): $6,500 per case, $250 disposables, $4,400 equipment/month; 0 / 1 / 2 cases = −$4,400 / $1,850 / $8,100; "Before labor, marketing, facility and other overhead."; "Pricing, volume and payment terms vary. Your call models break-even with your actual costs."', '$4,400 vs $5,400 decided; card approved'),
  'close': ('Room under the end card: logo, "Book a Practice Growth Call", "We’ll model the case volume, staffing, and launch plan for your practice."', 'Narrator and end card share the CTA'),
 },
 'ACC2': {
  'crash': ('Top-down night highway (drawn): a car loses control, skids, strikes the guardrail and leaves the road; white flash and cracked-glass cut; aftermath with hazard lights. No people shown. Label "Dramatization".', 'Non-graphic; label visible; Autobahn named only as the company account'),
  'grip': ('Line-art reenactment: hand on a cannula handle; the long stroke shortens and stalls. Label "Dramatization · schematic".', 'Non-graphic; "loss of his practice" from the decks (company account)'),
  'question': ('Close view of the device; headline carries the line.', 'Handpiece not visible in the only product photo (missing asset)'),
  'design': ('"Schematic, not to scale": "By hand" (2–4 in stroke); a counter to "~200 designs"; "With the handpiece" (small, fast motion at the tip); then the logo.', 'Mechanism depiction approved (Mike)'),
  'close': ('Device room under the end card: logo, "See the device, and walk through how the service would fit your practice.", "Book a Practice Growth Call".', 'Narrator and end card share the CTA'),
 }}
SRC = {'NAM2': {'open': 'Brief', 'room': 'Webinar (Fireflies 11-13, 12-07); MFAQ Q53–54', 'reveal': 'MFAQ #1, #3, #6 (PENDING)', 'diff': 'MFAQ #1, #9; webinar',
                'fees': 'MFAQ #52, #58', 'box': 'MFAQ #22, #73; V7.2 (PENDING); webinar 12-07 (medical-school line)', 'training': 'MFAQ #22',
                'patients': 'NCP; V9; MFAQ #36', 'econ': 'Brief; MFAQ #57, #58, #60; V7.2/MIKE ($4,400 CONFLICT with INV #46)', 'close': 'Brief'},
       'ACC2': {'crash': 'MIKE slide 10 notes; STORY transcript (company account; Autobahn)', 'grip': 'MIKE (2–4 inch stroke; loss of practice)', 'question': 'Brief',
                'design': 'MIKE; STORY; MFAQ #1, #10 (~200 designs)', 'close': 'Brief'}}
def tc(s):
    f = int(round(s * 30)); return f'{f // 108000:02}:{f // 1800 % 60:02}:{f // 30 % 60:02}:{f % 30:02}'
out = ['# V3 timecoded review sheets', '', 'Timecode is HH:MM:SS:FF at 30 fps, identical for 16:9 and 9:16 and for captioned and clean masters.',
       'Narration times are measured from the scratch AI voice (Kokoro, am_michael); a recorded narrator re-times the cut via `tools/v2_voice.py`-style measurement.', '',
       'Source keys are defined in `01_SOURCE_LEDGER.md`.', '']
for film, title in [('NAM2', 'Film 1 · Not Another Machine (V3)'), ('ACC2', 'Film 2 · The Accident (V3)')]:
    tl = json.load(open(os.path.join(ROOT, 'timeline', 'v2', f'{film}.timeline.json')))
    out += [f'## {title}: {tc(tl["total"])} ({tl["total"]:.1f} s)', '']
    for b in tl['beats']:
        scr, chk = ON[film][b['id']]
        out += [f'### {tc(b["start"])}–{tc(b["start"] + b["dur"])} · {b["id"]}', '', f'**On screen:** {scr}', '', f'**Source:** {SRC[film][b["id"]]}', '',
                f'**Check:** {chk}', '', '| In | Out | Narration | Caption |', '|---|---|---|---|']
        for l in [l for l in tl['lines'] if l['beat'] == b['id']]:
            out.append(f'| {tc(l["start"])} | {tc(l["end"])} | {l["text"]} | {"on-screen type (not doubled)" if l.get("onScreen") else "burned in (captioned master)"} |')
        out += ['', '| Reviewer notes |', '|---|', '|  |', '']
open(os.path.join(ROOT, 'docs', 'v2', '02_REVIEW_SHEETS.md'), 'w').write('\n'.join(out))
print('ok')
