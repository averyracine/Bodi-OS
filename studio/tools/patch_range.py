"""Re-render a frame range of a rendered picture and splice it back in place (frame-exact, re-encoded CRF 12).
usage: python3 tools/patch_range.py <Composition> <picture.mp4> <first> <last>"""
import os, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
import render as R
comp, m, a, b = sys.argv[1], os.path.abspath(sys.argv[2]), int(sys.argv[3]), int(sys.argv[4])
p = m + f'.patch_{a}_{b}.mp4'
R.picture(comp, p, frames=(a, b))
new = m + '.new.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', m, '-i', p, '-filter_complex',
                f'[0:v]trim=end_frame={a},setpts=PTS-STARTPTS[x];[1:v]setpts=PTS-STARTPTS[y];'
                f'[0:v]trim=start_frame={b + 1},setpts=PTS-STARTPTS[z];[x][y][z]concat=n=3:v=1[o]',
                '-map', '[o]', '-c:v', 'libx264', '-crf', '12', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30', new], check=True)
os.replace(new, m); os.remove(p)
R.log(f'patched {comp} [{a}-{b}] into {m}')
