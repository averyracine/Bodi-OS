import React, {useMemo, useState, useEffect} from 'react';
import * as THREE from 'three';
import {useThree} from '@react-three/fiber';
import {continueRender, delayRender} from 'remotion';
import {DeviceBillboard} from './DeviceBillboard';
import {expoOut} from '../ease';

/** Floor label in light: canvas-texture plane (no workers, no Suspense). */
const labelCache = new Map<string, Promise<THREE.CanvasTexture>>();
const labelReady = new Map<string, THREE.CanvasTexture>();
const labelTexture = (text: string) => {
  if (!labelCache.has(text)) labelCache.set(text, (async () => {
    await document.fonts.load('500 96px InterDisplay').catch(() => undefined);
    const c = document.createElement('canvas'); c.width = 2048; c.height = 192;
    const g = c.getContext('2d')!;
    g.font = '500 96px InterDisplay, Inter, sans-serif';
    (g as any).letterSpacing = '16px';
    g.fillStyle = '#eee9e2'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text.toUpperCase(), 1024, 100);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    labelReady.set(text, tx); return tx;
  })());
  return labelCache.get(text)!;
};
const FloorLabel: React.FC<{text: string; position: [number, number, number]; rotationY: number; opacity: number; size?: number}> =
  ({text, position, rotationY, opacity, size = 0.11}) => {
    const [tex, setTex] = useState<THREE.CanvasTexture | null>(() => labelReady.get(text) ?? null);
    const {advance} = useThree();
    useEffect(() => {
      if (tex) return;
      const h = delayRender('label ' + text); let live = true;
      labelTexture(text).then((t) => {
        if (!live) return continueRender(h);
        setTex(t);
        requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(h); }); });
      });
      return () => { live = false; continueRender(h); };
    }, [text]);
    if (!tex) return null;
    const h = size * 2; const w = h * (2048 / 192);
    return (
      <mesh position={position} rotation={[-Math.PI / 2, 0, rotationY]}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} toneMapped={false} />
      </mesh>
    );
  };

/** A pillar of light: additive gradient column. */
const pillarMat = () => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  uniforms: {color: {value: new THREE.Color('#ffb066')}, k: {value: 1}},
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `,
  fragmentShader: `uniform vec3 color; uniform float k; varying vec2 vUv;
    void main(){ float edge = 1.0 - pow(abs(vUv.x - 0.5) * 2.0, 1.6); float fall = pow(1.0 - vUv.y, 1.3);
      float core = exp(-pow((vUv.x - 0.5) / 0.08, 2.0)) * 0.8;
      gl_FragColor = vec4(color * (edge * 0.5 + core) * fall * k * 1.6, 1.0);}`,
});

export const System: React.FC<{
  t: number; deviceTex: THREE.Texture; pillars: string[]; times: number[]; ringAt: number; labelOpacity?: number; deviceExposure?: number; labelSize?: number;
}> = ({t, deviceTex, pillars, times, ringAt, labelOpacity = 1, deviceExposure = 1, labelSize = 0.11}) => {
  const R = 2.7;
  const mats = useMemo(() => pillars.map(() => pillarMat()), [pillars]);
  const angles = pillars.map((_, i) => THREE.MathUtils.degToRad(196 + (i * (344 - 196)) / (pillars.length - 1)));
  const ringP = Math.max(0, Math.min(1, (t - ringAt) / 1.4));
  // soft pool of light on the floor so the device is grounded before the pillars arrive
  const pool = useMemo(() => {
    const n = 128, d = new Uint8Array(n * n * 4);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const r = Math.hypot(x - n / 2 + 0.5, y - n / 2 + 0.5) / (n / 2);
      const f = Math.max(0, 1 - r); const a = Math.round(255 * f * f * (3 - 2 * f));
      const o = (y * n + x) * 4; d[o] = 255; d[o + 1] = 214; d[o + 2] = 170; d[o + 3] = a;
    }
    const tx = new THREE.DataTexture(d, n, n); tx.needsUpdate = true; return tx;
  }, []);
  const ringGeo = useMemo(() => ({g: null as THREE.TorusGeometry | null}), []);
  ringGeo.g?.dispose();
  ringGeo.g = new THREE.TorusGeometry(R, 0.007, 8, 256, Math.max(0.0001, expoOut(ringP) * Math.PI * 2));
  return (
    <group>
      <ambientLight intensity={0.01} />
      <spotLight position={[0, 5, 3]} target-position={[0, 0.6, 0]} angle={0.35} penumbra={1} intensity={30} color={'#fff3e6'} decay={2} />
      {/* glossy floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[30, 96]} />
        <meshStandardMaterial color={'#07090d'} roughness={0.22} metalness={0.6} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.003, 0]}>
        <circleGeometry args={[3.6, 96]} />
        <meshBasicMaterial map={pool} transparent opacity={0.06} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </mesh>
      <DeviceBillboard tex={deviceTex} height={1.35} exposure={deviceExposure} tint={'#fff4ea'} keyFromRight={0.35} />
      {pillars.map((name, i) => {
        const a = angles[i];
        const x = Math.cos(a) * R, z = Math.sin(a) * R;
        const p = expoOut(Math.max(0, Math.min(1, (t - times[i]) / 1.0)));
        const H = 3.4 * p;
        mats[i].uniforms.k.value = 0.25 + 0.75 * p;
        return (
          <group key={name}>
            {p > 0.001 && (
              <>
                <mesh position={[x, H / 2, z]} material={mats[i]}><planeGeometry args={[0.36, Math.max(0.001, H)]} /></mesh>
                <mesh position={[x, H / 2, z]} rotation={[0, Math.PI / 2, 0]} material={mats[i]}><planeGeometry args={[0.36, Math.max(0.001, H)]} /></mesh>
                <mesh position={[x, 0.004, z]} rotation={[-Math.PI / 2, 0, 0]}>
                  <circleGeometry args={[0.32, 48]} />
                  <meshBasicMaterial color={new THREE.Color('#ff9a4a').multiplyScalar(0.5 * p)} transparent opacity={0.5} blending={THREE.AdditiveBlending} toneMapped={false} />
                </mesh>
              </>
            )}
            <FloorLabel text={name} position={i % 2 ? [x * 0.58, 0.006, z * 0.58 + 0.28] : [x * 0.82, 0.006, z * 0.82 + 0.5]} rotationY={0} size={labelSize} opacity={labelOpacity * Math.max(0, Math.min(1, (t - times[i] - 0.25) / 0.6))} />
          </group>
        );
      })}
      {ringP > 0 && (
        <mesh geometry={ringGeo.g} rotation={[-Math.PI / 2, 0, Math.PI * 0.5]} position={[0, 0.01, 0]}>
          <meshBasicMaterial color={new THREE.Color('#ffc46b').multiplyScalar(2.2)} toneMapped={false} />
        </mesh>
      )}
    </group>
  );
};
