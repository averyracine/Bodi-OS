"""V2 sound: music + effects cut to the narration timeline, with a voice slot and a voice-first mix.

The narration timeline (timeline/v2/<FILM>.timeline.json, written by
`node --experimental-strip-types remotion/scripts/v2timeline.mjs timeline/v2`) drives everything:
scene modules author music and effects in beat-local seconds, and the music and ambience are pre-ducked
under every scripted line, so the bed already sits below narration before any voice exists.

  python3 audio/v2.py                      # both films, no voice yet: M&E at reference level
  python3 audio/v2.py NAM2 --vo vo.wav     # with a recorded (or scratch) voice: final mix at -16 LUFS / <= -1 dBTP

Reference level: the beds are set for a voice normalised to -18 LUFS (speech); the music+effects mix is
then about 12-14 dB under the voice. With a voice the whole mix is mastered to -16 LUFS integrated with a
-1.5 dBFS sample ceiling, which keeps true peak at or below -1 dBTP (checked and reported).

Outputs:
  remotion/public/audio/v2/<FILM>_mix.wav        picked up by the V2 compositions
  audio/out/v2/<FILM>/{voice,music,effects}.wav  stems at mix gain, pre-limiter, 32-bit float (voice: silent slot until recorded)
  audio/out/v2/<FILM>/report.json                loudness per stem and for the mix
"""
import argparse
import json
import os
import sys

import numpy as np
from scipy.io import wavfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import engine as E  # noqa: E402
import master as mst  # noqa: E402
import sfx  # noqa: E402
import soundfile_shim as sf  # noqa: E402
from dsp import SR, db, secs  # noqa: E402
from engine import A, B, N, S, PIANO, STR, PAD, CELLO, AIR  # noqa: E402

STUDIO = os.path.dirname(HERE)
OUT = os.path.join(HERE, 'out', 'v2')
PUB = os.path.join(STUDIO, 'remotion', 'public', 'audio', 'v2')

Dmaj = (50, 54, 57, 62)
Gmaj = (43, 50, 55, 59)
Bm = (47, 50, 54, 59)
Em = (40, 47, 52, 55)
Dm = (38, 45, 50, 53)
Asus = (45, 50, 52, 57)


def phrase_at(line, phrase):
    i = line['text'].find(phrase)
    if i < 0: return line['start']
    return line['start'] + i / len(line['text']) * (line['end'] - line['start'])


