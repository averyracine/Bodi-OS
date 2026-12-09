"""FunSculpting sound engine.

Reads a film's edit lists (timeline/<film>.edl.json, exported from the Remotion EDLs by
remotion/scripts/export-edl.mjs) and builds, for every edit, a score + sound design that is cut to the
picture: each scene owns an audio module authored in scene-local time, so the 76 s master, the 30 s hooks
and the 15 s cut all hit the same visual events without slicing.

Output per edit: remotion/public/audio/<name>.wav (mastered mix, picked up by the compositions) and
audio/out/<name>/{music,sfx,ambience}.wav stems (same gain as the master) plus a JSON loudness report.

  python3 audio/engine.py nam            # all edits of Film One
  python3 audio/engine.py nam master     # one edit
"""
import json
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import sfx  # noqa: E402
import score  # noqa: E402
import master as mst  # noqa: E402
import soundfile_shim as sf  # noqa: E402
from dsp import SR, place, secs, db  # noqa: E402

STUDIO = os.path.dirname(HERE)
FPS = 30

# ---- helpers for authoring ------------------------------------------------

def N(ch, t, dur, n, v): return {'k': 'note', 'ch': ch, 't': t, 'dur': dur, 'n': n, 'v': v}
def B(ch, t0, t1, chord, v): return {'k': 'bed', 'ch': ch, 't0': t0, 't1': t1, 'chord': list(chord), 'v': v}
def S(t, name, gain=1.0, pre=False, **args): return {'k': 'sfx', 't': t, 'name': name, 'gain': gain, 'pre': pre, 'args': args}
def A(t0, t1, name, **args): return {'k': 'amb', 't0': t0, 't1': t1, 'name': name, 'args': args}

PIANO, STR, PAD, CELLO, ENS, AIR = 0, 1, 2, 3, 4, 5
Dm_low = (38, 45, 53)
Dm = (38, 45, 50, 53)
Dmaj = (38, 45, 50, 54, 57)
Dstr = (50, 54, 57, 62)
Bm = (47, 50, 54, 59)
G = (43, 50, 55, 59)
Amaj = (45, 52, 57, 61)


def pulse(t0, t1, step_fn, note=38, v=46, ch=PIANO):
    out, t = [], t0
    while t < t1 - 0.02:
        out += [N(ch, t, 0.6, note, v), N(ch, t, 0.6, note - 12, int(v * 0.55))]
        t += step_fn(t)
    return out


# ---- Film One: scene audio modules (scene-local seconds, master durations) --

