import React from 'react';
import {Img, staticFile} from 'remotion';

/**
 * The real FunSculpting system, from the matted product plate (910x1165).
 * Light is *added* on top, masked to the device's own alpha, so the hardware itself is never altered.
 *
 * light   0..1  overall exposure (0 = silhouette, only the rim/blade shows it)
 * sweep   0..1  position of the light blade across the device (left to right); <0 or >1 hides it
 * rim     0..1  warm rim light from the right edge
 * reflect 0..1  floor reflection strength
 */
export const PLATE = {w: 910, h: 1165, floorY: 0.955};

export const DevicePlate: React.FC<{
  height: number; light?: number; sweep?: number; sweepWidth?: number; sweepColor?: string; rim?: number;
  reflect?: number; shadow?: number; style?: React.CSSProperties; blur?: number;
}> = ({height, light = 1, sweep = -1, sweepWidth = 0.18, sweepColor = '255,236,214', rim = 0, reflect = 0.16, shadow = 0.7, style, blur = 0}) => {
  const w = (height * PLATE.w) / PLATE.h;
  const src = staticFile('img/device_plate.png');
  const mask: React.CSSProperties = {
    WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%',
  } as any;
  const s = sweep * 140 - 20; // percent travel incl. overshoot
  const showSweep = sweep > -0.2 && sweep < 1.2;
  return (
    <div style={{position: 'relative', width: w, height, filter: blur ? `blur(${blur}px)` : undefined, ...style}}>
      {/* contact shadow */}
      <div style={{position: 'absolute', left: '-8%', width: '116%', top: `${PLATE.floorY * 100 - 5}%`, height: '10%',
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.85), rgba(0,0,0,0) 70%)', opacity: shadow}} />
      {/* reflection */}
      {reflect > 0 && (
        <Img src={src} style={{position: 'absolute', left: 0, top: `${PLATE.floorY * 100}%`, width: w, height,
          transform: 'scaleY(-1)', transformOrigin: 'top', opacity: reflect * light,
          filter: `blur(${height * 0.004}px) brightness(${0.6 * light})`,
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0) 62%, rgba(0,0,0,0.9) 100%)',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,0) 62%, rgba(0,0,0,0.9) 100%)'} as any} />
      )}
      {/* the device */}
      <Img src={src} style={{position: 'absolute', inset: 0, width: w, height,
        filter: `brightness(${0.04 + 0.96 * light}) saturate(${0.75 + 0.25 * light})`}} />
      {/* warm rim from the right */}
      {rim > 0 && (
        <div style={{position: 'absolute', inset: 0, ...mask, mixBlendMode: 'screen', opacity: rim,
          background: 'linear-gradient(to left, rgba(255,150,70,0.95) 0%, rgba(255,120,40,0.35) 9%, rgba(0,0,0,0) 26%)'}} />
      )}
      {/* light blade */}
      {showSweep && (
        <div style={{position: 'absolute', inset: 0, ...mask, mixBlendMode: 'screen',
          background: `linear-gradient(100deg, rgba(0,0,0,0) ${s - sweepWidth * 100}%, rgba(${sweepColor},0.55) ${s - sweepWidth * 25}%, rgba(${sweepColor},0.95) ${s}%, rgba(${sweepColor},0.55) ${s + sweepWidth * 25}%, rgba(0,0,0,0) ${s + sweepWidth * 100}%)`}} />
      )}
    </div>
  );
};

/** Volumetric haze: slow-drifting soft particles in front of / behind the subject, for depth separation. */
export const Haze: React.FC<{t: number; count?: number; seed?: number; color?: string; opacity?: number; w: number; h: number; size?: number}> =
  ({t, count = 26, seed = 1, color = '255,240,225', opacity = 0.5, w, h, size = 1}) => {
    const r = (n: number) => { const x = Math.sin((n + seed * 31.7) * 91.3) * 43758.5; return x - Math.floor(x); };
    return (
      <>
        {Array.from({length: count}).map((_, i) => {
          const x = (r(i) * 1.2 - 0.1 + t * 0.006 * (0.5 + r(i + 7))) % 1.2;
          const y = r(i + 3) + Math.sin(t * 0.3 + i) * 0.01;
          const s = (0.4 + r(i + 5) * 1.6) * Math.min(w, h) * 0.006 * size;
          const o = (0.25 + 0.75 * r(i + 9)) * opacity * (0.6 + 0.4 * Math.sin(t * 0.8 + i * 1.7));
          const blur = r(i + 11) * 3 + 1;
          return <div key={i} style={{position: 'absolute', left: x * w, top: y * h, width: s, height: s, borderRadius: '50%',
            background: `rgba(${color},${o})`, filter: `blur(${blur}px)`}} />;
        })}
      </>
    );
  };

/** A soft volumetric light shaft (cone), for haze-lit spaces. */
export const LightShaft: React.FC<{x: number; y: number; angle: number; length: number; width: number; opacity: number; color?: string}> =
  ({x, y, angle, length, width, opacity, color = '255,235,210'}) => (
    <div style={{position: 'absolute', left: x - width / 2, top: y, width, height: length, transformOrigin: '50% 0%',
      transform: `rotate(${angle}deg)`, opacity, mixBlendMode: 'screen', filter: `blur(${width * 0.08}px)`,
      background: `linear-gradient(to bottom, rgba(${color},0.55), rgba(${color},0.12) 60%, rgba(${color},0))`,
      clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)'}} />
  );