# ---- Film 1 (NAM2): bright, sparse, unhurried --------------------------------------------------
def nam2_modules():
    M = {}

    def open_(p):
        L = p['lines']; d = p['dur']
        ev = [A(0, d, 'room_tone', level=-46)]
        # three soft piano notes, then a low pad: an empty room, nothing urgent
        for i, (t, n) in enumerate([(0.3, 62), (2.4, 66), (4.6, 69), (7.0, 66)]):
            ev.append(N(PIANO, t, 2.6, n, 34))
        ev.append(B(PAD, 1.2, d, Gmaj, 26))
        return ev

    def reveal(p):
        d = p['dur']
        return [A(0, d, 'room_tone', level=-46), S(0.0, 'shimmer', gain=0.5), B(STR, 0.0, d, Dmaj, 34),
                N(PIANO, 0.15, 3.0, 74, 36), N(PIANO, 0.15, 3.0, 62, 30)]

    def room(p):
        d = p['dur']
        return [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, d, Gmaj, 26), N(PIANO, 0.3, 2.6, 67, 32), N(PIANO, 2.4, 2.6, 71, 30)]

    def diff(p):
        L = p['lines']; d = p['dur']; l = L[0]
        ev = [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, d, Em, 22)]
        for t, n in [(l['start'], 64), (phrase_at(l, 'No freezing'), 64), (phrase_at(l, 'A vibration'), 71)]:
            ev += [S(t, 'tick', gain=0.8), N(PIANO, t, 1.6, n, 30)]
        return ev

    def fees(p):
        L = p['lines']; d = p['dur']; l = L[0]
        return [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, d, Gmaj, 22), S(l['start'], 'tick', gain=0.9),
                N(PIANO, l['start'], 2.0, 74, 34), S(phrase_at(l, 'Disposables'), 'tick', gain=0.7)]

    def box(p):
        L = p['lines']; d = p['dur']
        ev = [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, L[4]['start'], Gmaj, 26), B(STR, L[4]['start'] - 0.2, d, Dmaj, 30)]
        cues = [L[0]['start'], L[1]['start'], L[2]['start'], L[3]['start'], phrase_at(L[3], 'launch')]
        for t, n in zip(cues, [62, 66, 69, 71, 74]):
            ev += [S(t, 'tick', gain=0.8), N(PIANO, t, 1.4, n, 30)]
        return ev

    def training(p):
        L = p['lines']; d = p['dur']
        ev = [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, d, Bm, 24)]
        for t, n in zip([phrase_at(L[0], 'forty'), phrase_at(L[0], 'ten'), phrase_at(L[0], 'two'), phrase_at(L[1], 'four')], [62, 66, 69, 74]):
            ev += [S(t, 'tick', gain=0.8), N(PIANO, t, 1.6, n, 30)]
        return ev

    def patients(p):
        L = p['lines']; d = p['dur']
        return [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, d, Gmaj, 24), N(PIANO, L[0]['start'], 2.6, 67, 30),
                N(PIANO, L[0]['start'] + 2.4, 2.6, 71, 28)]

    def econ(p):
        L = p['lines']; d = p['dur']
        ev = [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, d * 0.55, Em, 22), B(PAD, d * 0.55, d, Gmaj, 22)]
        for t in [phrase_at(L[0], '$6,500'), phrase_at(L[0], 'disposables'), phrase_at(L[0], '$4,400'),
                  phrase_at(L[1], 'Zero'), phrase_at(L[1], 'One:'), phrase_at(L[1], 'Two')]:
            ev.append(S(t, 'tick', gain=0.7))
        return ev

    def close(p):
        L = p['lines']; d = p['dur']
        return [A(0, d, 'room_tone', level=-46), B(STR, 0.0, d, Dmaj, 40), B(PAD, 0.0, d, Dmaj, 26),
                N(PIANO, L[0]['start'] - 0.1, 3.5, 62, 38), N(PIANO, L[0]['start'] + 0.5, 3.5, 66, 34),
                N(PIANO, L[1]['start'], 4.0, 69, 34), N(PIANO, L[1]['end'] + 0.3, 3.5, 74, 32)]

    M.update(open=open_, room=room, reveal=reveal, diff=diff, fees=fees, box=box, training=training, patients=patients, econ=econ, close=close)
    return M


