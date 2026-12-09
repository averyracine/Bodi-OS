import React, {useLayoutEffect, useMemo} from 'react';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {useCurrentFrame} from 'remotion';

/** Drives the R3F camera from timeline values (frame-accurate; no R3F clock). */
export const CameraRig: React.FC<{pos: [number, number, number]; target: [number, number, number]; fov?: number; roll?: number}> =
  ({pos, target, fov = 35, roll = 0}) => {
    const {camera, invalidate} = useThree();
    const f = useCurrentFrame();
    useLayoutEffect(() => {
      const c = camera as THREE.PerspectiveCamera;
      c.position.set(...pos);
      c.up.set(Math.sin(roll), Math.cos(roll), 0);
      c.lookAt(...target);
      if (c.fov !== fov) { c.fov = fov; }
      c.near = 0.05; c.far = 200;
      c.updateProjectionMatrix();
      invalidate();
    }, [f, pos[0], pos[1], pos[2], target[0], target[1], target[2], fov, roll]);
    return null;
  };

/** Draped cloth over an object: rounded-rect section, irregular folds radiating from the top, pooled hem. */
export const useDrapeGeometry = (w = 0.66, d = 0.56, h = 1.34, seed = 3) => useMemo(() => {
  const g = new THREE.CylinderGeometry(0.5, 0.5, h, 160, 90, true);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const n1 = (a: number, k: number) => Math.sin(a * k + seed) * 0.6 + Math.sin(a * k * 2.31 + seed * 1.7) * 0.3 + Math.sin(a * k * 4.7 + seed * 0.3) * 0.1;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const yn = (v.y + h / 2) / h;
    const a = Math.atan2(v.z, v.x);
    // rounded rectangle cross-section (superellipse)
    const ca = Math.cos(a), sa = Math.sin(a);
    const e = 6;
    const rr = Math.pow(Math.pow(Math.abs(ca), e) + Math.pow(Math.abs(sa), e), -1 / e);
    let rx = ca * rr * w / 2, rz = sa * rr * d / 2;
    // shoulders: top narrows into a dome, asymmetric heights
    const shoulder = Math.max(0, yn - 0.86) / 0.14;
    const dome = Math.sqrt(Math.max(0, 1 - shoulder * shoulder)); // closes the top
    // folds: deeper toward the hem, frequency varies with angle
    const foldAmp = 0.006 + Math.pow(1 - yn, 1.4) * 0.05;
    const fold = n1(a, 7) * foldAmp + n1(a + yn * 0.8, 15) * foldAmp * 0.35;
    // hem pools slightly onto the floor
    const pool = Math.pow(Math.max(0, 0.07 - yn) / 0.07, 1.5) * 0.09;
    const k = dome * (1 + fold * 4 + pool);
    v.x = rx * k; v.z = rz * k;
    // top surface sag + asymmetric shoulder (right higher)
    if (yn > 0.86) v.y -= shoulder * 0.06 * (1.1 - 0.5 * Math.max(0, ca));
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  g.translate(0, h / 2, 0);
  // cap the top
  return g;
}, [w, d, h, seed]);

/** deterministic fluorescent start-up flicker: returns 0..1 intensity at time since switch-on */
export const flicker = (dt: number) => {
  if (dt < 0) return 0;
  const pattern = [0, 0.9, 0.05, 0, 0.7, 0.2, 1, 0.15, 0.95, 0.6, 1];
  if (dt > 0.55) return 1;
  const i = Math.floor(dt / 0.05);
  return pattern[Math.min(i, pattern.length - 1)];
};

import {RectAreaLightUniformsLib} from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
RectAreaLightUniformsLib.init();

import {useEffect} from 'react';
import {continueRender, delayRender} from 'remotion';
/**
 * ThreeCanvas advances once before an EffectComposer has attached its passes, so a freshly mounted
 * canvas would output one black frame (a flash at every scene cut). Place as the LAST child: re-renders
 * after mount, and once more on every frame change so post effects always see the current scene.
 */
export const SettleRender: React.FC = () => {
  const {advance} = useThree();
  const f = useCurrentFrame();
  useEffect(() => {
    const h = delayRender('settle-r3f');
    // Effects of siblings (EffectComposer passes) have run by now: render synchronously, then once more on a
    // macrotask for late-attached passes. rAF is avoided: headless Chrome throttles it heavily.
    advance(performance.now());
    const to = setTimeout(() => { advance(performance.now()); continueRender(h); }, 0);
    return () => { clearTimeout(to); continueRender(h); };
  }, [f]);
  return null;
};
