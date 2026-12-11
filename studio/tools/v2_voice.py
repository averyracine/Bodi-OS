"""Scratch narration for review (Kokoro TTS, local ONNX model in studio/tts/, downloaded from the kokoro-onnx GitHub
release). Clearly a placeholder: the films show "Scratch AI voice" on screen while this voice is in the mix.

  python3 tools/v2_voice.py NAM2 ACC2        # synth every line, measure it, re-time the cut, assemble the VO stem
  V2_VO_DIR=recordings/PRE python3 tools/v2_voice.py PRE
      # use real recordings instead: one file per numbered line (1.m4a, 02.wav, line_3.mp3 … any audio type;
      # the first number in the name is the line number from docs/v2/05_PRE_SCRIPT.md). Each take is polished by
      # tools/voice_polish.py, trimmed, measured, and the cut re-times to it. Missing lines fall back to the scratch voice.

Steps per film:
  1. synthesise each script line (Line.say if given, else Line.text) to tts/out/<FILM>/NN.wav, trimmed of silence
  2. write remotion/src/v2/<film>/measured.ts {text: seconds}, so timeline() cuts to the voice
  3. re-export timeline/v2/<FILM>.timeline.json
  4. place each line at its timed start -> tts/out/<FILM>/vo.wav (48 kHz), for audio/v2.py --vo
"""
import json
import os
import subprocess
import sys

import numpy as np
import soundfile as sf
from scipy.signal import resample_poly

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TTS = os.path.join(ROOT, 'tts')
VOICE = os.environ.get('V2_VOICE', 'am_michael')
SPEEDS = {'NAM2': 0.86, 'ACC2': 0.80, 'PRE': 0.86}  # per film: the origin film's short lines read fast otherwise
DIR = {'NAM2': 'nam2', 'ACC2': 'acc2', 'PRE': 'pre'}


def export():
    subprocess.run(['node', '--experimental-strip-types', '--no-warnings', 'remotion/scripts/v2timeline.mjs', 'timeline/v2'],
                   cwd=ROOT, check=True, stdout=subprocess.DEVNULL)


def trim(x, sr, thr=0.012, max_pause=0.32):
    """Trim edges, and shorten any internal pause longer than max_pause (the model pauses ~0.6 s at full stops)."""
    a = np.abs(x); idx = np.where(a > thr)[0]
    if not len(idx): return x
    pad = int(0.03 * sr)
    x = x[max(0, idx[0] - pad): idx[-1] + pad]
    w = int(0.01 * sr); n = len(x) // w
    quiet = np.array([np.abs(x[j * w:(j + 1) * w]).max() < thr for j in range(n)])
    keep = np.ones(len(x), bool); j = 0; lim = int(max_pause / 0.01)
    while j < n:
        if quiet[j]:
            e = j
            while e < n and quiet[e]: e += 1
            if e - j > lim:  # drop the middle of the pause, keep its edges
                cut0 = (j + lim // 2) * w; cut1 = (e - lim // 2) * w
                keep[cut0:cut1] = False
            j = e
        else: j += 1
    return x[keep]


def recorded(i):
    """Polished 48 kHz mono take for line i (0-based) from $V2_VO_DIR, or None."""
    import re, tempfile
    d = os.environ.get('V2_VO_DIR')
    if not d: return None
    for f in sorted(os.listdir(d)):
        m = re.search(r'(\d+)', f)
        if m and int(m.group(1)) == i + 1:
            out = os.path.join(tempfile.mkdtemp(), 'p.wav')
            subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'voice_polish.py'), os.path.join(d, f), out], check=True, stdout=subprocess.DEVNULL)
            y, sr = sf.read(out, dtype='float32')
            return trim(y if y.ndim == 1 else y.mean(1), sr, thr=0.02, max_pause=0.6)
    return None


def main(films):
    from kokoro_onnx import Kokoro
    k = Kokoro(os.path.join(TTS, 'kokoro-v1.0.onnx'), os.path.join(TTS, 'voices-v1.0.bin'))
    export()
    for film in films:
        tl = json.load(open(os.path.join(ROOT, 'timeline', 'v2', f'{film}.timeline.json')))
        od = os.path.join(TTS, 'out', film); os.makedirs(od, exist_ok=True)
        measured, clips = {}, []
        for i, l in enumerate(tl['lines']):
            y = recorded(i)
            if y is None:
                s, sr = k.create(l.get('say') or l['text'], voice=VOICE, speed=SPEEDS[film], lang='en-us')
                s = trim(np.asarray(s, np.float32), sr)
                y = resample_poly(s, 2, 1) if sr == 24000 else s   # -> 48 kHz
            sf.write(os.path.join(od, f'{i:02}.wav'), y, 48000)
            measured[l['text']] = round(len(y) / 48000, 3)
            clips.append(y)
            print(film, i, measured[l['text']], 's', round(len((l.get('say') or l['text']).split()) / (len(y) / 48000) * 60), 'wpm', flush=True)
        with open(os.path.join(ROOT, 'remotion', 'src', 'v2', DIR[film], 'measured.ts'), 'w') as f:
            f.write(f'/** Scratch-voice line lengths (Kokoro {VOICE}, speed {SPEEDS[film]}), written by tools/v2_voice.py. */\n')
            f.write('export const MEASURED: Record<string, number> = ' + json.dumps(measured, indent=1, ensure_ascii=False) + ';\n')
        export()
        tl = json.load(open(os.path.join(ROOT, 'timeline', 'v2', f'{film}.timeline.json')))
        vo = np.zeros(int((tl['total'] + 0.5) * 48000), np.float32)
        for l, y in zip(tl['lines'], clips):
            a = int(l['start'] * 48000); vo[a:a + len(y)] += y[: len(vo) - a]
        sf.write(os.path.join(od, 'vo.wav'), np.stack([vo, vo], 1), 48000)
        words = sum(len((l.get('say') or l['text']).split()) for l in tl['lines'])
        speech = sum(measured.values())
        print(f'{film}: total {tl["total"]:.2f} s, speech {speech:.1f} s, {words / speech * 60:.0f} wpm while speaking', flush=True)


if __name__ == '__main__':
    main(sys.argv[1:] or ['NAM2', 'ACC2'])