# ---- Film 2 (ACC2): night road -> question -> design -> daylight --------------------------------
def acc2_modules():
    M = {}

    def road(p):
        d = p['dur']
        return [A(0, d, 'road'), B(CELLO, 0.3, d, (38,), 40), B(PAD, 0.8, d, Dm, 24)]

    def crash(p):
        # timed to Crash.tsx: loss of control 2.4 s, guardrail 5.15 s, impact 5.6 s, hazards blink from 6.5 s every 0.45 s
        d = p['dur']; IMP = 5.6
        ev = [A(0, IMP, 'road'), B(CELLO, 0.3, IMP, (38,), 36), S(2.45, 'skid_long', gain=0.9), S(5.1, 'impact', gain=0.45),
              S(IMP, 'impact', gain=1.0), A(IMP + 0.1, IMP + 2.6, 'tinnitus'), B(PAD, IMP + 1.2, d, Dm, 22)]
        t = IMP + 0.9
        while t < d - 0.3:
            ev.append(S(t, 'relay', p=0.2)); ev.append(S(t + 0.45, 'relay', p=-0.2)); t += 0.9
        return ev

    def grip(p):
        d = p['dur']
        return [B(PAD, 0.0, d, Dm, 26), B(CELLO, 0.0, d, (38,), 34), S(0.05, 'thump_soft', gain=0.6)]

    def question(p):
        L = p['lines']; d = p['dur']; t = L[0]['start']
        return [A(0, d, 'room_tone', level=-46), B(STR, 0.0, d, Asus, 26),
                N(PIANO, t, 2.4, 62, 36), N(PIANO, t + 1.2, 2.4, 69, 32), N(PIANO, L[0]['end'] + 0.6, 3.0, 74, 30)]

    def design(p):
        L = p['lines']; d = p['dur']
        ev = [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, L[3]['start'], Gmaj, 24),
              B(STR, L[3]['start'] - 0.2, d, Dmaj, 36), S(L[3]['start'] - 0.2, 'shimmer', gain=0.45)]
        ev += [S(L[0]['start'] - 0.3, 'tick', gain=0.8), S(L[1]['start'] - 0.3, 'counter', gain=0.8), S(L[2]['start'] - 0.3, 'tick', gain=0.8)]
        ev.append(A(L[2]['start'], L[3]['start'] - 0.2, 'osc_soft'))
        ev += [N(PIANO, L[3]['start'], 3.0, 62, 36), N(PIANO, L[3]['start'] + 0.4, 3.0, 66, 32)]
        return ev

    def close(p):
        L = p['lines']; d = p['dur']
        return [A(0, d, 'room_tone', level=-46), B(STR, 0.0, d, Dmaj, 38), B(PAD, 0.0, d, Dmaj, 24),
                N(PIANO, L[1]['start'] - 0.1, 3.5, 62, 38), N(PIANO, L[1]['start'] + 0.4, 3.5, 69, 32), N(PIANO, L[1]['end'] + 0.5, 3.5, 74, 30)]

    M.update(crash=crash, road=road, grip=grip, question=question, design=design, close=close)
    return M



# ---- PRE (pre-meeting film): warm, conversational bed; a soft tick and note at each new idea ---------------
def pre_modules():
    chords = {'hello': Gmaj, 'problem': Em, 'who': Gmaj, 'what': Dmaj, 'motion': Bm, 'own': Gmaj, 'math': Em,
              'patients': Gmaj, 'box': Dmaj, 'qa': Bm, 'timeline': Gmaj, 'proof': Dmaj, 'close': Dmaj}
    notes = [62, 66, 69, 71, 74, 69]

    def make(name):
        def mod(p):
            L = p['lines']; d = p['dur']
            ev = [A(0, d, 'room_tone', level=-46), B(PAD, 0.0, d, chords[name], 24)]
            if name in ('who', 'close', 'proof'): ev.append(B(STR, 0.0, d, chords[name], 30))
            if name == 'hello': ev.append(S(0.2, 'shimmer', gain=0.4))
            for i, l in enumerate(L):
                if i or name not in ('hello',):
                    ev += [S(l['start'] - 0.05, 'tick', gain=0.6), N(PIANO, l['start'], 1.8, notes[i % len(notes)], 28)]
            if name == 'close':
                ev += [N(PIANO, L[-1]['start'], 3.5, 62, 36), N(PIANO, L[-1]['start'] + 0.5, 3.5, 66, 32), N(PIANO, L[-1]['end'] + 0.4, 3.5, 74, 30)]
            return ev
        return mod
    return {k: make(k) for k in chords}


EXTRA_SFX = dict(E.ACC_SFX, skid_long=lambda a: sfx.skid(2.6))
EXTRA_AMB = dict(E.ACC_AMB, osc_soft=lambda d, a: sfx.oscillation(d, hz=2.2, level=-36))


