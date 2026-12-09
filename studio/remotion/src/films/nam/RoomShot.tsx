import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {CameraRig, SettleRender} from '../../lib/three/common';
import {TreatmentRoom} from '../../lib/three/TreatmentRoom';
import {Post, StudioEnv} from '../../lib/three/Look';

import {useTex} from '../../lib/three/Stage';
export const useDeviceTexture = () => useTex('img/device_plate.png');

/** One reusable room camera. vertical frames tighter on the machine. */
export const RoomShot: React.FC<{cold: number; warm: number; covered?: boolean; push?: number; shot?: 'wide' | 'machine'; deviceLight?: number}> =
  ({cold, warm, covered = true, push = 0, shot = 'wide', deviceLight = 1}) => {
    const {width, height} = useVideoConfig();
    const vertical = height > width;
    const tex = useDeviceTexture();
    let pos: [number, number, number], target: [number, number, number], fov: number;
    if (shot === 'wide') {
      // low, long-lens, off-axis: stool soft in the foreground, sheet sharp mid-right
      pos = vertical ? [0.2, 0.95, 2.9 - push * 0.5] : [-0.55, 0.98, 2.7 - push * 0.6];
      target = vertical ? [0.7, 0.85, -1.9] : [0.25, 0.92, -1.9];
      fov = vertical ? 46 : 30;
    } else {
      pos = vertical ? [0.55, 1.1, 0.9 - push * 0.35] : [0.4, 1.15, 0.6 - push * 0.4];
      target = [0.95, 0.75, -1.95];
      fov = vertical ? 50 : 34;
    }
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <ThreeCanvas width={width} height={height} shadows gl={{antialias: true}}
          onCreated={({gl}) => { gl.toneMapping = THREE.NoToneMapping; gl.shadowMap.type = THREE.PCFSoftShadowMap; }}>
          <CameraRig pos={pos} target={target} fov={fov} />
          <fog attach="fog" args={['#0a0c10', 6, 16]} />
          <StudioEnv intensity={0.02 + warm * 0.1 + cold * 0.03} />
          <TreatmentRoom cold={cold} warm={warm} covered={covered} deviceTex={tex} deviceLight={deviceLight} />
          <Post bloom={0.45} ao focus={shot === 'wide' ? 4.7 : 2.9} focusRange={1.4} bokeh={4} />
          <SettleRender />
        </ThreeCanvas>
      </AbsoluteFill>
    );
  };
