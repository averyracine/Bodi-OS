"""Score renderer: note events -> MIDI -> FluidSynth (FluidR3_GM, MIT-licensed soundfont) -> stereo float array.

Events are plain dicts so films can be authored as data:
  note: {'ch', 't', 'dur', 'n', 'v'}
  bed:  {'ch', 't0', 't1', 'chord': [midi...], 'v'}   sustained chord, merged across adjacent shots
"""
import os
import subprocess
import tempfile

import mido
import numpy as np
import soundfile_shim as sf
from dsp import SR

SF2 = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
TPB = 960  # ticks per beat; tempo fixed at 60 bpm so 1 beat = 1 s

# channel -> (GM program, channel volume, pan 0-127, reverb send)
PATCH = {
    0: (0, 92, 60, 50),     # acoustic grand: motif, pulses
    1: (49, 88, 50, 70),    # slow strings: beds
    2: (89, 84, 74, 80),    # warm pad
    3: (42, 96, 58, 60),    # cello: roots, low single notes
    4: (48, 80, 68, 70),    # string ensemble: build
    5: (91, 60, 64, 90),    # choir/space pad: air
}


def merge_beds(beds, gap=0.12):
    out = []
    for b in sorted(beds, key=lambda b: (b['ch'], b['t0'])):
        if out and out[-1]['ch'] == b['ch'] and out[-1]['chord'] == b['chord'] and b['t0'] - out[-1]['t1'] <= gap:
            out[-1]['t1'] = max(out[-1]['t1'], b['t1'])
        else:
            out.append(dict(b))
    return out


def render(events, duration, path_wav=None):
    notes = [e for e in events if e['k'] == 'note']
    beds = merge_beds([e for e in events if e['k'] == 'bed'])
    msgs = []  # (time_s, order, msg)
    for ch, (prog, vol, pn, rev) in PATCH.items():
        msgs += [(0, 0, mido.Message('program_change', channel=ch, program=prog)),
                 (0, 0, mido.Message('control_change', channel=ch, control=7, value=vol)),
                 (0, 0, mido.Message('control_change', channel=ch, control=10, value=pn)),
                 (0, 0, mido.Message('control_change', channel=ch, control=91, value=rev))]
    for n in notes:
        t0 = max(0.0, n['t']); t1 = min(duration, n['t'] + n['dur'])
        if t1 <= t0: continue
        msgs.append((t0, 2, mido.Message('note_on', channel=n['ch'], note=n['n'], velocity=int(np.clip(n['v'], 1, 127)))))
        msgs.append((t1, 1, mido.Message('note_off', channel=n['ch'], note=n['n'], velocity=0)))
    for b in beds:
        t0 = max(0.0, b['t0']); t1 = min(duration, b['t1'])
        if t1 <= t0: continue
        for i, k in enumerate(b['chord']):
            msgs.append((t0 + i * 0.012, 2, mido.Message('note_on', channel=b['ch'], note=k, velocity=int(b['v']))))
            msgs.append((t1, 1, mido.Message('note_off', channel=b['ch'], note=k, velocity=0)))
        # expression swell in, so beds breathe instead of switching on
        for j in range(8):
            tt = t0 + j * min(0.8, (t1 - t0) / 2) / 8
            msgs.append((tt, 0, mido.Message('control_change', channel=b['ch'], control=11, value=int(60 + 67 * (j + 1) / 8))))
    msgs.sort(key=lambda m: (m[0], m[1]))
    mid = mido.MidiFile(ticks_per_beat=TPB)
    tr = mido.MidiTrack(); mid.tracks.append(tr)
    tr.append(mido.MetaMessage('set_tempo', tempo=1_000_000))
    last = 0
    for t, _, m in msgs:
        tick = int(round(t * TPB)); m.time = tick - last; last = tick; tr.append(m)
    tr.append(mido.MetaMessage('end_of_track', time=int(TPB * 4)))
    with tempfile.TemporaryDirectory() as d:
        mp = os.path.join(d, 'score.mid'); wp = path_wav or os.path.join(d, 'score.wav')
        mid.save(mp)
        subprocess.run(['fluidsynth', '-ni', '-g', '0.7', '-r', str(SR), '-R', '1', '-C', '0',
                        '-o', 'synth.reverb.room-size=0.82', '-o', 'synth.reverb.damp=0.35',
                        '-o', 'synth.reverb.width=1.0', '-o', 'synth.reverb.level=0.6',
                        '-F', wp, SF2, mp], check=True, capture_output=True)
        x = sf.read(wp)
    n = int(duration * SR)
    if len(x) < n: x = np.vstack([x, np.zeros((n - len(x), 2), np.float32)])
    return x[:n].astype(np.float32)