def vo_envelope(lines, total, depth_db, attack=0.15, release=0.45):
    """Gain curve that dips by depth_db under every scripted line (pre-duck before the voice exists)."""
    n = secs(total + 0.05); g = np.zeros(n, np.float32)
    for l in lines:
        a, b = secs(max(0, l['start'] - attack)), secs(min(total, l['end'] + 0.2))
        g[a:b] = 1.0
    # smooth: separate attack / release one-pole filters
    out = np.empty_like(g); y = 0.0
    ka, kr = 1 - np.exp(-1 / (attack * SR)), 1 - np.exp(-1 / (release * SR))
    for i in range(n):
        x = g[i]; y += (ka if x > y else kr) * (x - y); out[i] = y
    return db(depth_db * out)[:, None].astype(np.float32)


def run(film, vo_path=None):
    tl = json.load(open(os.path.join(STUDIO, 'timeline', 'v2', f'{film}.timeline.json')))
    beats, lines, total = tl['beats'], tl['lines'], tl['total']
    shots = [{'scene': b['scene'], 'dur': b['dur'], 'props': {'dur': b['dur'], 'lines': [dict(l, start=l['start'] - b['start'], end=l['end'] - b['start']) for l in lines if l['beat'] == b['id']]}}
             for b in beats]
    modules = {'NAM2': nam2_modules, 'ACC2': acc2_modules, 'PRE': pre_modules}[film]()
    stems, cue, _ = E.build(shots, modules, EXTRA_SFX, EXTRA_AMB)
    n = secs(total + 0.05)
    duck_bed = vo_envelope(lines, total, -9.0)
    duck_fx = vo_envelope(lines, total, -4.0)
    music = stems['music'][:n] * duck_bed[:len(stems['music'][:n])]
    effects = stems['sfx'][:n] * duck_fx[:len(stems['sfx'][:n])] + stems['ambience'][:n] * duck_bed[:len(stems['ambience'][:n])]
    # reference balance: beds at about -31 LUFS, effects about -33, under a -18 LUFS voice
    music *= db(-31.0 - mst.integrated(music))
    effects *= db(-33.0 - mst.integrated(effects))
    if vo_path:
        vo = sf.read(vo_path) if hasattr(sf, 'read') else None
        vo = np.asarray(vo, np.float32)
        if vo.ndim == 1: vo = np.stack([vo, vo], 1)
        vo = np.pad(vo, ((0, max(0, n - len(vo))), (0, 0)))[:n]
        vo *= db(-18.0 - mst.integrated(vo))
    else:
        vo = np.zeros((n, 2), np.float32)
    mix = music + effects + vo
    k = secs(0.5); mix[-k:] *= np.linspace(1, 0, k)[:, None] ** 2
    if vo_path:
        out, g = mst.master(mix, target=-16.0, ceiling=-1.5)
    else:
        out, g = mix, 0.0  # no voice: keep the reference balance (do NOT raise the bed to -16)
    gain = db(g)
    st = {'voice': vo * gain, 'music': music * gain, 'effects': effects * gain}
    sd = os.path.join(OUT, film); os.makedirs(sd, exist_ok=True); os.makedirs(PUB, exist_ok=True)
    N_ = secs(total)
    sf.write(os.path.join(PUB, f'{film}_mix.wav'), out[:N_])
    for k_, v in st.items():  # stems are pre-limiter at mix gain: 32-bit float so nothing clips
        wavfile.write(os.path.join(sd, f'{k_}.wav'), SR, v[:N_].astype(np.float32))
    rep = {'mix': mst.report(out[:N_]), 'voice_present': bool(vo_path), 'duration': round(total, 3),
           'stems': {k_: (mst.report(v[:N_]) if np.abs(v).max() > 0 else 'silent slot') for k_, v in st.items()}}
    json.dump({'report': rep, 'cues': cue}, open(os.path.join(sd, 'report.json'), 'w'), indent=1)
    print(film, json.dumps(rep), flush=True)
    return rep


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('film', nargs='?', default=None)
    ap.add_argument('--vo', default=None)
    a = ap.parse_args()
    for f in ([a.film] if a.film else ['NAM2', 'ACC2']):
        run(f, a.vo)
