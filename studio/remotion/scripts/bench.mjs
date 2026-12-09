// Per-frame render timing for a composition: node scripts/bench.mjs <compId> <frame,frame,...> [concurrency]
import {bundle} from '@remotion/bundler';
import {renderFrames, selectComposition} from '@remotion/renderer';
import path from 'node:path';
const [id, framesArg, conc = "1", nArg = "6"] = process.argv.slice(2); const N = Number(nArg);
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browserExecutable = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const comp = await selectComposition({serveUrl, id, browserExecutable, chromiumOptions: {gl: 'swangle'}});
for (const f of framesArg.split(',').map(Number)) {
  const t = Date.now();
  await renderFrames({composition: comp, serveUrl, browserExecutable, chromiumOptions: {gl: 'swangle'}, frameRange: [f, f + N - 1],
    outputDir: '/tmp/claude-0/s/001475418738/scratchpad/bench', imageFormat: 'jpeg', concurrency: Number(conc), onStart: () => {}, inputProps: comp.props});
  console.log(`frame ${f}: ${((Date.now() - t) / (N * 1000)).toFixed(2)} s/frame`);
}
process.exit(0);
