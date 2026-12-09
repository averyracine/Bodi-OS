# 04 — Scripts, storyboards & cue sheets

Times are master seconds. On-screen text is the script: there is **no synthetic narration** in any master (see the Creative Bible, narration policy). A VO slot is documented in `05_PIPELINE.md` for founder audio or an approved ElevenLabs read.

Per-edit cue sheets, generated from the same scene modules that drive the picture, are in `audio/out/<edit>/cue_sheet.json`. Run `python3 audio/engine.py <film>` to regenerate. Subtitles (SRT) for every edit are in `renders/<film>/*.srt` (`tools/captions.py`).

---

## Video One — *Not Another Machine* (76 s master · 30 s × 4 hooks · 15 s)

Arc (8 steps): **tension → empty room → financial pressure → doubt → turn → reveal → system → resolution.**

| # | Time | Picture | Text | Sound |
|---|---|---|---|---|
| 1 Light on | 0–4 | Treatment room in the dark. A fluorescent ballast strikes and the tube stutters on over a draped machine. Low, long lens, push-in. *(Hook: an image and a sound, no logo.)* | A machine / doesn't build a business. | Silence → ballast clunk + flicker ticks, mains hum, room tone |
| 2 Schedule | 4–9 | A CSS-3D calendar wall. Booked slots release one by one and go dark, shallow focus. | Empty rooms / still cost money. | Relay clicks per slot; D-minor pad enters |
| 3 Overhead | 9–14 | Cost line climbs; revenue line flattens. Labels in mono. | Costs keep climbing. **Revenue doesn't.** (hard cut) | Piano D pulse at 80 bpm; pad thickens |
| 4 Late night | 14–20 | 11:48 PM. Desk lamp, laptop P&L, glasses, mug (3D). | Another device? / vendor? / learning curve? | Pulse quickens (0.75 → 0.5 → 0.375 s); fan hiss; everything cuts at 19.9 |
| 5 Covered | 20–24 | Back in the room. The light goes out (ballast off). | Buying equipment is easy. / **Building a service line isn't.** | Room tone, off-clunk, 1.2 s of near-silence |
| 6 Ignition | 24–27 | An ember filament draws an S in the dark: the turn. | — | Reverse riser into a sub impact + wide D-major chord at 25.0; shimmer |
| 7 Reveal | 27–35 | The real device (matted from company footage), lit by a sweeping blade of light, haze, reflection. | FunSculpting / One platform. Multiple clinical applications. / *FDA 510(k) cleared · Minimally invasive* | Strings + warm pad; piano motif; servo glide under the light sweep |
| 8 Amplitude | 35–41 | Engineering visualization: the cannula oscillates through translucent adipose lobules (fresnel "microscopy" shader), whip at the tip. | Engineered around / one motion. | Mechanical reciprocation at 1.25 Hz; label ticks |
| 9 System | 41–56 | "But the machine was never the point." Then six pillars of light rise around the device on a glossy floor; the camera cranes up; a ring closes. A numbered index types in with each pillar. | 01 Technology … 06 Launch support / A complete service line. | Pad + air; low string D; a pillar hit every 1.4 s (whoosh → tom + sub); strings build Bm–G–D–A; ring-close shimmer at 54.6 |
| 10 Economics | 56–64 | Columns of light count up to illustrative prices. | One room. / Several high-ticket, cash-pay services. / $6,500 · $12,000 · $10,000 / *Illustrative procedure pricing · Not a guarantee of revenue or outcome* | Impact; full rhythmic bed; counter ticks |
| 11 Revisited | 64–70 | The same room, now warm: daylight shafts, haze, the device uncovered. | We didn't just build a machine. / We built the business around it. | Breakdown to piano + pad; resolution chord at 67.4 |
| 12 End card | 70–76 | Logo, CTA, URL, disclaimer. | Book a Practice Growth Call · funsculpting.com | Soft low hit at 70.3; chord tail; room tone |

**Cuts.** The 30 s cut is *hook + covered + ignition + reveal + system (fast) + economics + revisited + end*. Four hooks are interchangeable at 0–3.7 s:
- **A** light on + "A machine doesn't build a business."
- **B** schedule + "Empty rooms still cost money."
- **C** room + "Every practice has a room like this."
- **D** "$12,000", labelled illustrative + "From a room you already have."

