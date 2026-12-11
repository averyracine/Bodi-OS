"""Polish a home-recorded narration: clean, even, warm, broadcast-level. Speech-safe (no pitch correction).

  python3 tools/voice_polish.py in.(m4a|wav|mp3) out.wav [--denoise 12] [--gate]

Chain (ffmpeg): mono 48 kHz -> high-pass 75 Hz (rumble, desk bumps) -> spectral denoise (room hiss, fans)
-> gentle de-reverb-ish low-mid cut (boxy room) -> presence lift (clarity) + air shelf -> de-esser
-> two-stage compression (level out loud/quiet words) -> loudness to -18 LUFS speech (the film mix
then sits the voice where audio/v2.py expects it) with a -2 dBTP ceiling. Prints before/after loudness.
"""
import argparse, json, subprocess, sys


def loud(path):
    r = subprocess.run(['ffmpeg', '-nostats', '-i', path, '-af', 'loudnorm=print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True)
    j = r.stderr[r.stderr.rfind('{'):r.stderr.rfind('}') + 1]
    return json.loads(j)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst')
    ap.add_argument('--denoise', type=float, default=14, help='noise reduction in dB (6 light … 20 heavy)')
    ap.add_argument('--gate', action='store_true', help='also gate breaths/room between phrases (noisy rooms only)')
    a = ap.parse_args()
    chain = [
        'aformat=channel_layouts=mono', 'aresample=48000',
        'highpass=f=75',
        f'afftdn=nr={a.denoise}:nf=-45:tn=1', f'afftdn=nr={a.denoise / 2}:nf=-50:tn=1',
        'agate=threshold=0.012:ratio=2:range=0.2:attack=8:release=250',  # soft expander: room tone stays down between phrases
        'equalizer=f=300:t=q:w=1.2:g=-3',      # boxy room
        'equalizer=f=3200:t=q:w=1.0:g=2.5',    # presence / intelligibility
        'highshelf=f=9000:g=1.5',              # air
        'deesser=i=0.45:f=0.5',
        'acompressor=threshold=-24dB:ratio=3:attack=8:release=120:makeup=4',
        'acompressor=threshold=-12dB:ratio=6:attack=2:release=60',
    ]
    if a.gate: chain.insert(5, 'agate=threshold=0.02:ratio=4:range=0.06:attack=5:release=180')
    pre = subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', a.src, '-af', ','.join(chain), '-c:a', 'pcm_f32le', a.dst + '.tmp.wav'])
    if pre.returncode: sys.exit('ffmpeg failed')
    m = loud(a.dst + '.tmp.wav')
    ln = (f"loudnorm=I=-18:TP=-2:LRA=7:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
          f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:linear=true")
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', a.dst + '.tmp.wav', '-af', ln, '-ar', '48000', '-c:a', 'pcm_s24le', a.dst], check=True)
    subprocess.run(['rm', '-f', a.dst + '.tmp.wav'])
    b, o = loud(a.src), loud(a.dst)
    print(f"in  {b['input_i']} LUFS, peak {b['input_tp']} dBTP\nout {o['input_i']} LUFS, peak {o['input_tp']} dBTP -> {a.dst}")


if __name__ == '__main__':
    main()
