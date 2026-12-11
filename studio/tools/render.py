#!/usr/bin/env python3
"""Studio render orchestrator.

Why it exists: in this environment WebGL runs on SwiftShader inside ONE single-threaded GPU process per browser,
so Remotion's --concurrency barely helps. We split frame ranges across separate render processes (one browser and
GPU process each), render the 3D picture only once per aspect (textless), render type as a DOM-only alpha layer,
and assemble cutdowns from the master picture wherever a shot matches it frame-for-frame.

  python3 tools/render.py film nam            # everything for Film One
  python3 tools/render.py picture NAM-Master-16x9-Textless renders/work/x.mp4
"""
import json
import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor

STUDIO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RM = os.path.join(STUDIO, 'remotion')
OUT = os.path.join(STUDIO, 'renders')
WORK = os.path.join(OUT, 'work')
FPS = 30
WORKERS = int(os.environ.get('WORKERS', '4'))
GL_SCALE = os.environ.get('GL_SCALE', '0.67')
COMPS = json.load(open(os.path.join(STUDIO, 'timeline', 'compositions.json')))


def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)


def sh(cmd, env=None, cwd=RM, timeout=None):
    # own process group so a hung headless browser can be killed with its children
    p = subprocess.Popen(cmd, cwd=cwd, env={**os.environ, **(env or {})}, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                         text=True, start_new_session=True)
    try:
        out, err = p.communicate(timeout=timeout)
    except subprocess.TimeoutExpired:
        os.killpg(p.pid, 9); p.communicate()
        raise TimeoutError(f'{cmd[:4]} stalled after {timeout}s')
    r = subprocess.CompletedProcess(cmd, p.returncode, out, err)
    if r.returncode:
        raise RuntimeError(f'{cmd[:4]} failed:\n{r.stdout[-2000:]}\n{r.stderr[-2000:]}')
    return r


def picture(comp, out, frames=None, workers=WORKERS):
    """Render a composition's picture (no audio) to H.264 CRF 12 mezzanine, split across processes."""
    if os.path.exists(out): log('exists', out); return out
    a, b = frames or (0, COMPS[comp]['frames'] - 1)
    n = b - a + 1
    k = max(1, min(workers, n // 24))
    edges = [a + round(i * n / k) for i in range(k + 1)]
    parts = [f'{out}.part{i}.mp4' for i in range(k)]
    t0 = time.time()
    log(f'picture {comp} [{a}-{b}] in {k} chunks')

    def job(i):
        if os.path.exists(parts[i]): return
        tmp = parts[i] + '.tmp.mp4'
        cmd = ['npx', 'remotion', 'render', comp, tmp, f'--frames={edges[i]}-{edges[i + 1] - 1}', '--codec=h264', '--crf=12',
               '--muted', '--concurrency=1', '--gl=swangle', '--timeout=180000', '--log=error']
        # watchdog: SwiftShader occasionally deadlocks a browser (0% CPU forever); kill and retry the chunk
        limit = 300 + 8 * (edges[i + 1] - edges[i])
        for attempt in range(3):
            try:
                sh(cmd, env={'REMOTION_GL_SCALE': GL_SCALE}, timeout=limit); break
            except TimeoutError as e:
                log(f'chunk {i} of {comp}: {e}; retry {attempt + 1}')
                if os.path.exists(tmp): os.remove(tmp)
        else:
            raise RuntimeError(f'chunk {i} of {comp} stalled 3 times')
        os.replace(tmp, parts[i])

    with ThreadPoolExecutor(k) as ex:
        list(ex.map(job, range(k)))
    lst = out + '.txt'
    open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
    sh(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out])
    for p in parts: os.remove(p)
    os.remove(lst)
    log(f'done {comp}: {n} frames in {time.time() - t0:.0f}s ({(time.time() - t0) / n:.2f} s/frame)')
    return out


def textlayer(comp, out):
    """Type-only layer on alpha (ProRes 4444). No WebGL, so normal concurrency works."""
    if os.path.exists(out): return out
    sh(['npx', 'remotion', 'render', comp, out, '--codec=prores', '--prores-profile=4444', '--pixel-format=yuva444p10le',
        '--image-format=png', '--muted', '--concurrency=4', '--log=error'])
    log('text', comp)
    return out


def assemble(film, name, shots, aspect, master_pic, unique_comp):
    """Build a cut's textless picture from master frames + freshly rendered unique shots."""
    edl = json.load(open(os.path.join(STUDIO, 'timeline', f'{film}.edl.json')))
    starts, t = {}, 0.0
    for s in edl['master']:
        starts[s['scene']] = (round(t * FPS), s); t += s['dur']
    segs, at = [], 0
    for s in shots:
        d = round(s['dur'] * FPS); i0 = round(s.get('in', 0) * FPS)
        props = {k: v for k, v in (s.get('props') or {}).items() if k != 'cut'}
        m = starts.get(s['scene'])
        if m and not props and not (m[1].get('props')) and i0 + d <= round(m[1]['dur'] * FPS):
            segs.append((master_pic, m[0] + i0, d))
        else:
            seg = os.path.join(WORK, f'{unique_comp}_{at}.mp4')
            picture(unique_comp, seg, (at, at + d - 1))
            segs.append((seg, 0, d))
        at += d
    out = os.path.join(WORK, f'{unique_comp}.mp4')
    if os.path.exists(out): return out
    inputs, filt = [], []
    for i, (src, a, d) in enumerate(segs):
        inputs += ['-i', src]
        filt.append(f'[{i}:v]trim=start_frame={a}:end_frame={a + d},setpts=PTS-STARTPTS[v{i}]')
    filt.append(''.join(f'[v{i}]' for i in range(len(segs))) + f'concat=n={len(segs)}:v=1:a=0[v]')
    sh(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(filt), '-map', '[v]',
        '-c:v', 'libx264', '-crf', '12', '-preset', 'medium', '-pix_fmt', 'yuv420p', out])
    log('assembled', out)
    return out


