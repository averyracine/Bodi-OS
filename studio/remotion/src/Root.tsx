import React from 'react';
import {Composition} from 'remotion';
import {loadFonts} from './lib/fonts';
import {Edit, editDuration, Shot, REGISTRY} from './lib/Edit';
import * as NAM from './films/nam/edits';
loadFonts();
REGISTRY.nam = NAM.registry;

const FPS = 30;
type Fmt = {id: string; w: number; h: number};
const H = {id: '16x9', w: 1920, h: 1080}, V = {id: '9x16', w: 1080, h: 1920};

const comp = (id: string, shots: Shot[], film: string, f: Fmt, audio: string, showText = true) => (
  <Composition key={id} id={id} component={Edit as any} durationInFrames={Math.round(editDuration(shots) * FPS)} fps={FPS} width={f.w} height={f.h}
    defaultProps={{shots, film, showText, audio}} />
);

export const Root = () => (
  <>
    {[H, V].map((f) => comp(`NAM-Master-${f.id}`, NAM.master, 'nam', f, 'audio/nam_master.wav'))}
    {[H, V].map((f) => comp(`NAM-Master-${f.id}-Textless`, NAM.master, 'nam', f, 'audio/nam_master.wav', false))}
    {Object.keys(NAM.hooks).map((k) => [H, V].map((f) => comp(`NAM-30-Hook${k}-${f.id}`, NAM.cut30(k), 'nam', f, `audio/nam_30_${k}.wav`)))}
    {[H, V].map((f) => comp(`NAM-15-${f.id}`, NAM.cut15, 'nam', f, 'audio/nam_15.wav'))}
  </>
);