def nam_modules():
    M = {}
    M['lightOn'] = lambda p: ([A(0, 99, 'room_tone'), A(0.6, 99, 'mains_hum'), S(0.6, 'ballast_on')] +
                              ([B(PAD, 0.9, 99, Dm, 52), N(CELLO, 0.9, 3, 26, 70)] + pulse(1.4, 4.0, lambda t: 0.75, v=50) if p.get('cut') else []))
    M['hookRoom'] = lambda p: [A(0, 99, 'room_tone'), A(0.3, 99, 'mains_hum'), S(0.3, 'ballast_on'),
                               N(PIANO, 1.6, 2.5, 38, 42), N(PIANO, 1.6, 2.5, 26, 30), B(PAD, 1.2, 9, Dm_low, 30)]
    M['schedule'] = lambda p: ([A(0, 99, 'room_tone'), A(0, 99, 'mains_hum')] + (pulse(0.6, 5, lambda t: 0.75, v=48) if p.get('cut') else []) +
                               [S(t, 'relay', 0.9, p=((i % 3) - 1) * 0.4) for i, t in enumerate([1.0, 1.6, 2.1, 2.7, 3.2, 3.6])] +
                               [B(PAD, 0.5, 99, Dm_low, 46)])
    M['overhead'] = lambda p: ([A(0, 99, 'room_tone'), A(0, 99, 'mains_hum')] + [B(PAD, 0, 99, Dm, 48)] +
                               pulse(0.0, 5.0, lambda t: 0.75))
    M['lateNight'] = lambda p: ([A(0, 5.9, 'room_tone'), A(0, 5.9, 'fan_hiss'), B(PAD, 0, 5.9, Dm + (52,), 46),
                                 B(STR, 2.5, 5.9, (50, 53, 57, 64), 40)] +
                                pulse(0.0, 5.9, lambda t: 0.75 if t < 2.5 else 0.5 if t < 4.5 else 0.375, v=50))
    M['covered'] = lambda p: [A(0, 99, 'room_tone'), A(0, 2.8, 'mains_hum'), S(2.8, 'ballast_off')] + ([B(PAD, 0, 2.8, Dm + (52,), 50), B(STR, 0, 2.8, (50, 53, 57, 64), 42)] + pulse(0, 2.8, lambda t: 0.5, v=50) if p.get('cut') else [])
    M['ignition'] = lambda p: ([A(0, 99, 'room_tone', level=-56), S(-0.6, 'riser', pre=True), S(1.0, 'impact', 1.0),
                                S(1.15, 'shimmer', 0.8), B(STR, 1.0, 99, Dstr, 52), B(PAD, 1.0, 99, Dmaj, 44)] +
                               [N(PIANO, 1.0 + i * 0.01, 4.5, n, 72 - i * 3) for i, n in enumerate([26, 38, 45, 50, 54, 57, 64])])
    M['reveal'] = lambda p: ([B(STR, 0, 99, Dstr, 52), B(PAD, 0, 99, Dmaj, 46), S(1.0, 'servo')] +
                             [N(PIANO, t, d, n, v) for t, d, n, v in
                              [(0.5, 0.9, 66, 54), (1.25, 0.9, 69, 52), (2.0, 2.0, 76, 58), (4.0, 0.9, 74, 52), (4.75, 0.9, 69, 48), (5.5, 2.5, 66, 50)]])
    M['amplitude'] = lambda p: ([B(STR, 0, 99, Dstr, 50), B(PAD, 0, 99, Dmaj, 44), A(0, 99, 'oscillation'),
                                 S(1.0, 'tick'), S(1.4, 'tick'), N(PIANO, 2.0, 1.5, 69, 44), N(PIANO, 3.5, 2.4, 74, 46)])

    def system(p):
        mode = p.get('mode', 'full')
        if mode == 'full':
            ev = [B(PAD, 0, 4.4, Dm_low[:1] + (50, 54), 36), B(AIR, 0.4, 4.4, (62, 69), 30), N(CELLO, 1.0, 3.3, 38, 60)]
            times = [4.6 + 1.4 * i for i in range(6)]
            ev += [S(t - 0.5, 'pillar', 0.85 + 0.03 * i) for i, t in enumerate(times)]
            ev += [N(CELLO, t, 1.3, r, 64 + i * 4) for i, (t, r) in enumerate(zip(times, [35, 35, 31, 31, 38, 33]))]
            ev += [B(ENS, 4.6, 7.4, Bm, 44), B(ENS, 7.4, 10.2, G, 54), B(ENS, 10.2, 12.6, Dstr, 64), B(ENS, 12.6, 15.2, Amaj, 74),
                   B(PAD, 4.6, 15.2, (38, 50, 57), 40), S(13.6, 'shimmer', 1.0)]
            return ev
        step = 0.34 if mode == 'flash' else 0.62
        times = [0.25 + i * step for i in range(6)]
        ev = [S(t, 'pillar_short', 0.7 + 0.05 * i) for i, t in enumerate(times)]
        ev += [N(CELLO, t, step, r, 70) for t, r in zip(times, [35, 31, 38, 33, 38, 45])]
        ev += [B(ENS, 0, 99, Dstr, 62), B(PAD, 0, 99, Dmaj, 44), S(0.25 + 6 * step, 'shimmer', 0.8)]
        return ev
    M['system'] = system

    def economics(p):
        ev = [S(0.0, 'impact', 0.6), S(1.0, 'counter'), S(1.7, 'counter'), S(2.4, 'counter')]
        prog = [(0, 2, (50, 54, 57, 62, 66)), (2, 4, (50, 55, 59, 62)), (4, 6, Bm), (6, 8.2, Amaj)]
        ev += [B(ENS, a, b, c, 72) for a, b, c in prog] + [B(PAD, 0, 8.2, Dmaj, 46)]
        arp = [62, 66, 69, 74, 69, 66]
        ev += [N(PIANO, i * 0.375, 0.5, arp[i % 6] + (-2 if 2 <= i * 0.375 < 4 else 0), 44 + (i % 2) * 6) for i in range(21)]
        ev += [S(t, 'thump_soft') for t in np.arange(0.75, 8, 0.75)]
        ev += [N(CELLO, a, b - a, c[0] - 12, 62) for a, b, c in prog]
        return ev
    M['economics'] = economics
    M['hookPrice'] = lambda p: ([S(0.35, 'impact', 0.5), S(0.4, 'counter'), B(PAD, 0, 99, Dm, 42)] +
                                pulse(0.4, 3.7, lambda t: 0.75, v=46))
    M['revisited'] = lambda p: ([A(0, 99, 'room_tone', level=-58), B(PAD, 0, 1.7, G, 44), B(PAD, 1.7, 3.4, Amaj, 46),
                                 B(PAD, 3.4, 99, Dmaj, 48), B(STR, 3.4, 99, Dstr, 46), S(3.4, 'shimmer', 0.5)] +
                                [N(PIANO, t, d, n, v) for t, d, n, v in [(0.3, 0.9, 66, 46), (1.0, 0.9, 64, 44), (1.7, 1.6, 62, 46)]] +
                                [N(PIANO, 3.4 + i * 0.02, 4, n, 62 - i * 3) for i, n in enumerate([26, 38, 45, 54, 57, 62, 66])])
    M['endCard'] = lambda p: [S(0.3, 'impact', 0.45), B(PAD, 0, 99, Dmaj, 40), B(STR, 0, 3.0, Dstr, 38),
                              N(PIANO, 0.3, 4, 74, 40), A(2.0, 99, 'room_tone', level=-58)]
    return M


