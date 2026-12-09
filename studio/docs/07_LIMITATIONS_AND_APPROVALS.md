# 07 — Limitations, open questions & approvals needed

Stated plainly, so nobody discovers them later.

## Needs a decision or sign-off before public use
| # | Item | Why | Who |
|---|---|---|---|
| 1 | **F10**: "Through a tiny incision, the tissue flowed out gently." (Film Two) | It's in the company's own account, but it's a mechanism observation that reads as a clinical claim. | Mike / regulatory |
| 2 | **F12**: "What once required IV or general sedation can now be performed under local anesthesia." (Film Two) | A clinical statement. Confirm it matches the cleared indications and the training protocol. | Mike / regulatory |
| 3 | **Physician's identity, year, permission** | The origin story is told anonymously because the source gives no name, year or place beyond "the Autobahn". With a name and permission, one name card can be added (A03). | Avery / Mike |
| 4 | **Illustrative pricing** ($6,500 / $12,000 / $10,000) and the "select regenerative offerings" column (Film One; hook D) | Supplied by the brief and always labelled illustrative with "Not a guarantee of revenue or outcome." Legal may still prefer to drop the regenerative column or the price hook entirely: it's one prop each (`timeline/not-another-machine.json`, `edl.ts` hook D). | Legal |
| 5 | **"Several high-ticket, cash-pay services"** (Film One) | A positioning line, not a number. Confirm marketing is comfortable with it. | Avery |
| 6 | **Narration** | Masters are textual by design. A voice needs either founder/physician audio (preferred) or an ElevenLabs voice: that's a paid service, and its API host is blocked by this environment's network policy. No cost incurred. | Avery |

## Technical limitations of this delivery
- **Resolution.** Masters are 1920 × 1080 and 1080 × 1920. The 3D layer is rendered at 0.67 internal scale and upscaled; type and graphics are native. Reason: software WebGL in this container costs about 6–9 s per full-resolution frame with post, even after parallelizing. **4K** is supported by the pipeline (`--scale=2`, `GL_SCALE=1`) but wasn't rendered. Also, the device plate's source is a 1080 × 1920 frame, so 4K wouldn't add real detail to the device.
- **The device is a matte, not a model.** It's lit with added light only (sweeps, rim, reflection), which keeps it truthful to the real product but means it can't rotate. A real turntable shoot or a CAD file would unlock orbiting shots.
- **No people on screen.** This is deliberate: no AI humans, no fabricated practice owners, no recreated physician. The practice owner in Film One is implied through spaces and objects.
- **Audio was verified by measurement, not by ear.** I can't listen. Loudness (BS.1770 integrated, LRA, true peak), spectrograms and per-second loudness curves were checked, and the score and SFX are authored to the cue list. **A human listening pass on good headphones is the most important remaining QA step.** The FluidR3 GM SoundFont is serviceable, not a live orchestra; a composer pass, or a licensed library swap on the same cue sheet, is the clear upgrade path.
- **Road scene (Film Two, A01)** is a stylized graphic POV, not photoreal. That's intentional (no fake archival look), but it's the least "photographic" shot in either film.
- **Clean (textless) versions keep the legal lines** (disclaimers, FDA clearance line, illustrative-pricing labels) burned in. This is a compliance choice. Re-captioning editors must not remove them.
- **Cutdowns** reuse master frames wherever shots match, so they're identical to the master. Unique shots (hooks C/D, the fast system build) are rendered fresh.
- **Tools not used** (from the brief's list): Runway, Kling, Veo, Replicate, fal.ai, TwelveLabs and ElevenLabs. None had keys, several hosts are blocked, and all are paid, so they would need approval. Blender: not installed. Its role (3D) is covered by R3F/three.js inside Remotion, which keeps picture, type and edit in one deterministic codebase. GSAP: not needed; Remotion's frame-based timing replaces it and is render-safe.

## Costs incurred
None. Every tool used is open source or already present: Remotion (with its company license terms for larger teams; **check Remotion's license requirement for your company size**), three.js, R3F, FluidSynth, FFmpeg, SciPy and OFL fonts.
