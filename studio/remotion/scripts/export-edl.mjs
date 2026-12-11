// Dumps every film's EDLs to ../timeline/<film>.edl.json for the audio engine.
import {build} from 'esbuild';
import {writeFileSync} from 'node:fs';
const films = {nam: 'src/films/nam/edl.ts', accident: 'src/films/accident/edl.ts'};
for (const [id, entry] of Object.entries(films)) {
  try {
    const r = await build({entryPoints: [entry], bundle: true, format: 'esm', write: false, platform: 'node'});
    const m = await import('data:text/javascript;base64,' + Buffer.from(r.outputFiles[0].text).toString('base64'));
    const out = {};
    for (const [k, v] of Object.entries(m)) {
      if (Array.isArray(v)) out[k] = v;
      else if (typeof v === 'function') for (const h of ['A', 'B', 'C', 'D']) out[`${k}_${h}`] = v(h);
    }
    writeFileSync(`../timeline/${id}.edl.json`, JSON.stringify(out, null, 1));
    console.log(id, Object.keys(out).join(' '));
  } catch (e) { console.log('skip', id, e.message.split('\n')[0]); }
}
