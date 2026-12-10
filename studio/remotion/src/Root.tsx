import React from 'react';
import {Composition, Still} from 'remotion';
import {Thumb} from './Thumbs';
import {loadFonts} from './lib/fonts';
import {Edit, editDuration, Shot, REGISTRY} from './lib/Edit';
import type {Layer} from './lib/Type';
import * as NAM from './films/nam/edits';
import * as ACC from './films/accident/edits';
import {V2Compositions} from './v2/compositions';
loadFonts();
REGISTRY.nam = NAM.registry;
REGISTRY.accident = ACC.registry;

const FPS = 30;
type Fmt = {id: string; w: number; h: number};
const H = {id: '16x9', w: 1920, h: 1080}, V = {id: '9x16', w: 1080, h: 1920};

const one = (id: string, shots: Shot[], film: string, f: Fmt, audio: string, layer: Layer) => (
  <Composition key={id} id={id} component={Edit as any} durationInFrames={Math.round(editDuration(shots) * FPS)} fps={FPS} width={f.w} height={f.h}
    defaultProps={{shots, film, layer, audio}} />
);
/** Every edit gets three compositions: <id> (final), <id>-Textless (clean picture), <id>-TextLayer (type on alpha). */
const comp = (id: string, shots: Shot[], film: string, f: Fmt, audio: string) => [
  one(id, shots, film, f, audio, 'all'), one(`${id}-Textless`, shots, film, f, audio, 'picture'), one(`${id}-TextLayer`, shots, film, f, audio, 'text'),
];

export const Root = () => (
  <>
    {[H, V].map((f) => comp(`NAM-Master-${f.id}`, NAM.master, 'nam', f, 'audio/nam_master.wav'))}
    {Object.keys(NAM.hooks).map((k) => [H, V].map((f) => comp(`NAM-30-Hook${k}-${f.id}`, NAM.cut30(k), 'nam', f, `audio/nam_30_${k}.wav`)))}
    {[H, V].map((f) => comp(`NAM-15-${f.id}`, NAM.cut15, 'nam', f, 'audio/nam_15.wav'))}
    {[H, V].map((f) => comp(`ACC-Master-${f.id}`, ACC.master, 'accident', f, 'audio/acc_master.wav'))}
    {[H, V].map((f) => comp(`ACC-30-${f.id}`, ACC.cut30, 'accident', f, 'audio/acc_30.wav'))}
    {[H, V].flatMap((f) => [
      ['NAM-A', {film: 'nam', scene: 'reveal', at: 6.6, title: 'Not another machine.', kicker: 'FunSculpting'}],
      ['NAM-B', {film: 'nam', scene: 'system', at: 14.4, title: 'The business around the machine.', kicker: 'FunSculpting', side: 'bottom'}],
      ['ACC-A', {film: 'accident', scene: 'signal', at: 4.6, title: 'The Accident', kicker: 'The FunSculpting origin story', serif: true}],
      ['ACC-B', {film: 'accident', scene: 'tray', at: 6.5, title: 'The Accident', kicker: 'The FunSculpting origin story', serif: true, side: 'bottom'}],
    ].map(([k, p]: any) => <Still key={`Thumb-${k}-${f.id}`} id={`Thumb-${k}-${f.id}`} component={Thumb as any} width={f.w} height={f.h} defaultProps={p} />))}
    <V2Compositions />
  </>
);
