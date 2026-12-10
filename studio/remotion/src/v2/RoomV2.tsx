import React from 'react';
import {useVideoConfig} from 'remotion';
import {TreatmentRoom} from '../lib/three/TreatmentRoom';
import {Cam, Stage, useTex} from '../lib/three/Stage';

/**
 * The V2 treatment room: bright clinical daylight. Separate camera setups for 16:9 and 9:16.
 * shot: 'empty' wide room with nothing in it, 'device' the real device beside the bed, 'close' tighter on the device.
 * push 0..1 animates a slow dolly.
 */
export const RoomV2: React.FC<{shot: 'empty' | 'device' | 'close'; push?: number; light?: number}> = ({shot, push = 0, light = 1}) => {
  const {width, height} = useVideoConfig();
  const v = height > width;
  const tex = useTex('img/device_plate.png');
  let cam: Cam;
  if (shot === 'empty') {
    cam = v ? {pos: [0.15, 1.25, 3.4 - push * 0.5], target: [-0.2, 0.95, -1.8], fov: 52}
            : {pos: [-0.2, 1.25, 3.0 - push * 0.55], target: [0.1, 0.95, -1.8], fov: 38};
  } else if (shot === 'device') {
    cam = v ? {pos: [0.6, 1.2, 1.6 - push * 0.35], target: [0.55, 0.78, -1.9], fov: 46}
            : {pos: [-0.35, 1.22, 1.9 - push * 0.4], target: [0.4, 0.8, -1.9], fov: 36};
  } else {
    cam = v ? {pos: [0.85, 1.05, 0.55 - push * 0.2], target: [0.95, 0.72, -1.95], fov: 44}
            : {pos: [0.35, 1.1, 0.55 - push * 0.25], target: [0.9, 0.74, -1.95], fov: 36};
  }
  return (
    <Stage cam={cam} env={0.35 * light} background="#f2f0ec" bloom={0.12} focus={shot === 'empty' ? 4.6 : shot === 'device' ? 3.6 : 2.5}
      focusRange={2.2} bokeh={2.2} aoRadius={0.5}>
      <TreatmentRoom cold={0} warm={0} clinical={light} covered={false} empty={shot === 'empty'} deviceTex={tex} deviceLight={1} />
    </Stage>
  );
};
