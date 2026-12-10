import React from 'react';
import {AbsoluteFill, Composition} from 'remotion';
import {RoomV2} from './RoomV2';

/** V2 compositions are registered here (kept apart from V1 so V1 renders stay reproducible). */
const RoomTest: React.FC<{shot: 'empty' | 'device' | 'close'}> = ({shot}) => <AbsoluteFill><RoomV2 shot={shot} /></AbsoluteFill>;
export const V2Compositions: React.FC = () => (
  <>
    {(['16x9', '9x16'] as const).map((a) => (['empty', 'device', 'close'] as const).map((s) => (
      <Composition key={`${a}${s}`} id={`V2-Test-${s}-${a}`} component={RoomTest as any} durationInFrames={30} fps={30}
        width={a === '16x9' ? 1920 : 1080} height={a === '16x9' ? 1080 : 1920} defaultProps={{shot: s}} />
    )))}
  </>
);
