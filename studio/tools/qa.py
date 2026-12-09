#!/usr/bin/env python3
"""Automated technical QA for a rendered deliverable.

  python3 tools/qa.py renders/nam/NAM-Master-16x9.mp4 [more.mp4 ...]

Per file: container/stream facts, EBU R128 loudness + true peak, black-frame and frozen-frame detection, detected
cuts, and a labelled contact sheet (<file>_qa.jpg). Writes <file>_qa.json and prints a one-line verdict.
Thresholds: -14 LUFS +/-1, true peak <= -1.0 dBTP, no black runs > 0.5 s except intended (listed in ALLOW_BLACK),
no frozen runs > 2.5 s, A/V durations within 1 frame.
"""
import json
import os
import re
import subprocess
import sys

ALLOW_BLACK = {  # intended blacks (seconds) by edit prefix: the cut to black after the crash, letterbox pauses
    'ACC-Master': [(7.5, 10.5)], 'ACC-30': [(7.5, 10.5)],
}


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(f):
    j = json.loads(run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', f]).stdout)
    v = next(s for s in j['streams'] if s['codec_type'] == 'video')
    a = next((s for s in j['streams'] if s['codec_type'] == 'audio'), None)
    return {'w': v['width'], 'h': v['height'], 'fps': v['r_frame_rate'], 'vcodec': v['codec_name'], 'pix_fmt': v['pix_fmt'],
            'vdur': float(v.get('duration', 0)), 'adur': float(a['duration']) if a else None,
            'acodec': a['codec_name'] if a else None, 'size_mb': round(int(j['format']['size']) / 1e6, 1)}


def loudness(f):
    e = run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
    tail = e[e.rfind('Summary:'):]
    g = lambda k: float(re.search(k + r':\s+(-?[\d.]+)', tail).group(1))
    return {'lufs_i': g('I'), 'lra': g('LRA'), 'true_peak': g('Peak')}


def detect(f):
    e = run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-vf', 'blackdetect=d=0.3:pix_th=0.06,freezedetect=n=0.002:d=2.5,'
             'select=gt(scene\\,0.32),showinfo', '-an', '-f', 'null', '-']).stderr
    blacks = [(float(a), float(b)) for a, b in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', e)]
    freezes = [float(x) for x in re.findall(r'freeze_start: ([\d.]+)', e)]
    cuts = [round(float(x), 2) for x in re.findall(r'pts_time:([\d.]+)', e)]
    return blacks, freezes, cuts


def sheet(f, dur, n=15):
    out = os.path.splitext(f)[0] + '_qa.jpg'
    ts = [dur * (i + 0.5) / n for i in range(n)]
    tmp = []
    for i, t in enumerate(ts):
        p = f'/tmp/_qa_{os.getpid()}_{i}.jpg'
        run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf',
             f"scale=-2:360,drawtext=text='{t:.1f}s':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.5", p])
        tmp.append(p)
    cols = 5
    rows = (n + cols - 1) // cols
    inputs = sum((['-i', p] for p in tmp), [])
    layout = '|'.join(('+'.join(['w0'] * (i % cols)) or '0') + '_' + ('+'.join(['h0'] * (i // cols)) or '0') for i in range(n))
    run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', f'xstack=inputs={n}:layout={layout}', out])
    for p in tmp: os.remove(p)
    return out


def qa(f):
    info = probe(f)
    dur = info['vdur']
    loud = loudness(f) if info['acodec'] else None
    blacks, freezes, cuts = detect(f)
    name = os.path.basename(f)
    allow = next((v for k, v in ALLOW_BLACK.items() if name.startswith(k)), [])
    bad_black = [b for b in blacks if (b[1] - b[0]) > 0.5 and not any(a <= b[0] and b[1] <= z for a, z in allow)
                 and not (b[0] < 0.05) and not (b[1] > dur - 0.6)]
    issues = []
    if loud:
        if abs(loud['lufs_i'] + 14) > 1: issues.append(f"loudness {loud['lufs_i']} LUFS")
        if loud['true_peak'] > -1.0: issues.append(f"true peak {loud['true_peak']} dBTP")
    else:
        issues.append('no audio')
    if bad_black: issues.append(f'unexpected black {bad_black}')
    if freezes: issues.append(f'frozen frames at {freezes}')
    if info['adur'] and abs(info['adur'] - dur) > 1 / 30 + 0.03: issues.append(f"A/V duration {info['adur']:.3f} vs {dur:.3f}")
    rep = {'file': name, **info, 'loudness': loud, 'blacks': blacks, 'freezes': freezes, 'cuts': cuts, 'issues': issues,
           'sheet': sheet(f, dur)}
    json.dump(rep, open(os.path.splitext(f)[0] + '_qa.json', 'w'), indent=1)
    verdict = 'PASS' if not issues else 'CHECK: ' + '; '.join(issues)
    print(f"{name}: {info['w']}x{info['h']} {dur:.2f}s {info['size_mb']}MB | "
          f"{loud['lufs_i'] if loud else '-'} LUFS, TP {loud['true_peak'] if loud else '-'}, LRA {loud['lra'] if loud else '-'} | "
          f"{len(cuts)} cuts | {verdict}")
    return rep


if __name__ == '__main__':
    for f in sys.argv[1:]:
        qa(f)
