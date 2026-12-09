# 02 — FunSculpting Creative Bible

The house style for every FunSculpting film. Components in `remotion/src/lib` implement it, so new work inherits it by default.

## The idea in one line
**Light finds what's been waiting.** Every film moves from cold, unused, *unlit* space to warm, purposeful, *lit* space. Light stands for ownership and opportunity, so it's never decoration: a light turns on, sweeps, or warms because the story moved.

## What we take from the references (principles, not imitation)
| Reference | Principle we adopt | How it shows up |
|---|---|---|
| Apple launch films | One idea per shot. Product lit as sculpture. Huge negative space. | Device reveals in a black studio with one moving light blade; type at most 2 lines |
| Nike | Tension before release. Silence as a beat. | Lights-off blackouts with real silence before the reveal |
| Netflix documentary | Restraint, serif intertitles, slow drift, evidence over assertion | *The Accident*: serif narration cards, 2.39 letterbox for the past |
| Porsche | Engineering as emotion. Macro detail, mechanical sound. | Amplitude macro sequence, synced mechanical oscillation |
| Tesla engineering | Visualise the invisible system | Pillars-of-light ecosystem, revenue columns |
| Premium med-tech | Clinical calm, precise labels, no gore | Mono technical labels, tissue shown abstractly, never body imagery |

## Palette (from the real logo, not invented)
| Token | Hex | Use |
|---|---|---|
| `ink` | `#06080C` | Base black (slightly blue, cinematic) |
| `night` | `#0B1220` | Matches the navy surround of the real device plate |
| `steel` | `#7D8A9C` | Cold light, the "before" state |
| `bone` | `#EEE9E2` | Type (never pure white) |
| `ash` | `#9A958F` | The logo's "sculpting" grey; secondary type |
| `ember` | `#F26A21` | Logo orange: light sources, the S-filament |
| `gold` | `#F7B32B` | Logo yellow: highlights, the payoff moment only |

Rule: **orange is earned.** No orange appears before the reveal in *Not Another Machine*, or before the amplitude discovery in *The Accident*.

## Typography
- **Inter Display** (Thin/ExtraLight/Light for headlines, Medium for small caps). Its geometric rounding matches the logo.
- **Instrument Serif** (Regular/Italic): the documentary voice. *The Accident* only.
- **JetBrains Mono**: technical labels, timestamps, disclaimers.
- Headlines in sentence case, never all caps. Small labels are mono caps tracked +18%.
- At most two lines on screen at once. If it needs a third, the shot is wrong.

## Motion grammar
- Easing: `expoOut` (0.16,1,0.3,1) for reveals; `glide` (0.65,0,0.35,1) for camera. No linear moves, no bounce.
- Camera moves are motivated: a push means attention, a pull-back means context, a crane means scale. A locked-off camera means "pay attention".
- Text reveals vary by meaning: **mask-rise** (statement), **tracking-in** (name/brand), **hard cut on a sound** (conflict), **serif dissolve** (memory/narration).
- Cuts outrank transitions. The only transitions are motivated ones: match cuts on shape, light-on/off cuts and blackouts.

## Image treatment
Grain at 4–6% (always moving), soft vignette, gentle halation on light sources, true black allowed. Depth comes from foreground haze, background defocus and contact shadows.

## The device rule
The FunSculpting system is shown **only** from the real product image (`remotion/public/img/device_plate.png`, matted from the ExtraRoom ad frame t = 9.9 s). No re-modelling, no repainting, no added parts. Light can move across it; its pixels don't change shape. Generic "other equipment" appears only under a dust sheet, so no device is invented.

## Audio grammar
- Every scene has its own audio direction (see each film's cue sheet).
- Silence is a cue. Each film has at least one ≥1 s near-silence before its turn.
- Impacts only on story beats (reveal, turn, resolution). Whooshes: none by default.
- Original score only (`audio/`), synthesised and rendered here. No stock loops.
- Mastering: −14 LUFS integrated, −1 dBTP, LRA ≥ 6 LU, so the film can breathe.

## Narration policy
No synthetic voice in the masters. Text-led storytelling with sound design, the Apple/Nike register, replaces narration. A VO slot is wired into both films for (a) real founder/physician audio or (b) ElevenLabs once a key is approved. Robotic narration is worse than none.

## Honesty rules (non-negotiable)
- Dramatised scenes carry a **DRAMATIZATION** mark. Nothing is styled as authentic archival footage.
- No people are generated. Presence is implied through objects and light.
- Pricing is always labelled **illustrative**. No revenue, ROI, volume or outcome claims.
- Claims come from `03_FACTS_AND_CLAIMS.md` only.
