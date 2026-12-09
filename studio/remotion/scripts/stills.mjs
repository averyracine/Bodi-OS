// QA: bundle once, render chosen frames of a composition, then tile them into a labelled contact sheet.
// usage: node scripts/stills.mjs <compositionId> <outDir> <sec,sec,...> [scale]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import path from 'node:path';
import fs from 'node:fs';
const [id, out, secs, scale = '0.5'] = process.argv.slice(2);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.join(root, 'src/index.ts'), publicDir: path.join(root, 'public')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const chromiumOptions = {gl: 'swangle'};
const composition = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions});
const files = [];
for (const s of secs.split(',').map(Number)) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(s * composition.fps));
  const f = path.join(out, `${id}_${String(frame).padStart(5, '0')}.jpg`);
  await renderStill({envVariables: {REMOTION_GL_SCALE: process.env.REMOTION_GL_SCALE ?? '1'}, serveUrl, composition, frame, output: f, imageFormat: 'jpeg', jpegQuality: 88, scale: Number(scale), browserExecutable, chromiumOptions});
  files.push([f, s]);
  process.stdout.write(`${s}s `);
}
// labelled contact sheet via ffmpeg
const cols = composition.width > composition.height ? 3 : 5;
const args = [];
files.forEach(([f]) => args.push('-i', f));
const lab = files.map(([, s], i) => `[${i}:v]drawtext=text='${s}s':x=12:y=12:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`).join(';');
const rows = Math.ceil(files.length / cols);
const pad = Array.from({length: rows * cols - files.length});
const filt = lab + ';' + files.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${files.length}:layout=` +
  files.map((_, i) => { const c = i % cols, r = Math.floor(i / cols); return `${c ? Array.from({length: c}, () => 'w0').join('+') : '0'}_${r ? Array.from({length: r}, () => 'h0').join('+') : '0'}`; }).join('|') + ':fill=black[out]';
execFileSync('ffmpeg', ['-v', 'error', '-y', ...args, '-filter_complex', files.length > 1 ? filt : lab.replace('[v0]', '[out]'), '-map', '[out]', path.join(out, `${id}_sheet.jpg`)]);
console.log('\nsheet', path.join(out, `${id}_sheet.jpg`));