# ---- Film Two: The Accident -----------------------------------------------

def acc_modules():
    M = {}
    nm = nam_modules()
    M['road'] = lambda p: [A(0, 7.55, 'rain'), A(0, 7.55, 'road'), A(0, 7.55, 'wipers'), S(5.3, 'skid'), S(7.55, 'impact', 1.0),
                           A(7.6, 99, 'tinnitus'), B(PAD, 0.3, 7.55, Dm_low, 34), N(CELLO, 1.0, 4, 26, 52)]
    M['embankment'] = lambda p: ([A(0, 4.2, 'tinnitus'), A(0.5, 99, 'room_tone', level=-56), B(PAD, 2.2, 99, Dm_low, 36), N(CELLO, 3.6, 4.4, 38, 56)] +
                                 [S(t, 'heartbeat', 0.9 - i * 0.08) for i, t in enumerate([1.0, 2.0, 3.0, 4.0, 5.1])])
    M['tray'] = lambda p: ([A(0, 99, 'room_tone', level=-52), B(PAD, 0, 99, Dm, 40)] +
                           [N(PIANO, t, d, n, v) for t, d, n, v in [(1.0, 1.4, 69, 44), (2.4, 1.4, 65, 40), (4.3, 1.8, 62, 46), (5.9, 2.0, 64, 40)]])
    M['before'] = lambda p: ([A(0, 99, 'room_tone', level=-50), B(PAD, 0, 99, (38, 45, 50, 53, 58), 42), B(STR, 3.5, 99, (50, 53, 58), 36)] +
                             [S(1.0 + i * 1.0, 'monitor_beep') for i in range(9)] + [S(1.0 + 1.15 * i + 1.0, 'iv_drip', 0.7) for i in range(7)])
    M['question'] = lambda p: ([A(0, 99, 'room_tone', level=-54), S(0.6, 'pen', 1.0), B(PAD, 0, 99, Dm, 40)] +
                               [N(PIANO, t, d, n, v) for t, d, n, v in [(2.6, 0.7, 62, 46), (3.2, 0.7, 65, 46), (3.8, 0.7, 69, 48), (4.6, 2.8, 70, 50)]])
    M['iterations'] = lambda p: ([B(PAD, 0, 99, Dm + (52,), 44), B(STR, 3.6, 99, (50, 53, 57, 64), 44)] +
                                 [e for r in (0.3, 3.6, 6.9) for e in (S(r, 'servo'), S(r + 0.5, 'erratic'), S(r + 2.5, 'tick', 2.0))] +
                                 pulse(0.3, 11, lambda t: 0.75 if t < 3.6 else 0.6 if t < 6.9 else 0.5, v=44))
    M['signal'] = lambda p: [S(0.0, 'resolve_tone'), S(2.6, 'shimmer', 0.9), B(STR, 2.4, 99, Dstr, 50), B(PAD, 2.4, 99, Dmaj, 44),
                             N(CELLO, 2.6, 3, 38, 66), N(PIANO, 2.6, 3, 62, 56), N(PIANO, 2.6, 3, 50, 50)]
    M['motion'] = lambda p: ([B(STR, 0, 99, Dstr, 52), B(PAD, 0, 99, Dmaj, 46), A(0, 99, 'oscillation')] +
                             [N(PIANO, t, d, n, v) for t, d, n, v in [(0.6, 0.9, 66, 50), (1.35, 0.9, 69, 48), (2.1, 2.0, 76, 54), (4.9, 0.9, 74, 50), (5.65, 0.9, 69, 46), (6.4, 2.4, 66, 48)]])
    M['necessity'] = lambda p: ([S(1.0, 'riser', 0.8), S(2.6, 'impact', 0.5), S(2.7, 'shimmer', 1.0), B(PAD, 0, 2.6, Dm, 40),
                                 B(STR, 2.6, 99, Dstr, 60), B(ENS, 2.6, 99, (50, 54, 57, 62, 66), 58), B(PAD, 2.6, 99, Dmaj, 50)] +
                                [N(PIANO, 2.6 + i * 0.015, 5, n, 70 - i * 3) for i, n in enumerate([26, 38, 45, 54, 57, 62, 66])])
    M['deviceNow'] = lambda p: ([S(0.5, 'servo'), B(PAD, 0, 99, Dmaj, 46), B(STR, 0, 99, Dstr, 48)] +
                                [N(PIANO, t, d, n, v) for t, d, n, v in [(1.0, 1.0, 69, 44), (2.5, 1.0, 66, 42), (4.0, 2.5, 74, 46), (7.0, 2.5, 69, 40)]])
    M['exists'] = lambda p: [B(PAD, 0, 99, Dmaj, 46), B(STR, 0, 99, Dstr, 44), N(PIANO, 0.4, 3, 74, 46)]
    M['end'] = nm['endCard']
    return M


