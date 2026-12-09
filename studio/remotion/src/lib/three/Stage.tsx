import React from 'react';
import {AbsoluteFill, useVideoConfig, staticFile} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import * as THREE from 'three';
import {CameraRig, SettleRender} from './common';
import {Post, StudioEnv} from './Look';
import {useLayer} from '../Type';

/** Internal 3D resolution scale (DOM type always renders at full res). Set REMOTION_GL_SCALE for drafts/finals. */
declare const process: {env: Record<string, string | undefined>};
export const GL_SCALE = Number(process.env.REMOTION_GL_SCALE ?? 1);
export type Cam = {pos: [number, number, number]; target: [number, number, number]; fov: number; roll?: number};

/** Standard 3D stage: camera rig, IBL, post stack (AO, DOF, bloom, ACES), black-frame-safe. */
export const Stage: React.FC<{
  cam: Cam; children: React.ReactNode; env?: number; bloom?: number; ao?: boolean; focus?: number; focusRange?: number; bokeh?: number;
  fog?: [string, number, number]; background?: string; aoRadius?: number;
}> = ({cam, children, env = 0.05, bloom = 0.5, ao = true, focus, focusRange = 1.5, bokeh = 3, fog, background = '#000', aoRadius}) => {
  const {width, height} = useVideoConfig();
  if (useLayer() === 'text') return null; // type-only layer: skip WebGL entirely
  return (
    <AbsoluteFill style={{background, overflow: 'hidden'}}>
      <div style={{width: Math.round(width * GL_SCALE), height: Math.round(height * GL_SCALE), transform: `scale(${width / Math.round(width * GL_SCALE)})`, transformOrigin: '0 0'}}>
      <ThreeCanvas width={Math.round(width * GL_SCALE)} height={Math.round(height * GL_SCALE)} shadows={!process.env.REMOTION_NOSHADOW} dpr={1} gl={{antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance'}}
        onCreated={({gl}) => { gl.toneMapping = THREE.NoToneMapping; gl.shadowMap.type = THREE.PCFSoftShadowMap; }}>
        <color attach="background" args={[background]} />
        <CameraRig pos={cam.pos} target={cam.target} fov={cam.fov} roll={cam.roll} />
        {fog && <fog attach="fog" args={fog} />}
        <StudioEnv intensity={env} />
        {children}
        {!process.env.REMOTION_NOPOST && <Post bloom={bloom} ao={ao} focus={focus} focusRange={focusRange} bokeh={bokeh} aoRadius={aoRadius} />}
        <SettleRender />
      </ThreeCanvas>
      </div>
    </AbsoluteFill>
  );
};

const texCache: Record<string, {t: THREE.Texture; ready: Promise<void>}> = {};
import {continueRender, delayRender} from 'remotion';
import {useState} from 'react';
/** Load a texture once per tab; holds the frame until the image has decoded (no missing-device frames). */
export const useTex = (path: string) => {
  if (!texCache[path]) {
    let res!: () => void; const ready = new Promise<void>((r) => (res = r));
    const t = new THREE.TextureLoader().load(staticFile(path), () => res(), undefined, () => res());
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; texCache[path] = {t, ready};
  }
  const entry = texCache[path];
  useState(() => { const h = delayRender('tex ' + path); entry.ready.then(() => continueRender(h)); return h; });
  return entry.t;
};
