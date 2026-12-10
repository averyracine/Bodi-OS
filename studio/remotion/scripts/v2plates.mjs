// V2: render the clinical-room plates once at full resolution (the V2 films composite them in 2D),
// and cut the reused road shot from the V1 textless master. usage: node scripts/v2plates.mjs
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const out = path.join(root, 'public/v2'); fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const chromiumOptions = {gl: 'swangle'};
for (const a of (process.env.ASPECTS ?? '16x9,9x16').split(',')) for (const s of (process.env.SHOTS ?? 'empty,device,close').split(',')) {
  const id = `V2-Test-${s}-${a}`;
  const composition = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions});
  const f = path.join(out, `room_${s}_${a}.jpg`);
  await renderStill({envVariables: {REMOTION_GL_SCALE: '1'}, serveUrl, composition, frame: 0, output: f, imageFormat: 'jpeg', jpegQuality: 93, scale: 1, browserExecutable, chromiumOptions, timeoutInMilliseconds: 600000});
  console.log('plate', f);
}
if (!process.env.SHOTS) for (const a of ['16x9', '9x16']) {
  const src = path.join(root, `../renders/work/ACC-Master-${a}-Textless.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', '0.6', '-t', '6.4', '-i', src, '-an', '-c:v', 'libx264', '-crf', '16', '-pix_fmt', 'yuv420p', path.join(out, `road_${a}.mp4`)]);
  console.log('road', a);
}
