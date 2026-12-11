# 06 — QA report

Three QA passes were run on the **rendered files**, not on previews. The scores below are my honest assessment against the brief's 100-point rubric. **Neither film reaches the 90-point target.** The reasons, and what would close the gap, are listed for each.

## Method
| Pass | What was checked | Tooling |
|---|---|---|
| 1 — Picture | The 16:9 textless master, frame by frame on contact sheets (1 frame / 2 s) plus full-resolution grabs of every flagged moment. | `tools/qa.py` (blackdetect, freezedetect, scene cuts), ffmpeg tile sheets |
| 2 — Composite | Captioned and clean finals for every aspect and cut: type legibility, safe areas, legal lines present, overlaps, 9:16 recomposition. | `tools/qa.py renders/<film>/*.mp4`, `_qa.jpg` sheets |
| 3 — Delivery | Loudness (BS.1770 integrated, LRA, true peak), duration, resolution, file integrity (ffprobe on every file), SRT timing against the EDL. | `tools/qa.py`, `audio/master.py` report |

Automated flags are not taken at face value. Every black or freeze flag was inspected by eye, and the verdict is recorded below.

## Fixes made because of QA
| Pass | Finding | Fix |
|---|---|---|
| 1 | **Film One, System:** the device floated on a pure black void for about 4 s before the pillars arrived. | Added a soft floor pool of light (`System.tsx`). Spliced into the master with `tools/patch_range.py`. |
| 1 | **Film One and Two, Amplitude:** the adipose lobules read as solid bronze balls, a "stock molecule" look. | Rebuilt as translucent membranes (additive fresnel rim, no body) and dimmed the fibers. It now reads as microscopy. |
| 1 | **Pipeline:** one SwiftShader render process deadlocked (0 % CPU for 30 min). | Per-chunk watchdog with kill and retry (`render.py`). |
| 2 | **Film Two, Embankment:** eight seconds that were effectively black. | Stronger headlight shafts, denser rain, and a tail-light glow in frame. Spliced into the master. |
| 3 | A container restart truncated one final (`moov atom not found`). | Every file was re-verified with ffprobe, and the broken final was rebuilt. |
| 3 | **Film Two 30 s:** 6.6 s of type on near-black before the end card. | Re-timed the cut (EDL). Audio, captions and picture were rebuilt from the same EDL. |

## Automated-flag verdicts (inspected by eye)
- **Film One master, black 22.8–25.1 s:** deliberate. "Buying equipment is easy." fades, a breath of black, then the S-curve ignition. Kept. It's the one beat a viewer might find long. The cutdowns shorten it.
- **Film One 30 s cuts, black 6.5–8.1 s:** a false positive. "Building a service line isn't." over the drawn S-curve on black; the detector sees mostly-black pixels.
- **Freezes at about 60 s and 71 s:** the economics hold (the columns finish counting and rest so the prices can be read) and the end card. Both intentional.
- **Film Two, black 35 s, 58 s, 68–72 s, 86–90 s (master) and 20.4–27 s (30 s cut):** typographic beats on near-black: the "Signal" transition, "Necessity is the mother of invention." and "That's why FunSculpting exists." They are deliberate, but in the 30 s cut that is **6.6 s of type on near-black** before the end card. I count this against the cut's pacing (see below) rather than calling it a false positive.
- **Film Two freezes:** held schematic frames in *Iterations*, the device plate, the end card. Intentional.

## Delivery measurements
Every final was probed (resolution, duration, integrity) and measured. All 32 finals (24 for Film One, 8 for Film Two) pass the delivery targets.

| Deliverable set | Files | Resolution | Loudness | True peak | LRA |
|---|---|---|---|---|---|
| Film One master (76.0 s) | 16:9 and 9:16, captioned and clean | 1920×1080 / 1080×1920 | −14.1 LUFS | −1.2 dBTP | 10.0 LU |
| Film One 30 s, hooks A–D | 16:9 and 9:16, captioned and clean (16 files) | same | −14.0 to −14.2 LUFS | −1.1 to −1.2 dBTP | 4.8–7.2 LU |
| Film One 15 s | 16:9 and 9:16, captioned and clean | same | −14.1 LUFS | −1.2 dBTP | 4.6 LU |
| Film Two master (96.8 s) | 16:9 and 9:16, captioned and clean | same | −14.1 LUFS | −1.2 dBTP | 11.4 LU |
| Film Two 30 s | 16:9 and 9:16, captioned and clean | same | −14.1 LUFS | −1.2 dBTP | 7.4 LU |

