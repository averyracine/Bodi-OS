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

## Automated-flag verdicts (inspected by eye)
- **Film One master, black 22.8–25.1 s:** deliberate. "Buying equipment is easy." fades, a breath of black, then the S-curve ignition. Kept. It's the one beat a viewer might find long. The cutdowns shorten it.
- **Film One 30 s cuts, black 6.5–8.1 s:** a false positive. "Building a service line isn't." over the drawn S-curve on black; the detector sees mostly-black pixels.
- **Freezes at about 60 s and 71 s:** the economics hold (the columns finish counting and rest so the prices can be read) and the end card. Both intentional.

## Delivery measurements
FILM_TABLES

## Scores

SCORES

## Unresolved issues (known, not fixed)
UNRESOLVED
