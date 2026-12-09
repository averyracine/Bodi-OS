import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {EffectComposer, Bloom, N8AO, DepthOfField, ToneMapping} from '@react-three/postprocessing';
import {ToneMappingMode} from 'postprocessing';

/** Image-based lighting from a neutral studio room (PMREM), for physically plausible reflections. */
export const StudioEnv: React.FC<{intensity?: number; rotation?: number}> = ({intensity = 0.35, rotation = 0}) => {
  const {gl, scene} = useThree();
  const env = useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const rt = pm.fromScene(new RoomEnvironment(), 0.04);
    pm.dispose();
    return rt.texture;
  }, [gl]);
  useLayoutEffect(() => {
    scene.environment = env;
    (scene as any).environmentIntensity = intensity;
    (scene as any).environmentRotation = new THREE.Euler(0, rotation, 0);
  }, [env, intensity, rotation]);
  return null;
};

/** Post stack: AO for contact realism, bloom for light sources, optional DOF. */
export const Post: React.FC<{bloom?: number; ao?: boolean; focus?: number; focusRange?: number; bokeh?: number; aoRadius?: number}> =
  ({bloom = 0.6, ao = true, focus, focusRange = 1.5, bokeh = 3, aoRadius = 0.6}) => (
    <EffectComposer multisampling={0} enableNormalPass={false} frameBufferType={THREE.UnsignedByteType}>
      {ao ? <N8AO aoRadius={aoRadius} intensity={2.2} distanceFalloff={0.6} quality="medium" halfRes /> : <></>}
      {focus !== undefined ? <DepthOfField worldFocusDistance={focus} worldFocusRange={focusRange} bokehScale={bokeh} /> : <></>}
      <Bloom intensity={bloom} luminanceThreshold={0.78} luminanceSmoothing={0.25} mipmapBlur radius={0.7} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );

/** Procedural surface textures (generated once): concrete-like floor, plaster wall. */
const texCache: Record<string, THREE.Texture> = {};
const noiseTex = (key: string, size: number, fn: (x: number, y: number, r: () => number) => number, repeat: number) => {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = c.height = size;
  const ctx = c.getContext('2d')!; const img = ctx.createImageData(size, size);
  let s = 1234; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const v = Math.max(0, Math.min(255, fn(x, y, r)));
    const i = (y * size + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.anisotropy = 8; texCache[key] = t; return t;
};
const vn = (x: number, y: number, f: number) => Math.sin(x * f * 1.7 + Math.sin(y * f * 0.9) * 2) * Math.cos(y * f * 1.3 + Math.sin(x * f * 1.1));
export const floorRoughness = () => noiseTex('floorR', 512, (x, y, r) => 120 + vn(x, y, 0.02) * 40 + vn(x, y, 0.09) * 18 + (r() - 0.5) * 30, 3);
export const floorColor = () => noiseTex('floorC', 512, (x, y, r) => 190 + vn(x, y, 0.015) * 30 + vn(x, y, 0.07) * 10 + (r() - 0.5) * 16, 3);
export const plaster = () => noiseTex('plaster', 512, (x, y, r) => 236 + vn(x, y, 0.21) * 2.5 + (r() - 0.5) * 7, 4);
/** soft contact shadow (radial falloff) */
export const softShadow = () => { if (texCache.shadow) return texCache.shadow; const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!; const gr = g.createRadialGradient(128,128,0,128,128,128); gr.addColorStop(0,'rgba(0,0,0,1)'); gr.addColorStop(0.45,'rgba(0,0,0,0.55)'); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0,0,256,256); const t = new THREE.CanvasTexture(c); texCache.shadow = t; return t; };
