#!/usr/bin/env python3
"""On-screen text as SRT, cut-aware. Cues are authored in scene-local seconds (mirroring the scene components)
and mapped through each edit's EDL, exactly like the audio engine. Legal lines are burned into every version and
are not repeated here.

  python3 tools/captions.py        # writes renders/<film>/<edit>.srt for every edit of both films
"""
import json
import os

STUDIO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

NAM = {
    'lightOn': [(1.35, 3.55, "A machine doesn't build a business.")],
    'hookRoom': [(0.9, 3.7, 'Every practice has a room like this.')],
    'hookPrice': [(0.4, 3.8, '$12,000. Illustrative price, comprehensive fat transfer.'), (1.9, 3.8, 'From a room you already have.')],
    'schedule': [(2.2, 4.6, 'Empty rooms still cost money.')],
    'overhead': [(0.6, 2.3, 'Costs keep climbing.'), (2.3, 4.85, "Costs keep climbing. Revenue doesn't.")],
    'lateNight': [(1.0, 2.35, 'Another device?'), (2.35, 3.7, 'Another vendor?'), (3.7, 5.9, 'Another learning curve?')],
    'covered': [(0.4, 2.6, 'Buying equipment is easy.'), (3.0, 4.0, "Building a service line isn't.")],
    'reveal': [(2.4, 3.9, 'FunSculpting'), (3.9, 7.6, 'FunSculpting. One platform. Multiple clinical applications.')],
    'amplitude': [(1.8, 5.6, 'Engineered around one motion.')],
    'economics': [(0.3, 7.6, 'One room. Several high-ticket, cash-pay services.')],
    'revisited': [(0.8, 3.1, "We didn't just build a machine."), (3.4, 5.75, 'We built the business around it.')],
    'endCard': [(1.3, 6.0, 'Book a Practice Growth Call · funsculpting.com')],
}


def nam_cues(scene, props):
    if scene == 'system':
        mode = props.get('mode', 'full')
        if mode == 'full':
            return [(0.7, 3.9, 'But the machine was never the point.'),
                    (4.75, 13.8, 'Technology · Provider training · Staff training · Marketing · Patient acquisition · Launch support'),
                    (13.8, 14.6, 'A complete service line.')]
        step = 0.34 if mode == 'flash' else 0.62
        ring = 0.25 + 6 * step
        return [(0.4, ring + 0.1, 'Technology · Provider training · Staff training · Marketing · Patient acquisition · Launch support'),
                (ring + 0.1, 99, 'A complete service line.')]
    return NAM.get(scene, [])


ACC = {
    'road': [(1.0, 4.6, 'The Autobahn.'), (8.05, 9.0, 'A crash.')],
    'embankment': [(0.6, 3.2, 'The car went off the road, beneath an embankment.'), (3.6, 5.0, 'His arm was badly injured.'),
                   (5.0, 7.4, 'His arm was badly injured. He could barely move his hand.')],
    'tray': [(1.0, 3.9, 'He was a dermatologist.'), (4.3, 7.6, 'His practice depended on that hand.')],
    'before': [(0.9, 3.6, 'Procedures like this meant a surgery center.'), (3.6, 5.9, 'IV or general sedation.'),
               (5.9, 9.4, 'A technique that left physicians exhausted.')],
    'question': [(0.8, 2.6, 'He went to engineers with a question:'), (2.6, 7.5, 'Could a machine do what his hand used to do?')],
    'iterations': [(0.6, 3.4, 'They came back several times.'), (3.9, 6.7, 'Mechanized ideas. Powered designs.'),
                   (7.3, 10.6, 'None of them did the job.')],
    'signal': [(2.6, 5.0, 'Amplitude.')],
    'motion': [(0.8, 4.4, 'A back-and-forth motion that creates a whipping effect at the tip of the cannula.'),
               (4.9, 8.6, 'Through a tiny incision, the tissue flowed out gently.')],
    'necessity': [(0.9, 7.4, 'Necessity is the mother of invention.')],
    'deviceNow': [(1.0, 9.4, 'What once required IV or general sedation can now be performed under local anesthesia.')],
    'exists': [(0.4, 3.3, "That's why FunSculpting exists.")],
    'end': [(1.3, 7.0, 'Book a Practice Growth Call · funsculpting.com')],
}


def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'


def srt(shots, cue_fn):
    out, start = [], 0.0
    for s in shots:
        i0, d = s.get('in', 0.0), s['dur']
        for a, b, text in cue_fn(s['scene'], s.get('props') or {}):
            a2, b2 = max(a, i0), min(b, i0 + d)
            if b2 - a2 < 0.25: continue
            out.append((start + a2 - i0, start + b2 - i0, text))
        start += d
    return ''.join(f'{i + 1}\n{ts(a)} --> {ts(b)}\n{t}\n\n' for i, (a, b, t) in enumerate(out))


NAMES = {'nam': {'master': 'NAM-Master', 'cut15': 'NAM-15', **{f'cut30_{h}': f'NAM-30-Hook{h}' for h in 'ABCD'}},
         'accident': {'master': 'ACC-Master', 'cut30': 'ACC-30'}}

if __name__ == '__main__':
    for film, fn in (('nam', nam_cues), ('accident', lambda sc, p: ACC.get(sc, []))):
        edl = json.load(open(os.path.join(STUDIO, 'timeline', f'{film}.edl.json')))
        d = os.path.join(STUDIO, 'renders', film); os.makedirs(d, exist_ok=True)
        for name, shots in edl.items():
            path = os.path.join(d, NAMES[film][name] + '.srt')
            open(path, 'w').write(srt(shots, fn))
            print(path)
