# 01 — Audit of existing FunSculpting video and production environment

_Date: 2026-12-09. Originals are preserved untouched (read-only, SHA-256 in `originals/video/SHA256SUMS`)._

## What exists

| Asset | Where | Spec | Pulled? |
|---|---|---|---|
| `FunSculpting_DrBusy_Ep2_TheEmptyRoom_FINAL.mp4` | Drive, Dec 5 | 1080×1920, 38.5 s, −14.0 LUFS, LRA 2.4 LU | ✅ |
| `FunSculpting_ExtraRoom_Ad_9x16.mp4` | Drive, Dec 5 | 1080×1920, 18 s, −13.2 LUFS, LRA 1.1 LU | ✅ |
| `FunSculpting_ExtraRoom_Ad_9x16_House.mp4` | Drive, Dec 5 | 1080×1920, 18 s, **−8.7 LUFS** | ✅ |
| `07_funsculpting_mechanical_retraction_FINAL.mp4` | Drive, Aug | 1920×1080, 5.5 s, silent 3D tissue loop | ✅ |
| `FunSculpting Story – FINAL / Mike & James / CAPTIONED` | Drive, Jun | 38–44 MB | ❌ over the connector's 10 MB limit. **Transcript read** (origin story source). |
| IdleRoom V3.4, Provider Short, Tissue Integrity, BTS, info2 | Drive | 13–155 MB | ❌ over the 10 MB limit |
| Logos (FunSculpting, SmartHarvest) | Drive | PNG/JPG | ✅ |
| Product photography | — | **None in Drive.** The only clean device image is the cutout inside the ExtraRoom ad (t = 9.9 s). | extracted |

The October iPhone shoot (Dr. Dean, Mike, Avery talking heads) referenced on branch `claude/elegant-tesla-dpd7r1` is not in Drive or this repo.

## Why the current videos don't read as premium

### Dr. Busy, Ep. 2 — "The Empty Room"
1. **Flat-vector cartoon doctor.** This is the "cheap vector illustration" look. For a $249.5k B2B decision, a cartoon lowers perceived value and makes the offer read like a consumer app.
2. **Captions on every beat** with keyword highlighting. That's TikTok grammar. It talks over the image instead of letting the image carry the story.
3. **Icon grids** (Equipment / Training / Implementation / 90 days of leads…) appear as floating badges, the "floating cards" problem.
4. **One static camera** across 38 s and every scene uses the same composition (character bottom-centre, room behind).
5. **Audio:** a constant bed plus VO with no silence, no dynamics (LRA 2.4 LU) and no sound design tied to picture.
6. Machines drawn as generic vector boxes, which comes close to inventing equipment.

### ExtraRoom ad (and the "House" version)
1. **It's a slideshow.** A still room with a Ken-Burns push, then text cards on navy, then a number, then a logo. Only 3 detectable cuts in 18 s, and every card enters the same way.
2. **The type system is borrowed from a template** (Lora-style serif caps plus Poppins bullets). Neither matches the logo's rounded geometric sans.
3. **A random orange glow** baked around the device and the floor, with no light source motivating it.
4. **"$12,000 AVERAGE CASE" plus "One procedure a month covers the lease"** is a specific financial-outcome claim. The claims register bans revenue promises, and "average case" is undocumented. Pricing has to be framed as *illustrative*.
5. **Audio:** a stock-sounding loop with a steady beat. LRA 1.1 LU, so there's no arc. The House version at −8.7 LUFS will be turned down 5 dB by Meta/YouTube and sounds crushed when it is.
6. No story. Problem → product → price → CTA in 18 s, with no tension and no discovery.

### Mechanical-retraction loop
Good material, but it's a 5 s loop with no camera, no light and no context, and it has no sound.

### Shared root causes
- **Composition before story.** Every piece starts from a layout, not from a narrative beat.
- **Text does the work the picture should do.**
- **No light design.** Nothing is lit, only placed on gradients.
- **No audio direction.** Music is wallpaper. There are no silences, impacts or motivated sounds.
- **No source of truth** for the device, the claims or the brand, so each ad reinvents them.

## Production environment (this session)

| Capability | Status | Decision |
|---|---|---|
| Node 22, npm registry | ✅ | **Remotion 4.0.549** + React 19 |
| WebGL in headless Chromium | ✅ software (SwiftShader/ANGLE), ~0.5 s/frame for a lit 3D scene at 1080p | **React Three Fiber 9 + three r171** for environments |
| GSAP | not needed | Remotion's frame-accurate `interpolate`/`spring` plus custom bezier easings cover it. GSAP's timeline is wall-clock based and adds a second timing system. |
| FFmpeg 6.1 (libass, zscale) | ✅ | Encoding, loudness, frame QA |
| SoX, FluidSynth + FluidR3 GM | ✅ (apt) | Score rendering and SFX processing |
| Python 3 + numpy/scipy | ✅ | Original score and sound-design synthesis, matte extraction |
| Blender | ❌ not installed | Not needed. Device must come from real reference, not a re-model. |
| Playwright / Chromium | ✅ preinstalled | Frame QA |
| Google Drive connector | ✅ read, **10 MB download cap** | Larger originals must be uploaded by a person, or shared smaller |
| **ElevenLabs** | ❌ no key; host blocked by network policy | Masters are built **without synthetic VO** (see bible). VO slot provided. |
| **Veo / Gemini** | host reachable, ❌ no `GEMINI_API_KEY` | Paid. Needs approval + key. |
| **Runway, Kling, fal.ai, Replicate, Hugging Face** | ❌ no keys; fal/Replicate/HF blocked | Paid. Needs approval + network allowlist. |
| TwelveLabs | ❌ no key | Only useful once a real footage library exists. |
| Remotion agent skills / "Remotion Superpowers" | not installed | Third-party, unreviewed. Not installed without approval; nothing here depends on them. |
