# V3 handoff: webinar order, big type, scratch voice, rebuilt crash

**Status:** review masters, not final. Final still needs:
- a recorded narrator, which replaces the scratch voice;
- Mike's sign-off on the PENDING lines;
- the open claims in `01_SOURCE_LEDGER.md` (see "V3 additions").

## What changed from V2, at the reviewer's request

- **Easier to read.** One idea per screen. Key phrases are set at 96–130 px (at 1080), support lines at 52–60 px and qualifications at 40 px; V2 used 72 / 48 / 36. The small side ledger in "Business in a box" is gone. Each deliverable now gets the whole frame with a drawn icon, and an icon strip shows progress.
- **Explained the way the webinars explain it.** Film 1 follows the order the live calls use (Fireflies: Physician Intro 11-13, Provider Webinars 12-07 and 12-09; V7.2 deck):
  1. empty room;
  2. no surgery center needed;
  3. what it is;
  4. no heat, no freezing, physical removal;
  5. no per-use fee;
  6. business in a box, plus the "medical school, not marketing" line;
  7. the training path;
  8. first patients already in your chart;
  9. one illustrative month;
  10. the call.
  
  The wording follows V7.2 and the Master FAQ wherever the live calls overstate (see "Claims left out").
- **Longer, as approved.** Film 1 runs **113.4 s** and Film 2 **60.6 s**. The reviewer said a few minutes is fine, so the 65–75 s target from the V2 brief no longer applies to Film 1.
- **The crash is rebuilt** as a top-down night-highway sequence:
  - the car loses control, skids with tire marks, sparks along the guardrail and leaves the road;
  - a white flash, then a cracked-glass cut to black;
  - the aftermath: the car off the road with its hazard lights blinking.
  
  No people are shown, and it is labeled "Dramatization" throughout. Sound: road, a 2.6 s skid, the rail strike, the impact, tinnitus ring and hazard-relay ticks. "On the Autobahn" is now spoken, attributed as the company's account.
- **Scratch voice installed.** Kokoro TTS (open weights, run locally, approved by the reviewer) with voice `am_michael`. Read rate is 141 wpm (Film 1) and 146 wpm (Film 2) while speaking. Every frame carries a red tag: **"Scratch AI voice · not final"**. Lines are measured from the synthesized audio, and the cut is re-timed to them (`tools/v2_voice.py` writes `measured.ts` per film).
- **Mix:** Film 1 is −16.06 LUFS, Film 2 −16.09 LUFS. Both have a −1.5 dBFS ceiling, so true peak stays at or below −1 dBTP. Voice stems are pre-limiter float, and their peaks exceed 0 dBFS by design.

## Claims left out (said live on calls, not supported for a film)

The webinars include these claims, and V3 does not use any of them:
- "FDA approved";
- guaranteed 2–5 inch reduction;
- "never had a death";
- "20 guaranteed leads";
- "one case pays for your device";
- "no BMI restrictions";
- 24–72 h recovery;
- NPs/PAs "even in Texas";
- stem-cell disease claims;
- "no rupture of adipocytes".

**Several are banned by the Master FAQ / NCP. They should come out of the live script too.**

## Regenerate

1. `python3 tools/v2_voice.py`: scratch voice, measured timings, timeline. Needs `pip install kokoro-onnx` and the two model files in `studio/tts/`, which are gitignored.
2. `python3 audio/v2.py NAM2 --vo tts/out/NAM2/vo.wav` (and the same for ACC2).
3. `tools/render_v2.sh`: writes masters, SRTs and stems to `renders/v3/`.

**To swap in a real narrator:** record one file per line. Replace the per-line WAVs in `tts/out/<FILM>/`, or adapt `v2_voice.py` to read them. Re-run steps 2–3. The cut re-times itself.

## Not done

- **I have not listened to the scratch voice or the mix.** There is no audio playback here, so pronunciation and balance need a human pass ("Fun Sculpting", "G L P one" and the dollar amounts are spelled out for the TTS).
- **Cutdowns:** still waiting for review of these masters.

---