ACC_SFX = {'skid': lambda a: sfx.skid(), 'heartbeat': lambda a: sfx.heartbeat(), 'monitor_beep': lambda a: sfx.monitor_beep(),
           'iv_drip': lambda a: sfx.iv_drip(), 'pen': lambda a: sfx.pen_scratch(1.7), 'erratic': lambda a: sfx.erratic(),
           'resolve_tone': lambda a: sfx.resolve_tone()}
ACC_AMB = {'rain': lambda d, a: sfx.rain(d, -32), 'road': lambda d, a: sfx.road(d, -26), 'wipers': lambda d, a: sfx.wipers(d),
           'tinnitus': lambda d, a: sfx.tinnitus(d)}


# ---- render ---------------------------------------------------------------

SFX = {
    'ballast_on': lambda a: sfx.ballast_on(), 'ballast_off': lambda a: sfx.ballast_off(),
    'relay': lambda a: sfx.relay(p=a.get('p', 0)), 'impact': lambda a: sfx.impact(),
    'riser': lambda a: sfx.riser(1.6), 'shimmer': lambda a: sfx.shimmer(),
    'servo': lambda a: sfx.servo(), 'tick': lambda a: sfx.tick(), 'counter': lambda a: sfx.counter(),
    'pillar': lambda a: sfx.pillar(), 'pillar_short': lambda a: sfx.pillar(-14)[secs(0.45):],
    'thump_soft': lambda a: sfx.thump(72, 48, 0.35, -26),
}
AMB = {
    'room_tone': lambda d, a: sfx.room_tone(d, a.get('level', -47)), 'mains_hum': lambda d, a: sfx.mains_hum(d, -40),
    'fan_hiss': lambda d, a: sfx.fan_hiss(d), 'oscillation': lambda d, a: sfx.oscillation(d),
}


