"""Timecoded review sheets for the V2 masters (docs/v2/02_REVIEW_SHEETS.md), from the narration timelines.
Each row: timecode (HH:MM:SS:FF @30), beat, the spoken line, what is on screen, its source, and what to check."""
import json, os
ROOT = os.path.join(os.path.dirname(__file__), '..')
ON = {  # beat -> (on-screen summary, check)
 'NAM2': {
  'open': ('Bright empty treatment room; schedule card "Treatment room 2 · Tuesday": 9:00 Consult, rest Open. Headline carries line 1.', 'Opening reads at phone size; gap in the schedule is obvious'),
  'reveal': ('Real device photo in rendered clinical room; logo; "Minimally invasive body contouring" / "In-office, under local anesthesia"; label "Product photo, rendered room".', 'Device scale and light believable; procedure wording approved (Mike)'),
  'box': ('"Business in a box": one deliverable card at a time; ledger "FunSculpting supplies" vs "Your team handles"; first-consult path (existing weight-management patient → consult → contouring, if eligible) + "not a substitute for medical weight management".', 'Each card matches the spoken item; included services confirmed against current offer'),
  'econ': ('One card: $6,500/case, $250 disposables/case, $4,400/mo equipment (illustrative); 0 / 1 / 2 cases = −$4,400 / $1,850 / $8,100; "Before labor, marketing, facility and other overhead."; "Pricing, volume and payment terms vary. Not a guarantee. Your call models break-even with your actual costs."', 'Price, cases, costs and label visible together; readable aloud before it leaves; $4,400 vs $5,400 decided'),
  'close': ('Room returns under the end card: logo, "Book a Practice Growth Call", "We’ll model the case volume, staffing, and launch plan for your practice."', 'Narrator and end card say the same CTA'),
 },
 'ACC2': {
  'road': ('Night road (V1 render, reused), label "Dramatization".', 'Label visible throughout; short and non-graphic'),
  'grip': ('Line-art reenactment of a hand gripping a cannula handle; long stroke shortens and stalls. Label "Dramatization · schematic".', 'Non-graphic; label visible throughout'),
  'question': ('Close view of the device in the clinical room; headline carries the line.', 'Handpiece is not visible in the only product photo (missing asset)'),
  'design': ('"Same side view · Schematic, not to scale": "By hand" (long 2–4 in stroke) beside "With the handpiece" (hand nearly still, small fast motion at the tip); then the logo.', 'Mechanism depiction approved (Mike); no claim beyond the company account'),
  'close': ('Device room under the end card: logo, "See the device, and walk through how the service would fit your practice.", "Book a Practice Growth Call".', 'Narrator and end card share the CTA'),
 }}
SRC = {'NAM2': {'open': 'Brief (verbatim)', 'reveal': 'MFAQ #1, #3, #6 (paraphrase, PENDING)', 'box': 'MFAQ #22, #73, #78; V7.2 (PENDING); INV #49; NCP; V9; MFAQ #36',
                'econ': 'Brief; MFAQ #57, #58, #60; V7.2/MIKE ($4,400 CONFLICT with INV #46)', 'close': 'Brief (verbatim)'},
       'ACC2': {'road': 'MIKE slide 10 notes; STORY transcript (company account)', 'grip': 'MIKE (2–4 inch stroke); dramatization', 'question': 'Brief',
                'design': 'MIKE; STORY; MFAQ #1 (vibration-assisted handpiece)', 'close': 'Brief'}}
def tc(s):
    f = int(round(s * 30)); return f'{f // 108000:02}:{f // 1800 % 60:02}:{f // 30 % 60:02}:{f % 30:02}'
out = ['# V2 timecoded review sheets', '', 'Timecode is HH:MM:SS:FF at 30 fps, identical for 16:9 and 9:16 and for captioned and clean masters.',
       'Narration times are estimates at 140 wpm until the voice is recorded; when it is, the cut re-times to the measured lines.', '',
       'Source keys are defined in `01_SOURCE_LEDGER.md`.', '']
for film, title in [('NAM2', 'Film 1 · Not Another Machine (V2)'), ('ACC2', 'Film 2 · The Accident (V2)')]:
    tl = json.load(open(os.path.join(ROOT, 'timeline', 'v2', f'{film}.timeline.json')))
    out += [f'## {title}: {tc(tl["total"])} ({tl["total"]:.1f} s)', '']
    for b in tl['beats']:
        scr, chk = ON[film][b['id']]
        out += [f'### {tc(b["start"])}–{tc(b["start"] + b["dur"])} · {b["id"]}', '', f'**On screen:** {scr}', '', f'**Source:** {SRC[film][b["id"]]}', '',
                f'**Check:** {chk}', '', '| In | Out | Narration (estimated timing) | Caption |', '|---|---|---|---|']
        for l in [l for l in tl['lines'] if l['beat'] == b['id']]:
            out.append(f'| {tc(l["start"])} | {tc(l["end"])} | {l["text"]} | {"on-screen type (not doubled)" if l.get("onScreen") else "burned in (captioned master)"} |')
        out += ['', '| Reviewer notes |', '|---|', '|  |', '']
open(os.path.join(ROOT, 'docs', 'v2', '02_REVIEW_SHEETS.md'), 'w').write('\n'.join(out))
print('ok')