# (History) V2 handoff: Not Another Machine and The Accident

**Status:** review masters. These are not final. Three things block final:
- the voice is not recorded;
- Mike has not signed off the lines marked PENDING;
- the claims and assets listed below are still open.

## What changed from V1, and why

| V1 | V2 |
|---|---|
| Dark, cinematic, gold pillars, three price bars, per-case prices quoted without context | Bright clinical neutrals, charcoal, one orange accent. Medium-weight type at 72 / 48 / 36 px (at 1080). |
| Type-led, no narration | Narration-led and cut to the script (140 wpm estimate). Captions are synced to the scripted lines, two rows at most. |
| Device shown under orange studio light | The same real device photo sits in a daylight treatment room at believable cart scale (1.38 m), with the baked orange rim neutralized. It is labeled "Product photo, rendered room". |
| Pillars and list | "Business in a box": one deliverable at a time, split into **FunSculpting supplies** and **Your team handles**. It ends with where first consults come from: an existing weight-management patient goes to a consult, then to contouring if eligible. |
| Three price bars | One economics card, held for 29 s, with price, case count, costs, the overhead label and the "terms vary" line all visible together. |
| Origin film: long, dark, 6.6 s of type on black | 56 s. The account is attributed ("According to the company's account") and the dramatization is labeled throughout. One design beat compares the manual stroke and the handpiece motion from the same side view, labeled "Schematic, not to scale". The film ends on the real device and the CTA. |

The procedure wording was verified before editing (see `01_SOURCE_LEDGER.md`):
- The device **is** cannula-based. The Master FAQ forbids "non-invasive", and V2 never says it.
- **Operators:** no credential list and no delegation language. "Your team" appears only on front-desk and outreach work.
- **Pricing model:** no session packages, no per-use fee claims, no lead numbers, no break-even promise.

## Runtimes against the brief

| Film | Brief | V2 | Note |
|---|---|---|---|
| Film 1 | 65–75 s | 75.5 s | Line timings are estimates. At 145 wpm the film runs about 73 s. |
| Film 1 opening | Line spoken in 0–6 s | 0.1–10.1 s | The brief's two opening sentences are 23 words, which take about 10 s at 140 wpm. The voice wins. |
| Film 1 beats | 6–14 / 14–38 / 38–61 / 61+ | 10.8 / 17.9 / 35.8 / 64.9 | Each beat starts when its narration does. |
| Film 2 | 55–65 s | 56.3 s | Beats: 0 / 6.6 / 12.6 / 24.6 / 44.6, close to the brief's 0 / 12 / 25 / 45 plan |

## Deliverables

Files are in `studio/renders/v2/` (not in git; the repository is public).

| File | What |
|---|---|
| `NAM2-Master-16x9.mp4`, `-9x16.mp4` | Captioned, 1080p H.264 / AAC 192k |
| `NAM2-Master-16x9-Clean.mp4`, `-9x16-Clean.mp4` | Clean: no burned captions. All on-screen type, disclaimers and dramatization labels stay. |
| `ACC2-…` (same four) | Same for Film 2 |
| `NAM2-Master.srt`, `ACC2-Master.srt` | Every spoken line, including those also set as on-screen type. Committed copies are in `docs/v2/srt/`. |
| `stems/<FILM>/voice.wav, music.wav, effects.wav` | Stems at mix gain, pre-limiter, 32-bit float. **Voice is a silent slot** until it is recorded. |
| `docs/v2/02_REVIEW_SHEETS.md` | Timecoded review sheets per beat: narration, on-screen content, source, what to check, notes column |

**Regenerate:**
1. `node remotion/scripts/v2plates.mjs` (plates)
2. `python3 audio/v2.py` (audio)
3. `tools/render_v2.sh` (masters, SRTs, stems)

## Sound

- **Built:**
  - Music is a sparse piano and pad bed in the V1 sound engine (FluidR3_GM). It is pre-ducked 9 dB under every scripted line.
  - Effects are room tone, card ticks, the road and a soft oscillation under the handpiece line. They are ducked 4 dB.