def finish(pic, text, audio, out, crf=16):
    """Final deliverable: picture (+ optional type layer) + audio, H.264 High, AAC 320k, faststart."""
    inputs = ['-i', pic] + (['-i', text] if text else []) + ['-i', audio]
    if text:
        fc = ['-filter_complex', '[0:v][1:v]overlay=format=auto,format=yuv420p[v]', '-map', '[v]', '-map', '2:a']
    else:
        fc = ['-map', '0:v', '-map', '1:a']
    sh(['ffmpeg', '-y', '-loglevel', 'error', *inputs, *fc, '-c:v', 'libx264', '-crf', str(crf), '-preset', 'slow',
        '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
        '-c:a', 'aac', '-b:a', '320k', '-shortest', '-movflags', '+faststart', out])
    log('final', out)


AUDIO = {'accident': {'master': 'acc_master', 'cut30': 'acc_30'}, 'nam': {'master': 'nam_master', 'cut15': 'nam_15', **{f'cut30_{h}': f'nam_30_{h}' for h in 'ABCD'}}}
COMP = {'accident': {'master': 'ACC-Master', 'cut30': 'ACC-30'}, 'nam': {'master': 'NAM-Master', 'cut15': 'NAM-15', **{f'cut30_{h}': f'NAM-30-Hook{h}' for h in 'ABCD'}}}


def film(fid, aspects=('16x9', '9x16'), only=None):
    os.makedirs(WORK, exist_ok=True)
    edl = json.load(open(os.path.join(STUDIO, 'timeline', f'{fid}.edl.json')))
    order = ['master'] + [k for k in edl if k != 'master']
    for aspect in aspects:
        mpic = picture(f'{COMP[fid]["master"]}-{aspect}-Textless', os.path.join(WORK, f'{COMP[fid]["master"]}-{aspect}-Textless.mp4'))
        for name in order:
            if only and name not in only: continue
            base = f'{COMP[fid][name]}-{aspect}'
            pic = mpic if name == 'master' else assemble(fid, name, edl[name], aspect, mpic, f'{base}-Textless')
            txt = textlayer(f'{base}-TextLayer', os.path.join(WORK, f'{base}-TextLayer.mov'))
            wav = os.path.join(RM, 'public', 'audio', AUDIO[fid][name] + '.wav')
            d = os.path.join(OUT, fid); os.makedirs(d, exist_ok=True)
            finish(pic, txt, wav, os.path.join(d, f'{base}.mp4'))
            finish(pic, None, wav, os.path.join(d, f'{base}-Clean.mp4'))


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'film': film(sys.argv[2], tuple(sys.argv[3].split(',')) if len(sys.argv) > 3 else ('16x9', '9x16'))
    elif cmd == 'picture': picture(sys.argv[2], sys.argv[3])
    elif cmd == 'text': textlayer(sys.argv[2], sys.argv[3])