def build(shots, modules, extra_sfx=None, extra_amb=None):
    sfx_lib = dict(SFX, **(extra_sfx or {})); amb_lib = dict(AMB, **(extra_amb or {}))
    total = sum(s['dur'] for s in shots)
    bus = {k: np.zeros((secs(total + 0.05), 2), np.float32) for k in ('sfx', 'ambience')}
    music = []
    cue = []
    amb = []
    start = 0.0
    for s in shots:
        i0, d = s.get('in', 0.0), s['dur']
        end = start + d
        for e in modules[s['scene']](s.get('props', {})):
            if e['k'] in ('note',):
                if not (i0 <= e['t'] < i0 + d): continue
                g = start + e['t'] - i0
                music.append(dict(e, t=g, dur=min(e['dur'], end - g + 0.25)))
            elif e['k'] == 'bed':
                a, b = max(e['t0'], i0), min(e['t1'], i0 + d)
                if b <= a: continue
                music.append(dict(e, t0=start + a - i0, t1=start + b - i0))  # no overhang: a note-off past the cut would kill the next bed's shared keys
            elif e['k'] == 'sfx':
                if not (i0 <= e['t'] < i0 + d or (e['pre'] and e['t'] < i0 + d)): continue
                g = start + e['t'] - i0
                clip = sfx_lib[e['name']](e['args'])
                place(bus['sfx'], clip, g, e['gain'])
                cue.append({'t': round(g, 3), 'sfx': e['name']})
            elif e['k'] == 'amb':
                a, b = max(e['t0'], i0), min(e['t1'], i0 + d)
                if b <= a: continue
                amb.append({'name': e['name'], 'args': e['args'], 't0': start + a - i0, 't1': start + b - i0})
        start = end
    # continuous beds: merge the same ambience across cuts so room tone never dips at an edit
    merged = []
    for e in sorted(amb, key=lambda e: (e['name'], json.dumps(e['args']), e['t0'])):
        if merged and merged[-1]['name'] == e['name'] and merged[-1]['args'] == e['args'] and e['t0'] - merged[-1]['t1'] < 0.05:
            merged[-1]['t1'] = max(merged[-1]['t1'], e['t1'])
        else:
            merged.append(dict(e))
    for e in merged:
        place(bus['ambience'], amb_lib[e['name']](e['t1'] - e['t0'], e['args']), e['t0'])
    m = score.render(music, total + 0.05)
    return {'music': m, **bus}, cue, total


def mix_and_master(stems, total):
    # stem balance before mastering (music is the bed; design sits on top)
    gains = {'music': db(-1.5), 'sfx': db(0), 'ambience': db(0)}
    mix = sum(stems[k] * g for k, g in gains.items())
    # gentle end fade: last 0.4 s
    n = secs(0.4); mix[-n:] *= np.linspace(1, 0, n)[:, None] ** 2
    out, g = mst.master(mix)
    stems_out = {k: stems[k] * gains[k] * db(g) for k in stems}
    return out[: secs(total)], {k: v[: secs(total)] for k, v in stems_out.items()}


OUTNAME = {'accident': {'master': 'acc_master', 'cut30': 'acc_30'}, 'nam': {'master': 'nam_master', 'cut15': 'nam_15', **{f'cut30_{h}': f'nam_30_{h}' for h in 'ABCD'}}}


def run(film, only=None, modules=None, extra_sfx=None, extra_amb=None):
    edl = json.load(open(os.path.join(STUDIO, 'timeline', f'{film}.edl.json')))
    if film == 'accident' and modules is None: modules, extra_sfx, extra_amb = acc_modules(), ACC_SFX, ACC_AMB
    modules = modules or {'nam': nam_modules}[film]()
    pub = os.path.join(STUDIO, 'remotion', 'public', 'audio'); os.makedirs(pub, exist_ok=True)
    reports = {}
    for name, shots in edl.items():
        if only and name != only: continue
        stems, cue, total = build(shots, modules, extra_sfx, extra_amb)
        mixed, st = mix_and_master(stems, total)
        oname = OUTNAME.get(film, {}).get(name, f'{film}_{name}')
        sf.write(os.path.join(pub, oname + '.wav'), mixed)
        sd = os.path.join(HERE, 'out', oname); os.makedirs(sd, exist_ok=True)
        for k, v in st.items(): sf.write(os.path.join(sd, k + '.wav'), v)
        rep = mst.report(mixed); rep['duration'] = round(total, 3)
        reports[oname] = rep
        json.dump({'report': rep, 'cues': cue}, open(os.path.join(sd, 'cue_sheet.json'), 'w'), indent=1)
        print(oname, rep, flush=True)
    return reports


if __name__ == '__main__':
    run(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else None)