Targets were −14 LUFS integrated (±0.5) and a −1.0 dBTP ceiling. The wide LRA on the masters is deliberate: quiet narration beds against the reveal. The cuts are tighter for feeds. SRT captions for every edit are in `renders/<film>/*.srt`, timed from the same EDL as the picture.

Review copies (H.264 CRF 23, ≤ 12 MB each) are on a private screening-room page; see the PR.

## Scores

| Category | Max | Film One: *Not Another Machine* | Film Two: *The Accident* |
|---|---|---|---|
| Visual quality | 20 | **15**: a consistent, premium dark palette; the real device is used throughout. Lost: the 3D is rendered at 0.67 scale and upscaled; the device is a flat photographic matte that can't turn; the 9:16 System shot makes the device small; a bright desk reflection in the 9:16 late-night shot. | **13**: the schematic and microscopy sequences are strong. Lost: the road POV is graphic rather than photographic, and long stretches sit on near-black. The 9:16 version is a letterboxed window, so much of the vertical frame is black by design. |
| Story | 20 | **16**: problem → reframe → product → system → economics → payoff lands in 76 s, with every line from the brief. Lost: no voice, so all the persuasion rests on on-screen type. | **16**: faithful to the company's account, with no invented events, clearly marked as dramatization and closing on the device. Lost: narration as text is a lot of reading for social, and the physician stays anonymous. |
| Hook (first 3 s) | 15 | **11**: no logo; a covered machine in an empty room, with "A machine doesn't build a business." by 1.5 s. Lost: the first second is a slow light-up, and hook B/C/D vary the idea rather than the image. | **10**: rain, a night road and "The Autobahn." No logo. Lost: the crash comes at 7.5 s, so the first 3 s are mood, not event. |
| Animation | 15 | **11**: motivated camera moves, a clean type system, a satisfying pillar build. Lost: several held frames (economics, end card) and no character animation by design. | **10**: the erratic-to-sine signal and the schematic iterations work well. Lost: the Embankment and Necessity scenes are near-static. |
| Audio | 10 | **6**: on spec (−14 LUFS, −1.2 dBTP), with an original score and sound design synchronised to cuts. Lost: the GM SoundFont reads as "synth orchestra", there's no voice, and **nobody has listened to it yet**. | **6**: same reasons. |
| Brand | 10 | **8**: real logo, palette and type, the end card with CTA, legal lines present everywhere. Lost: no product sound or sonic logo. | **8**: same. |
| Marketing | 10 | **8**: clear CTA, four alternative hooks, 30 s and 15 s cuts, thumbnails, SRTs. Lost: no VO or social-native subtitles styled per platform; the price hook needs legal sign-off. | **7**: an origin story builds trust but is a softer sell. Only one cutdown. The 30 s ends with 6.6 s of type on near-black. |
| **Total** | **100** | **75** | **70** |

### Why this is below 90, plainly
The rubric rewards finish that this environment couldn't supply without spending money or receiving assets: a real voice, licensed or composed music heard by human ears, a rotatable device (turntable shoot or CAD), and full-resolution GPU rendering. These are listed as the upgrade path in `07_LIMITATIONS_AND_APPROVALS.md`. Each one maps to specific lost points above. Voice and music alone account for roughly 6–8 points per film.

