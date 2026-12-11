import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {hash} from './ease';
import {C, F} from './tokens';

/** Moving film grain. Overlay-blended, a new tile + offset every frame (24 fps-style cadence: changes every frame). */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.055}) => {
  const f = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const i = f % 8;
  const ox = Math.floor(hash(f) * 512), oy = Math.floor(hash(f + 99) * 512);
  const scale = Math.max(1, Math.min(width, height) / 1080);
  return (
    <AbsoluteFill style={{
      backgroundImage: `url(${staticFile(`img/grain_${i}.png`)})`,
      backgroundPosition: `${ox}px ${oy}px`, backgroundSize: `${512 * scale}px`,
      mixBlendMode: 'overlay', opacity, pointerEvents: 'none',
    }} />
  );
};

export const Vignette: React.FC<{strength?: number; color?: string}> = ({strength = 0.55, color = '0,0,0'}) => (
  <AbsoluteFill style={{
    background: `radial-gradient(ellipse 75% 70% at 50% 48%, rgba(${color},0) 55%, rgba(${color},${strength}) 100%)`,
    pointerEvents: 'none',
  }} />
);

/** Letterbox bars. aspect = target picture aspect (2.39). open 0..1 retracts bars. */
export const Letterbox: React.FC<{aspect?: number; open?: number}> = ({aspect = 2.39, open = 0}) => {
  const {width, height} = useVideoConfig();
  const picH = Math.min(height, width / aspect);
  const bar = ((height - picH) / 2) * (1 - open);
  if (bar <= 0.5) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: bar, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: bar, background: '#000'}} />
    </AbsoluteFill>
  );
};

/** Wraps a scene with grade + optional halation. Halation = blurred, screen-blended copy of the brightest parts. */
export const Grade: React.FC<{
  children: React.ReactNode; contrast?: number; saturate?: number; brightness?: number;
  tint?: string; tintOpacity?: number;
}> = ({children, contrast = 1.04, saturate = 1, brightness = 1, tint, tintOpacity = 0}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{filter: `contrast(${contrast}) saturate(${saturate}) brightness(${brightness})`}}>
      {children}
    </AbsoluteFill>
    {tint && tintOpacity > 0 && <AbsoluteFill style={{background: tint, mixBlendMode: 'soft-light', opacity: tintOpacity}} />}
  </AbsoluteFill>
);

/** Small honest label for dramatised material. */
export const DramatizationMark: React.FC<{opacity?: number; top?: number}> = ({opacity = 1, top}) => {
  const {width, height} = useVideoConfig();
  const u = Math.min(width, height) / 100;
  return (
    <div style={{
      position: 'absolute', left: u * 4.5, top: top ?? u * 4.2, fontFamily: F.mono, fontWeight: 400,
      fontSize: u * 1.35, letterSpacing: '0.22em', color: C.bone, opacity: 0.55 * opacity,
    }}>DRAMATIZATION</div>
  );
};

export const Black: React.FC = () => <AbsoluteFill style={{background: '#000'}} />;

export const Logo: React.FC<{width: number; style?: React.CSSProperties}> = ({width, style}) => (
  <Img src={staticFile('img/logo.png')} style={{width, ...style}} />
);
