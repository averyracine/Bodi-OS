// V2: print and export the narration timeline (beats, lines) for both films.
// usage: node --experimental-strip-types scripts/v2timeline.mjs [outDir]
import fs from 'node:fs';
import path from 'node:path';
import {timeline} from '../src/v2/timing.ts';
import * as NAM from '../src/v2/nam2/script.ts';
import * as ACC from '../src/v2/acc2/script.ts';
import * as PRE from '../src/v2/pre/script.ts';
const out = process.argv[2];
const fmt = (s) => s.toFixed(2).padStart(6);
for (const [name, mod] of [['NAM2', NAM], ['ACC2', ACC], ['PRE', PRE]]) {
  const t = timeline(mod.BEATS);
  const words = t.lines.reduce((n, l) => n + l.text.split(/\s+/).length, 0);
  console.log(`\n${name}: ${t.total.toFixed(2)} s, ${words} words, ${(words / t.total * 60).toFixed(0)} wpm overall`);
  for (const b of t.beats) console.log(`  [${fmt(b.start)} +${b.dur.toFixed(2)}] ${b.id}`);
  for (const l of t.lines) console.log(`    ${fmt(l.start)}-${fmt(l.end)}  ${l.text}`);
  if (out) { fs.mkdirSync(out, {recursive: true}); fs.writeFileSync(path.join(out, `${name}.timeline.json`), JSON.stringify(t, null, 1)); }
}
