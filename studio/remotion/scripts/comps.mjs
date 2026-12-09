// Prints {compositionId: {frames, w, h}} as JSON (used by tools/render.py).
import {bundle} from '@remotion/bundler';
import {getCompositions} from '@remotion/renderer';
import path from 'node:path';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const comps = await getCompositions(serveUrl, {browserExecutable: '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell'});
console.log('JSON' + JSON.stringify(Object.fromEntries(comps.map((c) => [c.id, {frames: c.durationInFrames, w: c.width, h: c.height}]))));
process.exit(0);