- **Without voice, the review masters are deliberately quiet** (about −30 LUFS). They play music and effects at the level they will sit under a −18 LUFS voice. I did not raise the bed to −16 LUFS; that would put the music where the narrator belongs.
- **With voice:** `python3 audio/v2.py NAM2 --vo narration.wav` normalizes the voice, mixes and masters.
  - I tested this with a synthetic speech-shaped stand-in, which is not delivered.
  - Result: Film 1 at −16.0 LUFS / −1.5 dBTP; Film 2 at −16.0 LUFS / −1.5 dBTP (confirmed by ffmpeg ebur128).
- **Not done:** listening on headphones and a phone speaker. I cannot audition audio here, and there is no voice to judge the balance against. This needs a human pass once the voice exists.

## Voice: what is missing

There is **no narration** in these masters. The brief allows a clearly labeled scratch voice for review, but none could be made:
- no text-to-speech engine is installed;
- installing one (an unreviewed third-party package) was declined earlier in this session;
- the model host is blocked by the network policy.

To finish:
1. Record the founder or clinician, or license an approved narrator, at a calm 130–145 wpm.
   - One WAV per film, or per line, named by the line numbers in the SRT.
2. Put each measured line length into `measured:` in `src/v2/*/script.ts`. The cut, captions, SRT and audio then re-time to the voice.
3. Run `audio/v2.py --vo`, then `tools/render_v2.sh`.

## Unverified claims (need Mike or the company before final)

1. **Procedure line** (Film 1, 00:00:11): "minimally invasive body contouring, done in-office, under local anesthesia". It paraphrases MFAQ #1/#3/#6, simplifying "tumescent local anesthesia" to "local anesthesia".
2. **Illustrative economics** (Film 1, 00:00:35–01:05):
   - $6,500 and $250 are sourced (MFAQ #57, #58).
   - **$4,400 conflicts** with $5,400 (INV #46) and with a real July 2026 approval of $5,418.35/mo.
   - Is the card approved for this film at all?
3. **Included services:**
   - Front-desk phone/consult training and consent forms are in the V7.2 deck only.
   - "90-day" launch marketing is not stated in V2 until it is confirmed.
   - **Ad spend** for practices is not documented. The card says "Ad budget set on your call".
   - "SOPs" are not claimed (no source).
4. **Existing-patient outreach** is shown as the practice's job (INV #49, MFAQ #78). Is outreach support a supplied service?
5. **Operator wording:** Film 1 uses "Training for your provider". Confirm the wording; MFAQ #13 and #17–19 conflict with START HERE.
6. **Origin story** (all of Film 2) is the company's own account (MIKE, STORY):
   - unverified: injured "hand" vs. "arm"; who the dermatologist was; whether he can be named; the date; whether he is one of the founders;
   - the 2–4 inch stroke is Mike's quoted line;
   - the handpiece-motion schematic is drawn from the description in that account, not from engineering drawings.
7. The FDA 510(k) clearance is not mentioned, because the verbatim Indications for Use text is still missing.

## Missing assets

- **Clinician and front-desk workflow footage.** No approved footage was found, so V2 shows no people performing roles. Dr. Dean is the approved on-camera operator.
- **A handpiece or instrument close-up.** The only real product image is the cart photo from the ExtraRoom ad. The "close view of the instrument" (Film 2, 00:00:12) is the cart.
- **Product photography** of the cart in a real clinical room. The room in V2 is rendered and labeled.
- **Prototype images or engineering drawings** for the design beat. The Mechanism Storyboard PDFs in Drive are schematics and have not been reviewed for approval.
- **Narrator recording.**
- **The current company-approved price sheet** (MFAQ #63).

## Checks done (see `06_QA_REPORT.md` → V2)

The following were checked at review size and at 360 px phone and 960 px widescreen previews:
- opening;
- launch sequence;
- economics card;
- origin transition;
- CTA.

Motion, captions and on-screen type tell the same story. Narration cannot be checked until it exists. Cutdowns were not made; per the brief, they are regenerated after the master review.