## Unresolved issues (known, not fixed)
1. **Nobody has listened to the audio.** Verified by measurement only. This is the single most important remaining check.
2. **Film Two 30 s pacing (fixed after scoring):** the cut ended with 6.6 s of type on near-black. It's re-timed: Necessity 3.6 → 2.0 s (entering as its letterbox opens and warms), Exists 3.0 → 2.8 s, and the time moved to the Motion and Embankment shots. Type on near-black is now 4.8 s. The Marketing score for Film Two is left at 7: the fix helps, but the cut is still type-led.
3. **Film One, 9:16 late-night shot:** a bright specular reflection of the screen on the desk, bottom of frame. Fix by lowering desk gloss in vertical framing.
4. **Film One, 9:16 System shot:** the device is small in the vertical crane. Readable, but not a hero frame.
5. **Film One master, 22.8–25.1 s:** a 2.3 s breath of black between "Buying equipment is easy." and the ignition. Intentional, but it's the slowest moment in the film.
6. **Narration over the microscopy field (Film Two, Motion)** is legible but busy. A soft scrim behind the line would help.
7. **Clinical lines F10 and F12, illustrative pricing, and the physician's identity** still need sign-off (see `07`).
8. **4K not rendered.** The pipeline supports it.

---

# V2 QA (10 Dec)

## Method
1. **Contact sheets** of both films in both aspects. I inspected them by eye and fixed what failed:
   - the economics card overflowed into the caption in both aspects;
   - the 16:9 question headline touched the device;
   - the logo landed on top of the dimmed design panels;
   - the schematics were too small inside their panels;
   - the 9:16 road shot showed a second, baked-in dramatization mark;
   - the clinical-room ceiling fixture rendered black;
   - the device plane was missing entirely. `cast` is a reserved word in GLSL ES, so the shader failed to compile.
2. **Review-size checks:** frames at the opening, launch sequence, economics card, origin transition and CTA, scaled to a **360 px** phone width (9:16) and a **960 px** widescreen width (16:9).
   - At 960 px everything reads.
   - At 360 px the 30 px labels and 26 px formula lines dropped to about 9–10 px and failed. In 9:16 they are now 34–36 px and 30 px, and the vertical masters were re-rendered.
3. **On every master:** ffprobe, ebur128 (integrated loudness and true peak), blackdetect and freezedetect.

## Delivery measurements
| File | Format | Duration | Loudness | Black | Freeze ≥ 4 s |
|---|---|---|---|---|---|
| NAM2-Master-16x9 / -Clean | 1920×1080 H.264 30p, AAC 48k stereo | 75.52 s | −29.9 LUFS, −3.8 dBTP (no voice) | none | 56.4–60.8 (economics card hold), 68.5–73.3 (end card) |
| NAM2-Master-9x16 / -Clean | 1080×1920 | 75.52 s | same | none | economics card hold |
| ACC2-Master-16x9 / -Clean | 1920×1080 | 56.28 s | −29.8 LUFS, −9.6 dBTP (no voice) | none | 45.7–51.1 and 51.8–end (end card) |
| ACC2-Master-9x16 / -Clean | 1080×1920 | 56.28 s | same | none | none |

- **Freezes:** every one is an intentional hold for reading (the economics card and the end cards). None is a render fault.
- **Voice mix chain:** tested with a synthetic speech-shaped stand-in (not delivered). Both films measured **−16.0 LUFS, −1.5 dBTP**.
- **Masters without voice:** they sit at the reference balance (music about −31 LUFS, effects about −33 LUFS, under a −18 LUFS voice). That is quiet by design.

## Story checks (motion, captions and on-screen type say the same thing)
- **Business in a box:** each card appears when its item is spoken, using a character-proportional estimate inside the line.
- **Economics card:** each value appears as it is spoken, and the overhead label highlights as it is read.
- **Origin transition:** road → reenactment → device → schematic.
- **Lines already set as on-screen type** (opening headline, question, CTAs) are not doubled as captions. They are in the SRT.
- **Narration itself is unchecked:** it does not exist yet.

## V2 unresolved
- **No narration.** No scratch voice either: the install was declined, and the model host is blocked.
- **Mix not heard** on headphones or a phone speaker.
- **Line timings are estimates** at 140 wpm. They must be replaced with measured times from the recording.
- **The 9:16 economics card is dense** at 360 px. It reads, but the formula lines are secondary and small.
- **Claims and assets pending Mike:** see `docs/v2/03_HANDOFF.md`.
- **No V2 scores.** I did not score V2 against the V1 rubric. Without a voice, the audio and story categories cannot be judged fairly, and a number would flatter or punish the cut for something that is not in it yet.
