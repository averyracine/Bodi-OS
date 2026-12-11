import React from 'react';
import {AbsoluteFill, Sequence, useVideoConfig} from 'remotion';
import {C, F} from './lib/tokens';
import {TextCtx} from './lib/Type';
import {Grain, Vignette} from './lib/Finish';
import {REGISTRY} from './lib/Edit';

/** Thumbnail: a frozen hero frame from a scene (clean layer) + one large title. */
export const Thumb: React.FC<{film: string; scene: string; at: number; title: string; kicker: string; serif?: boolean; side?: 'left' | 'bottom'}> =
  ({film, scene, at, title, kicker, serif, side = 'left'}) => {
    const {width, height, fps} = useVideoConfig();
    const v = height > width; const u = Math.min(width, height) / 100;
    const Comp = REGISTRY[film][scene];
    const bottom = v || side === 'bottom';
    return (
      <AbsoluteFill style={{background: '#000'}}>
        <TextCtx.Provider value={{show: false, layer: 'picture'}}>
          <Sequence from={-Math.round(at * fps)} layout="none"><Comp /></Sequence>
        </TextCtx.Provider>
        <AbsoluteFill style={{background: bottom ? 'linear-gradient(0deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 30%, rgba(0,0,0,0) 55%)' : 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 38%, rgba(0,0,0,0) 62%)'}} />
        <div style={{position: 'absolute', left: u * (v ? 7 : 6), right: bottom ? u * 7 : undefined, bottom: bottom ? u * (v ? 12 : 8) : undefined, top: bottom ? undefined : '50%',
          transform: bottom ? undefined : 'translateY(-50%)', maxWidth: bottom ? undefined : '48%'}}>
          <div style={{fontFamily: F.mono, fontSize: u * (v ? 2.4 : 2.0), letterSpacing: '0.24em', color: C.ember, marginBottom: u * 1.6, textTransform: 'uppercase'}}>{kicker}</div>
          <div style={{fontFamily: serif ? F.serif : F.display, fontWeight: serif ? 400 : 300, fontSize: u * (v ? 11 : 9.5), lineHeight: 1.0,
            letterSpacing: serif ? '-0.01em' : '-0.03em', color: C.bone}}>{title}</div>
        </div>
        <Vignette strength={0.3} />
        <Grain opacity={0.04} />
      </AbsoluteFill>
    );
  };
