import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {RoomV2} from './RoomV2';
import {V2Film, V2_REGISTRY, v2Duration} from './kit';
import * as NAM2 from './nam2/script';
import * as ACC2 from './acc2/script';
import {NAM2_SCENES} from './nam2/scenes';
import {ACC2_SCENES} from './acc2/scenes';
import * as PRE from './pre/script';
import {PRE_SCENES} from './pre/scenes';

V2_REGISTRY.NAM2 = {beats: NAM2.BEATS, scenes: NAM2_SCENES as any};
V2_REGISTRY.ACC2 = {beats: ACC2.BEATS, scenes: ACC2_SCENES as any};
V2_REGISTRY.PRE = {beats: PRE.BEATS, scenes: PRE_SCENES as any};

/** V2 compositions are registered here, apart from V1, so V1 renders stay reproducible.
 *  <Film>-<aspect> = captioned; -Clean = no captions; -Captions = captions only (alpha). */
const RoomTest: React.FC<{shot: 'empty' | 'device' | 'close'}> = ({shot}) => <AbsoluteFill><RoomV2 shot={shot} /></AbsoluteFill>;
const AR = [['16x9', 1920, 1080], ['9x16', 1080, 1920]] as const;
export const V2Compositions: React.FC = () => (
  <>
    {AR.map(([a, w, h]) => (['empty', 'device', 'close'] as const).map((s) => (
      <Composition key={`${a}${s}`} id={`V2-Test-${s}-${a}`} component={RoomTest as any} durationInFrames={30} fps={30} width={w} height={h} defaultProps={{shot: s}} />
    )))}
    {(['NAM2', 'ACC2', 'PRE'] as const).map((film) => AR.map(([a, w, h]) => ([['', 'all'], ['-Clean', 'picture'], ['-Captions', 'text']] as const).map(([suf, layer]) => (
      <Composition key={`${film}${a}${suf}`} id={`${film}-Master-${a}${suf}`} component={V2Film as any} fps={30} width={w} height={h}
        durationInFrames={Math.round(v2Duration(film) * 30)} defaultProps={{film, layer, audio: `audio/v2/${film}_mix.wav`}} />
    ))))}
  </>
);
