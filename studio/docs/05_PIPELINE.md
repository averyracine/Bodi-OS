# 05 — The studio: how to make the next film

A code-driven production system. Picture is Remotion + React Three Fiber; score and sound design are synthesized in Python; one edit list (EDL) drives picture, audio, captions and cutdowns, so all of them stay in sync by construction.

```
studio/
  originals/         read-only source media + SHA256SUMS (never modified)
  docs/              audit, creative bible, facts register, scripts, this file, QA, approvals
  timeline/          per-film JSON (timing, hits, pricing), exported EDLs, composition list
  tools/             extract_device_plate.py, make_grain.py, render.py, captions.py
  audio/             dsp.py, sfx.py (sound library), score.py (FluidSynth), master.py (BS.1770 + limiter), engine.py
  remotion/
    src/lib/         tokens, ease, fonts, Type (MaskRise/TrackIn/HardCut/SerifLine/MonoLabel + layers), Finish,
                     Device (DevicePlate/Haze/LightShaft), Edit (EDL renderer)
    src/lib/three/   Stage (canvas + IBL + post + settle), Look, TreatmentRoom, Desk, Amplitude, System, Tray
    src/films/<id>/  Scenes.tsx (scene components), edl.ts (master + cuts), edits.ts (registry)
    scripts/         stills.mjs (contact sheets), bench.mjs, comps.mjs, export-edl.mjs
  renders/           deliverables (gitignored)
```

## Make a new film
1. **Facts first.** Add every claim to `docs/03_FACTS_AND_CLAIMS.md` with its source. Nothing ships that isn't in the register.
2. **Scenes.** Create `src/films/<id>/Scenes.tsx`. Each scene is a component in scene-local time (`useT()`). Use the type components for words (they handle the text/clean layers automatically). Pass `legal` on disclaimers so they stay burned into the clean versions. Use `Stage` for any 3D.
3. **Edit.** In `edl.ts`, the master and cuts are lists of `{scene, in?, dur, props?}`. Register the scenes in `edits.ts` and the compositions in `src/Root.tsx`. Each edit gets `<id>`, `<id>-Textless` and `<id>-TextLayer` automatically.
4. **Review.** Run `REMOTION_GL_SCALE=0.5 node scripts/stills.mjs <Comp> <outdir> 1,5,9,… 0.4` from `remotion/` and read the contact sheet. Do it for both aspects.
5. **Sound.** Add `<id>_modules()` to `audio/engine.py`: per scene, a list of notes, beds (`B`), sfx hits (`S`) and ambiences (`A`), in scene-local seconds. Run `node scripts/export-edl.mjs`, then `python3 audio/engine.py <id>`. You get mastered mixes in `remotion/public/audio/`, stems plus a cue sheet in `audio/out/`, and a loudness report.
6. **Render.** Refresh the composition list from `remotion/` with `node scripts/comps.mjs | grep ^JSON | cut -c5- > ../timeline/compositions.json`, then run `python3 tools/render.py film <id>` and `python3 tools/captions.py`.

## Render architecture (and why)
In this cloud container WebGL runs on SwiftShader inside **one single-threaded GPU process per browser**. Remotion's `--concurrency` therefore doesn't scale (measured: four tabs time out). Profiling showed post (N8AO + DOF + bloom) roughly doubles frame cost, and that cost scales with resolution. So `tools/render.py`:
- splits each picture into frame ranges rendered by **separate processes** (one browser and GPU process each), about 1.6 s/frame on 4 cores;
- renders the 3D at `GL_SCALE` = 0.67 of output resolution. Type and graphics are DOM and always render at full resolution, and DOF, bloom and grain hide the upscale;
- renders the **picture once per aspect, textless**, and **type as a DOM-only alpha layer** (ProRes 4444), then composites the captioned version in ffmpeg. This was verified at 44 dB PSNR against a direct full render;
- **assembles cutdowns from master frames** wherever a shot matches the master frame-for-frame, and renders only unique shots (alternate hooks, fast system build).

On a machine with a GPU: set `GL_SCALE=1` (or 2 for 4K, below), `WORKERS` to taste, and use `--gl=angle`.

## 4K
The device plate is matted from a 1080 × 1920 source frame (device ≈ 1165 px tall), so true 4K detail on the device isn't available. Everything else (3D, type, graphics) is resolution-independent. To produce a 4K master: render the textless picture with `--scale=2` at `GL_SCALE=1`. That costs about 4× the render time, which this container can't absorb in one session, so 1080p masters are delivered (see limitations).

## Narration slot
Masters carry no voice. To add one: place `public/audio/vo_<edit>.wav` and add a `vo` bus in `engine.mix_and_master` (sidechain-duck the music stem 4–6 dB under speech). Sources, in order of preference: a founder or physician recording (best: authentic), or an ElevenLabs read after approval of cost and voice (the API host is currently blocked by this environment's network policy).

## Reusable assets
- **Device plate**: `public/img/device_plate.png` (real pixels, alpha matte). `tools/extract_device_plate.py` rebuilds it from a new frame.
- **Sound library** (`audio/sfx.py`): room tone, mains hum, ballast on/off, relay, impact, riser, shimmer, servo, mechanical oscillation, pillar, counter, fan, road, rain, wipers, skid, tinnitus, heartbeat, pen, IV drip, monitor beep, erratic mechanism, resolving tone. All synthesized, so no licensing.
- **Score**: FluidSynth with FluidR3_GM (MIT-licensed SoundFont). The motifs are original.
- **Grain** tiles, fonts (Inter Display, Instrument Serif, JetBrains Mono; all OFL).