The 15 s cut is *light on → ignition → reveal → system flash → closing line → end*. In the cuts the hook carries the low D bed and piano pulse, so the opening holds its level on a phone speaker; the master keeps its silence.

---

## Video Two — *The Accident* (96.8 s master · 30 s)

Grammar: the **past is framed** (2.39 in 16:9; a square window in 9:16, with narration set in the black beneath) and marked DRAMATIZATION. Narration is set in Instrument Serif and never voiced synthetically. **No people are depicted** and nothing imitates archival footage. The frame opens to full at "Necessity" and stays open for the present. Every line traces to F1–F12 in `03_FACTS_AND_CLAIMS.md`.

| # | Time | Picture | Text (fact) | Sound |
|---|---|---|---|---|
| A01 Road | 0–9 | Rain-streaked windscreen POV at speed: lane dashes, delineator posts, wet-road reflections, wipers. A swerve builds, white flash, black. | The Autobahn. (F1) · A crash. (F1) | Rain, tyre/road rumble, wipers; skid at 5.3; crash impact at 7.55; then silence and tinnitus |
| A02 Embankment | 9–17 | Black. One damaged headlight beam flickering through dust. | The car went off the road, beneath an embankment. (F2) / His arm was badly injured. He could barely move his hand. (F3) | Tinnitus decays; heartbeat; low cello D |
| A03 Tray | 17–25 | Macro 3D: a stainless cannula with a knurled grip, forceps and gauze on a dark drape, a raking lamp, razor-thin focus. | He was a dermatologist. (F4) / His practice depended on that hand. (F5) | Sparse minor piano; room |
| A04 Before | 25–35 | Operating-lamp LEDs seen from below, drifting out of focus; an IV line drips. | Procedures like this meant a surgery center. / IV or general sedation. / A technique that left physicians exhausted. (F6) | Monitor beeps, IV drips, tense pad |
| A05 Question | 35–43 | Blueprint sheet; a dimension line draws itself with a "?" | He went to engineers with a question: / *Could a machine do what his hand used to do?* (F7, a question, not a quote) | Pen on paper; unresolved piano figure |
| A06 Iterations | 43–54 | REV A (rotary crank), B (piston), C (gears) draw in, each over an irregular oscilloscope trace, each ruled out. | They came back several times. / Mechanized ideas. Powered designs. / *None of them did the job.* (F8) | Servo + erratic mechanical knocks per revision; pulse tightens |
| A07 Signal | 54–59 | The irregular trace resolves into one clean oscillation. It is the first orange in the film. | Amplitude. (F9) | Buzz settles into a steady D; shimmer; strings enter in D major |
| A08 Motion | 59–68 | Film One's engineering visualization, in the frame. | A back-and-forth motion that creates a whipping effect at the tip of the cannula. (F9) / *Through a tiny incision, the tissue flowed out gently.* (F10 ⚠️) | Reciprocation; Film One's piano motif returns |
| A09 Necessity | 68–76 | Black warms from below; the letterbox opens to full frame. | Necessity is the mother of invention. (F11) | Riser → soft impact + wide D-major chord as the frame opens |
| A10 Device | 76–86 | The device today, in light. | What once required IV or general sedation can now be performed under local anesthesia. (F12 ⚠️) / *FDA 510(k) cleared · Minimally invasive* | Servo; warm bed |
| A11 Exists | 86–89.8 | — | That's why FunSculpting exists. | Sustain; single high D |
| A12 End | 89.8–96.8 | Logo, CTA, URL. | *Dramatization based on the company's account of the FunSculpting origin story · Not archival footage · FunSculpting is FDA 510(k) cleared · Individual results and suitability vary* | Soft low hit; tail |

**30 s cut:** road (full) → injury lines → "Amplitude." → whip line → "Necessity…" with the frame opening → "That's why FunSculpting exists." → end card.

⚠️ F10 and F12 need Mike's sign-off before public use (see `07_LIMITATIONS_AND_APPROVALS.md`).
