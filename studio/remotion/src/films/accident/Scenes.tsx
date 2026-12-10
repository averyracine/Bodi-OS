import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, F} from '../../lib/tokens';
import {expoOut, glide, hash, kf, tl} from '../../lib/ease';
import {At, MaskRise, MonoLabel, SerifLine, TrackIn} from '../../lib/Type';
import {DevicePlate, Haze, LightShaft} from '../../lib/Device';
import {DramatizationMark, Letterbox, Vignette} from '../../lib/Finish';
import {Stage} from '../../lib/three/Stage';
import {Tray} from '../../lib/three/Tray';
import {AmplitudeScene, EndCard} from '../nam/Scenes';

/*
 * THE ACCIDENT. A dramatized origin documentary built only from the company's own account (docs/03_FACTS_AND_CLAIMS.md).
 * Grammar: the past is framed (2.39 in 16:9, a square window in 9:16) and marked DRAMATIZATION; narration is set
 * in Instrument Serif, never voiced synthetically; the frame opens to full at "Necessity" and stays open for the present.
 * No people are depicted, no archival look is faked, and nothing beyond the source is stated (no name, year or place
 * beyond "the Autobahn").
 */

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };
const useL = () => { const {width, height} = useVideoConfig(); const u = Math.min(width, height) / 100; return {u, v: height > width, w: width, h: height}; };

/** Picture window for the past. Returns geometry so text can sit inside (16:9) or beneath it (9:16). */
const usePast = () => {
  const {w, h, v} = useL();
  const aspect = v ? 1 : 2.39;
  const picH = Math.min(h, w / aspect);
  return {aspect, top: (h - picH) / 2, bottom: (h + picH) / 2, picH};
};

const Past: React.FC<{open?: number; mark?: number; children: React.ReactNode}> = ({open = 0, mark = 1, children}) => {
  const {aspect, top} = usePast(); const {u} = useL();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {children}
      <Letterbox aspect={aspect} open={open} />
      <DramatizationMark opacity={mark} top={Math.max(u * 2.2, top * (1 - open) / 2 - u * 0.7)} />
    </AbsoluteFill>
  );
};

/** Narration card position: inside the lower third of the 2.39 frame, or in the black beneath the square window. */
const Narr: React.FC<{i?: number; children: React.ReactNode}> = ({i = 0, children}) => {
  const {v} = useL(); const {bottom, top, picH} = usePast(); const {h} = useL();
  const y = v ? ((bottom + 0.06 * h) / h) * 100 + i * 6.2 : ((top + picH * 0.74) / h) * 100 + i * 7.4;
  return <At x={50} y={y} anchor="tc" w={v ? 88 : 80} style={{zIndex: 5}}>{children}</At>;
};

/* A01 — The Autobahn. Rain, wipers, lane dashes; a swerve, a flash, silence. */
export const Road: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const crash = 7.55;
  const sw = tl(t, 5.3, crash, 0, 1, (x) => x * x);                // swerve builds into the cut
  const shake = sw * (Math.sin(t * 53) * 0.6 + Math.sin(t * 31) * 0.4);
  const vp = {x: w * (0.5 + 0.18 * Math.sin(sw * 2.4) * sw) + shake * u * 0.8, y: h * (v ? 0.47 : 0.5) + shake * u * 0.5};
  const roll = sw * -14 + shake * 1.2;
  const speed = 34 + sw * 4;                                       // m/s
  const fz = h * 0.9;                                              // projection scale
  const dash: React.ReactNode[] = [];
  for (let k = 0; k < 18; k++) {
    const d0 = 2 + ((k * 6 - t * speed) % 108 + 108) % 108;       // metres ahead
    const d1 = d0 + 3;
    const y0 = vp.y + (1.25 * fz) / d0, y1 = vp.y + (1.25 * fz) / d1;
    const x0 = vp.x + (1.4 * fz) / d0, x1 = vp.x + (1.4 * fz) / d1;
    const wd0 = (0.12 * fz) / d0, wd1 = (0.12 * fz) / d1;
    const a = Math.min(1, 6 / d0) * 0.85;
    dash.push(<polygon key={k} points={`${x0 - wd0},${y0} ${x0 + wd0},${y0} ${x1 + wd1},${y1} ${x1 - wd1},${y1}`} fill={`rgba(238,233,226,${a})`} />);
  }
  const posts: React.ReactNode[] = [];
  for (let k = 0; k < 14; k++) {
    const d = 3 + ((k * 8 - t * speed) % 112 + 112) % 112;
    const xr = vp.x + (5.2 * fz) / d, xl = vp.x - (4.6 * fz) / d;
    const yb = vp.y + (1.25 * fz) / d, ph = (0.9 * fz) / d, pw = Math.max(1, (0.12 * fz) / d);
    const a = Math.min(1, 9 / d);
    posts.push(<g key={k} opacity={a}>
      <rect x={xr - pw / 2} y={yb - ph} width={pw} height={ph} fill="rgba(200,205,212,0.55)" />
      <rect x={xr - pw / 2} y={yb - ph * 0.92} width={pw} height={ph * 0.12} fill="rgba(255,170,60,0.95)" />
      <circle cx={xl} cy={yb - (0.75 * fz) / d} r={Math.max(1, (0.06 * fz) / d)} fill="rgba(255,240,215,0.9)" />
    </g>);
  }
  const edge = (side: number) => `M ${vp.x + side * 2},${vp.y} L ${vp.x + side * w * 1.6},${h * 1.4}`;
  const rain: React.ReactNode[] = [];
  for (let k = 0; k < 140; k++) {
    const ang = hash(k) * Math.PI * 2; const ph = (hash(k + 99) + t * (1.4 + hash(k + 7))) % 1;
    const r0 = Math.pow(ph, 2) * w * 0.9; const len = 8 + ph * ph * w * 0.08;
    const cx = vp.x + Math.cos(ang) * r0, cy = vp.y + Math.sin(ang) * r0 * 0.75;
    rain.push(<line key={k} x1={cx} y1={cy} x2={cx + Math.cos(ang) * len} y2={cy + Math.sin(ang) * len * 0.75} stroke="rgba(210,225,255,0.22)" strokeWidth={1 + ph * 1.4} />);
  }
  const wiperP = ((t + 0.4) % 1.3) / 1.3; const wiperA = -70 + 140 * Math.sin(Math.min(1, wiperP / 0.55) * Math.PI / 2) * (wiperP < 0.55 ? 1 : Math.max(0, 1 - (wiperP - 0.55) / 0.3));
  const flash = t >= crash && t < crash + 0.07;
  if (t >= crash + 0.07) return <Past><AbsoluteFill style={{background: '#000'}} /><Narr><SerifLine in={crash + 0.5} size={u * (v ? 6.2 : 4.8)}>A crash.</SerifLine></Narr></Past>;
  return (
    <Past>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 50% at 50% 50%, #0c1018 0%, #030407 70%)'}} />
      <svg width={w} height={h} style={{position: 'absolute', transform: `rotate(${roll}deg) scale(1.15)`, transformOrigin: `${vp.x}px ${vp.y}px`}}>
        <defs>
          <radialGradient id="beam" cx="50%" cy="100%" r="80%"><stop offset="0%" stopColor="rgba(255,236,200,0.5)" /><stop offset="60%" stopColor="rgba(255,236,200,0.05)" /><stop offset="100%" stopColor="rgba(0,0,0,0)" /></radialGradient>
          <filter id="soft"><feGaussianBlur stdDeviation={u * 0.12} /></filter>
          <filter id="bokeh"><feGaussianBlur stdDeviation={u * 0.5} /></filter>
          <filter id="smear" x="-50%" y="-10%" width="200%" height="120%"><feGaussianBlur stdDeviation={`${u * 0.9} ${u * 1.6}`} /></filter>
          <linearGradient id="refR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(255,70,45,0.9)" /><stop offset="100%" stopColor="rgba(255,70,45,0)" /></linearGradient>
          <linearGradient id="refW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="rgba(255,244,220,0.9)" /><stop offset="100%" stopColor="rgba(255,244,220,0)" /></linearGradient>
          <filter id="blur2"><feGaussianBlur stdDeviation={`${u * 0.08} ${u * 0.5}`} /></filter>
          <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#040507" /><stop offset="100%" stopColor="#0d0f13" /></linearGradient>
        </defs>
        <polygon points={`${vp.x},${vp.y} ${vp.x - w * 1.6},${h * 1.4} ${vp.x + w * 1.6},${h * 1.4}`} fill="url(#asphalt)" />
        <ellipse cx={vp.x} cy={h * 1.02} rx={w * 0.55} ry={h * 0.42} fill="url(#beam)" />
        <path d={edge(-1)} stroke="rgba(238,233,226,0.35)" strokeWidth={u * 0.25} filter="url(#soft)" />
        <path d={edge(1)} stroke="rgba(238,233,226,0.35)" strokeWidth={u * 0.25} filter="url(#soft)" />
        {/* median guardrail */}
        <path d={`M ${vp.x - 2},${vp.y - 1} L ${vp.x - w * 1.4},${vp.y + h * 0.42}`} stroke="rgba(150,160,175,0.35)" strokeWidth={u * 0.35} filter="url(#soft)" />
        <g filter="url(#blur2)">{dash}</g>
        <g filter="url(#soft)">{posts}</g>
        {/* wet asphalt: light sources smear into long reflections */}
        <g filter="url(#smear)" opacity={0.4}>
          <rect x={vp.x - u * 1.9} y={vp.y + u * 1.2} width={u * 0.6} height={h * 0.22} fill="url(#refR)" />
          <rect x={vp.x - u * 0.1} y={vp.y + u * 1.2} width={u * 0.6} height={h * 0.22} fill="url(#refR)" />
          <rect x={vp.x - u * 9.6 - sw * u * 30} y={vp.y + u * 1} width={u * (1.2 + sw * 4)} height={h * 0.3} fill="url(#refW)" opacity={0.5 + sw * 0.5} />
        </g>
        {/* tail lights far ahead, and an oncoming glare across the divider */}
        <g filter="url(#bokeh)">
          <circle cx={vp.x - u * 1.6} cy={vp.y + u * 0.6} r={u * 0.55} fill="rgba(255,60,40,0.85)" />
          <circle cx={vp.x + u * 0.2} cy={vp.y + u * 0.6} r={u * 0.55} fill="rgba(255,60,40,0.85)" />
          <circle cx={vp.x - u * 9 - sw * u * 30} cy={vp.y - u * 0.2} r={u * (1.2 + sw * 4)} fill={`rgba(255,244,220,${0.35 + sw * 0.6})`} />
        </g>
        <g>{rain}</g>
      </svg>
      {/* droplets on the glass */}
      <svg width={w} height={h} style={{position: 'absolute', filter: `blur(${u * 0.08}px)`}}>
        {Array.from({length: 60}, (_, k) => {
          const age = ((t * 0.9 + hash(k + 3) * 3) % 1.3) / 1.3;
          const x = hash(k + 11) * w, y = hash(k + 23) * h; const r = u * (0.15 + hash(k) * 0.35);
          return <circle key={k} cx={x} cy={y} r={r} fill="rgba(200,215,240,0.10)" stroke="rgba(230,240,255,0.28)" strokeWidth={1} opacity={1 - age} />;
        })}
      </svg>
      {/* wiper: a soft dark blade sweeping the glass */}
      <div style={{position: 'absolute', left: '50%', bottom: -h * 0.12, width: u * 1.4, height: h * 1.25, background: 'linear-gradient(90deg, rgba(0,0,0,0), rgba(2,3,5,0.92), rgba(0,0,0,0))',
        transformOrigin: '50% 100%', transform: `translateX(-50%) rotate(${wiperA}deg)`, filter: `blur(${u * 0.5}px)`}} />
      <Vignette strength={0.7} />
      {flash && <AbsoluteFill style={{background: '#fff'}} />}
      <Narr><SerifLine in={1.0} out={4.6} size={u * (v ? 6.2 : 4.8)}>The Autobahn.</SerifLine></Narr>
    </Past>
  );
};

/* A02 — Beneath the embankment. One damaged beam through dust. */
export const Embankment: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const fl = 0.55 + 0.45 * (Math.sin(t * 17) > -0.7 ? 1 : 0.2) * (0.8 + 0.2 * Math.sin(t * 3.1));
  return (
    <Past>
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: tl(t, 0.3, 2.2, 0, 1) * fl, filter: `blur(${u * 1.6}px)`}}>
        <LightShaft x={w * 0.02} y={h * 0.7} angle={-72} length={w * 1.3} width={h * 0.42} opacity={0.42} color="205,220,255" />
        <LightShaft x={w * 0.02} y={h * 0.7} angle={-72} length={w * 0.9} width={h * 0.14} opacity={0.55} color="225,235,255" />
      </AbsoluteFill>
      {/* the car's tail light, bleeding red into the rain from below frame */}
      <AbsoluteFill style={{opacity: tl(t, 0.8, 3.0, 0, 1) * (0.85 + 0.15 * Math.sin(t * 1.7)),
        background: 'radial-gradient(ellipse 30% 26% at 84% 96%, rgba(210,34,24,0.5), rgba(120,12,10,0.16) 50%, transparent 78%)'}} />
      <AbsoluteFill style={{opacity: 0.9 * tl(t, 0.3, 2.2, 0, 1)}}><Haze t={t + 3} w={w} h={h} count={90} seed={21} opacity={0.7} color="205,220,255" size={0.8} /></AbsoluteFill>
      <Vignette strength={0.75} />
      <Narr i={0}><SerifLine in={0.6} out={3.2} size={u * (v ? 4.6 : 3.9)}>The car went off the road, beneath an embankment.</SerifLine></Narr>
      <Narr i={0}><SerifLine in={3.6} out={7.4} size={u * (v ? 4.6 : 3.9)}>His arm was badly injured.</SerifLine></Narr>
      <Narr i={1}><SerifLine in={5.0} out={7.4} size={u * (v ? 4.6 : 3.9)} italic>He could barely move his hand.</SerifLine></Narr>
    </Past>
  );
};

/* A03 — The tray. His practice depended on that hand. */
export const TrayScene: React.FC = () => {
  const t = useT(); const {u, v} = useL();
  const push = tl(t, 0, 8, 0, 1, glide);
  const cam = v
    ? {pos: [0.02 - push * 0.03, 0.2 - push * 0.03, 0.42 - push * 0.06] as [number, number, number], target: [-0.02, 0.0, -0.01] as [number, number, number], fov: 38}
    : {pos: [-0.05 - push * 0.04, 0.085 - push * 0.012, 0.36 - push * 0.07] as [number, number, number], target: [0.02, 0.0, -0.01] as [number, number, number], fov: 30};
  return (
    <Past>
      <Stage cam={cam} env={0.02} bloom={0.35} focus={v ? 0.44 : 0.33} focusRange={0.06} bokeh={6} aoRadius={0.02} background="#020304">
        <Tray lamp={tl(t, 0, 1.2, 0.2, 1, glide)} />
      </Stage>
      <Vignette strength={0.6} />
      <Narr i={0}><SerifLine in={1.0} out={3.9} size={u * (v ? 5 : 3.8)}>He was a dermatologist.</SerifLine></Narr>
      <Narr i={0}><SerifLine in={4.3} out={7.6} size={u * (v ? 5 : 3.8)}>His practice depended on that hand.</SerifLine></Narr>
    </Past>
  );
};

/* A04 — Before. Operating-room light, an IV line, a technique that wore surgeons out. */
export const Before: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const lampOn = tl(t, 0.1, 0.8, 0, 1, expoOut);
  const defocus = 1 + tl(t, 0, 10, 0, 1.2, glide);
  const cx = w * (v ? 0.5 : 0.62), cy = h * (v ? 0.38 : 0.36), R = Math.min(w, h) * (v ? 0.2 : 0.17);
  const dripP = (t % 1.15) / 1.15;
  const ivx = w * (v ? 0.18 : 0.16);
  return (
    <Past>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${(cx / w) * 100}% ${(cy / h) * 100}%, rgba(200,225,255,${0.16 * lampOn}) 0%, rgba(10,14,20,0) 55%)`}} />
      {/* surgical lamp seen from below: a ring of LED cells, slowly drifting out of focus */}
      <div style={{position: 'absolute', left: cx - R, top: cy - R, width: R * 2, height: R * 2, borderRadius: '50%', opacity: lampOn,
        background: 'radial-gradient(circle, rgba(30,36,44,0.9) 0%, rgba(20,24,30,0.95) 70%, rgba(60,66,74,0.9) 72%, rgba(0,0,0,0) 74%)', filter: `blur(${defocus * 0.6}px)`}}>
        {Array.from({length: 19}, (_, k) => {
          const ring = k === 0 ? 0 : k < 7 ? 0.32 : 0.62; const n = k === 0 ? 1 : k < 7 ? 6 : 12; const j = k === 0 ? 0 : k < 7 ? k - 1 : k - 7;
          const a = (j / n) * Math.PI * 2 + 0.3;
          const x = R + Math.cos(a) * R * ring, y = R + Math.sin(a) * R * ring; const r = R * 0.12;
          return <div key={k} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%',
            background: 'radial-gradient(circle, #ffffff 0%, #eaf3ff 45%, rgba(200,225,255,0.5) 70%, rgba(0,0,0,0) 100%)',
            boxShadow: `0 0 ${r * 2.4 * defocus}px rgba(215,232,255,0.7)`, filter: `blur(${defocus * 1.4}px)`}} />;
        })}
      </div>
      {/* IV line and drip chamber */}
      <div style={{position: 'absolute', left: ivx, top: 0, width: 2, height: h * 0.9, background: 'linear-gradient(180deg, rgba(200,215,235,0.25), rgba(200,215,235,0.08))', opacity: tl(t, 0.6, 1.6)}} />
      <div style={{position: 'absolute', left: ivx - u * 1.3, top: h * 0.2, width: u * 2.6, height: u * 7, borderRadius: u * 0.6, opacity: tl(t, 0.6, 1.6),
        border: '1px solid rgba(215,228,245,0.35)', background: 'linear-gradient(180deg, rgba(200,220,255,0.05), rgba(200,220,255,0.12) 70%, rgba(200,220,255,0.22))'}} />
      <div style={{position: 'absolute', left: ivx - u * 0.35, top: h * 0.2 + u * (0.6 + dripP * dripP * 4.8), width: u * 0.7, height: u * 0.9, borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
        background: 'rgba(225,238,255,0.75)', opacity: tl(t, 1.0, 1.4) * (dripP < 0.9 ? 1 : 0), filter: 'blur(0.4px)'}} />
      <Vignette strength={0.65} />
      <At x={v ? 8 : 7} y={usePast().top / h * 100 + (v ? 3 : 7)}><MonoLabel in={0.3} out={9.4} size={u * 1.3} color={C.steel}>Before</MonoLabel></At>
      <Narr i={0}><SerifLine in={0.9} out={9.4} size={u * (v ? 4.4 : 3.6)}>Procedures like this meant a surgery center.</SerifLine></Narr>
      <Narr i={1}><SerifLine in={3.6} out={9.4} size={u * (v ? 4.4 : 3.6)}>IV or general sedation.</SerifLine></Narr>
      <Narr i={2}><SerifLine in={5.9} out={9.4} size={u * (v ? 4.4 : 3.6)} italic>A technique that left physicians exhausted.</SerifLine></Narr>
    </Past>
  );
};

/* Blueprint ground: navy drafting sheet with a fine and a major grid. */
const Sheet: React.FC<{opacity?: number}> = ({opacity = 1}) => {
  const {u} = useL();
  const g = u * 2.2;
  return <AbsoluteFill style={{opacity, background: `linear-gradient(rgba(120,160,220,0.13) 1px, transparent 1px) 0 0 / ${g * 5}px ${g * 5}px, linear-gradient(90deg, rgba(120,160,220,0.13) 1px, transparent 1px) 0 0 / ${g * 5}px ${g * 5}px, linear-gradient(rgba(120,160,220,0.05) 1px, transparent 1px) 0 0 / ${g}px ${g}px, linear-gradient(90deg, rgba(120,160,220,0.05) 1px, transparent 1px) 0 0 / ${g}px ${g}px, radial-gradient(ellipse at 50% 45%, #0d1a2e, #050a12 80%)`}} />;
};

/** Stroke that draws itself between t0 and t1. */
const Draw: React.FC<{d: string; t: number; t0: number; t1: number; color?: string; width?: number; len?: number}> =
  ({d, t, t0, t1, color = 'rgba(190,212,245,0.85)', width = 1.6, len = 4000}) => {
    const p = tl(t, t0, t1, 0, 1, glide);
    return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={len} strokeDashoffset={len * (1 - p)} strokeLinecap="round" />;
  };

/* A05 — The question. A dimension line with no answer yet. */
export const Question: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const y = h * (v ? 0.42 : 0.42), x0 = w * 0.22, x1 = w * 0.78;
  const ar = u * 1.2;
  return (
    <Past>
      <Sheet opacity={tl(t, 0, 1.2)} />
      <svg width={w} height={h} style={{position: 'absolute'}}>
        <Draw t={t} t0={0.6} t1={2.2} d={`M ${x0},${y} L ${x1},${y}`} />
        <Draw t={t} t0={1.8} t1={2.3} d={`M ${x0 + ar},${y - ar * 0.6} L ${x0},${y} L ${x0 + ar},${y + ar * 0.6} M ${x1 - ar},${y - ar * 0.6} L ${x1},${y} L ${x1 - ar},${y + ar * 0.6}`} />
        <Draw t={t} t0={1.0} t1={1.6} d={`M ${x0},${y - u * 3} L ${x0},${y + u * 3} M ${x1},${y - u * 3} L ${x1},${y + u * 3}`} />
      </svg>
      <At x={50} y={(y / h) * 100 - (v ? 5 : 8)} anchor="tc"><MonoLabel in={2.3} size={u * (v ? 2.6 : 2.0)} color={C.steel} align="center">?</MonoLabel></At>
      <Narr i={0}><MonoLabel in={0.8} out={7.5} size={u * (v ? 1.9 : 1.5)} color={C.steel} align="center">He went to engineers with a question</MonoLabel></Narr>
      <Narr i={1}><SerifLine in={2.6} out={7.5} size={u * (v ? 5.2 : 4.0)} italic>Could a machine do what his hand used to do?</SerifLine></Narr>
    </Past>
  );
};

/* Oscilloscope trace. erratic 1 = irregular mechanised motion; 0 = a clean, even oscillation. */
const Scope: React.FC<{t: number; x: number; y: number; w: number; h: number; erratic: number; color?: string; draw?: number}> =
  ({t, x, y, w, h, erratic, color = 'rgba(190,212,245,0.9)', draw = 1}) => {
    const n = 220; const pts: string[] = [];
    for (let i = 0; i <= n * draw; i++) {
      const s = i / n; const ph = s * 9 + t * 3.2;
      const clean = Math.sin(ph * Math.PI * 2 * 0.5);
      const rough = 0.6 * Math.sign(Math.sin(ph * 2.1)) * Math.abs(Math.sin(ph * 1.3)) + 0.35 * Math.sin(ph * 7.7 + hash(Math.floor(ph * 3)) * 6) + 0.25 * (hash(Math.floor(ph * 12)) - 0.5);
      const val = clean * (1 - erratic) + rough * erratic;
      pts.push(`${x + s * w},${y + h / 2 - val * h * 0.4}`);
    }
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} fill="rgba(5,10,18,0.6)" stroke="rgba(120,160,220,0.25)" />
        <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="rgba(120,160,220,0.18)" />
        <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={1.8} style={{filter: `drop-shadow(0 0 4px ${color})`}} />
      </g>
    );
  };

/* A06 — Iterations. Three revisions of a powered mechanism; the trace never settles. */
export const Iterations: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const revs = [0.3, 3.6, 6.9];
  const k = t < revs[1] ? 0 : t < revs[2] ? 1 : 2;
  const lt = t - revs[k];
  const cx = w * 0.5, cy = h * (v ? 0.36 : 0.38), S = Math.min(w, h) * (v ? 0.2 : 0.16);
  const slide = (1 - tl(lt, 0, 0.6, 0, 1, expoOut)) * w * 0.25;
  const schematics = [
    // REV A: rotary crank
    `M ${cx - S},${cy} m 0,0 a ${S * 0.5},${S * 0.5} 0 1,0 ${S},0 a ${S * 0.5},${S * 0.5} 0 1,0 ${-S},0 M ${cx - S * 0.5},${cy} L ${cx + S * 0.9},${cy - S * 0.3} L ${cx + S * 1.6},${cy - S * 0.3}`,
    // REV B: piston in a cylinder
    `M ${cx - S * 1.2},${cy - S * 0.35} L ${cx + S * 0.2},${cy - S * 0.35} L ${cx + S * 0.2},${cy + S * 0.35} L ${cx - S * 1.2},${cy + S * 0.35} Z M ${cx - S * 0.6},${cy - S * 0.3} L ${cx - S * 0.6},${cy + S * 0.3} M ${cx - S * 0.6},${cy} L ${cx + S * 1.6},${cy}`,
    // REV C: gear pair
    `M ${cx - S * 0.55},${cy} m ${-S * 0.5},0 a ${S * 0.5},${S * 0.5} 0 1,0 ${S},0 a ${S * 0.5},${S * 0.5} 0 1,0 ${-S},0 M ${cx + S * 0.38},${cy} m ${-S * 0.32},0 a ${S * 0.32},${S * 0.32} 0 1,0 ${S * 0.64},0 a ${S * 0.32},${S * 0.32} 0 1,0 ${-S * 0.64},0 M ${cx + S * 0.7},${cy} L ${cx + S * 1.6},${cy}`,
  ];
  const sw = v ? w * 0.84 : w * 0.5, sh = h * (v ? 0.09 : 0.13);
  return (
    <Past>
      <Sheet />
      <svg width={w} height={h} style={{position: 'absolute', transform: `translateX(${slide}px)`, opacity: tl(lt, 0, 0.3)}}>
        <Draw t={lt} t0={0.1} t1={1.6} d={schematics[k]} width={1.8} len={6000} />
        <Scope t={t} x={cx - sw / 2} y={cy + S * 0.9} w={sw} h={sh} erratic={1} draw={tl(lt, 0.5, 1.4)} />
        {/* the revision is ruled out: a thin strike once the trace has shown its irregularity */}
        <Draw t={lt} t0={2.5} t1={2.9} d={`M ${cx - S * 1.5},${cy + S * 0.7} L ${cx + S * 1.9},${cy - S * 0.8}`} color="rgba(154,149,143,0.8)" width={1.4} />
      </svg>
      <At x={v ? 8 : 6} y={usePast().top / h * 100 + (v ? 3 : 7)}><MonoLabel key={k} in={revs[k] + 0.1} size={u * 1.3} color={C.steel}>{`Rev ${'ABC'[k]}`}</MonoLabel></At>
      <Narr i={0}><SerifLine in={0.6} out={3.4} size={u * (v ? 4.6 : 3.9)}>They came back several times.</SerifLine></Narr>
      <Narr i={0}><SerifLine in={3.9} out={6.7} size={u * (v ? 4.6 : 3.9)}>Mechanized ideas. Powered designs.</SerifLine></Narr>
      <Narr i={0}><SerifLine in={7.3} out={10.6} size={u * (v ? 4.6 : 3.9)} italic>None of them did the job.</SerifLine></Narr>
    </Past>
  );
};

/* A07 — Signal. The irregular trace resolves into one even oscillation, and the first orange in the film. */
export const Signal: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const e = 1 - tl(t, 0.6, 2.4, 0, 1, glide);
  const sw = w * (v ? 0.9 : 0.74), sh = h * (v ? 0.16 : 0.3);
  const col = `rgba(${Math.round(190 + 52 * (1 - e))},${Math.round(212 - 106 * (1 - e))},${Math.round(245 - 212 * (1 - e))},0.95)`;
  return (
    <Past>
      <Sheet opacity={1 - tl(t, 2.0, 4.6) * 0.7} />
      <svg width={w} height={h} style={{position: 'absolute'}}>
        <Scope t={t} x={(w - sw) / 2} y={h * (v ? 0.36 : 0.32)} w={sw} h={sh} erratic={e} color={col} />
      </svg>
      <Narr i={0}><TrackIn in={2.6} size={u * (v ? 8 : 6.4)} weight={200} from={0.3} to={0.04}>Amplitude.</TrackIn></Narr>
    </Past>
  );
};

/* A08 — The motion, in 3D: reuses Film One's engineering visualization with this film's narration. */
export const Motion: React.FC = () => {
  const {u, v} = useL();
  return (
    <Past>
      <AmplitudeScene labels={false} text={false} tOffset={2} />
      <Narr i={0}><SerifLine in={0.8} out={4.4} size={u * (v ? 4.2 : 3.6)}>A back-and-forth motion that creates a whipping effect at the tip of the cannula.</SerifLine></Narr>
      <Narr i={0}><SerifLine in={4.9} out={8.6} size={u * (v ? 4.2 : 3.6)} italic>Through a tiny incision, the tissue flowed out gently.</SerifLine></Narr>
    </Past>
  );
};

/* A09 — Necessity. The frame opens; the present begins. */
export const Necessity: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const open = tl(t, 2.4, 5.2, 0, 1, glide);
  const warm = tl(t, 1.6, 6.5, 0, 1, glide);
  return (
    <Past open={open} mark={1 - open}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 70% at 50% 100%, rgba(242,106,33,${0.22 * warm}) 0%, rgba(247,179,43,${0.06 * warm}) 40%, rgba(0,0,0,0) 75%), #020304`}} />
      <AbsoluteFill style={{opacity: warm}}><Haze t={t + 9} w={w} h={h} count={40} seed={5} opacity={0.4} color="255,200,150" /></AbsoluteFill>
      <At x={50} y={v ? 44 : 44} anchor="c" w={v ? 86 : 70}>
        <SerifLine in={0.9} out={7.4} size={u * (v ? 7 : 5.6)}>Necessity is the mother of invention.</SerifLine>
      </At>
    </Past>
  );
};

/* A10 — The device, in the present. Full frame. */
export const DeviceNow: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const light = tl(t, 0.1, 2.0, 0.25, 1, glide);
  const sweep = kf(t, [0.5, 3.0], [-0.15, 1.15], glide);
  const dh = (v ? 0.5 : 0.8) * h;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 70% at ${v ? 50 : 66}% 60%, #141a24 0%, #07090d 55%, #020304 100%)`}}>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 8% at ${v ? 50 : 66}% ${v ? 82 : 88}%, rgba(255,150,80,${0.14 * light}), rgba(0,0,0,0))`}} />
      <div style={{position: 'absolute', left: v ? '50%' : '66%', top: v ? '57%' : '53%', transform: `translate(-50%,-50%) scale(${1 + tl(t, 0, 10, 0, 0.06)})`}}>
        <DevicePlate height={dh} light={light} sweep={sweep} rim={0.5} reflect={0.14} />
      </div>
      <AbsoluteFill style={{opacity: 0.6}}><Haze t={t + 40} w={w} h={h} count={26} seed={8} opacity={0.3} /></AbsoluteFill>
      <At x={v ? 50 : 7} y={v ? 9 : 34} anchor={v ? 'tc' : 'tl'} w={v ? 88 : 46}>
        <MaskRise in={1.0} out={9.4} size={u * (v ? 4.6 : 3.5)} weight={300} align={v ? 'center' : 'left'} lines={['What once required IV or general sedation', 'can now be performed under local anesthesia.']} stagger={0.35} />
      </At>
      <At x={v ? 50 : 7} y={v ? 93 : 60} anchor={v ? 'tc' : 'tl'}>
        <MonoLabel legal in={3.2} out={9.6} size={u * 1.3} color={C.ash} align={v ? 'center' : 'left'}>FDA 510(k) cleared · Minimally invasive</MonoLabel>
      </At>
    </AbsoluteFill>
  );
};

/* A11 — Why it exists. */
export const Exists: React.FC = () => {
  const t = useT(); const {u, v} = useL();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 50%, #0b1220, #000 80%)'}}>
      <At x={50} y={46} anchor="c" w={88}>
        <MaskRise in={0.4} out={3.3} size={u * (v ? 6.6 : 5.4)} weight={200} align="center" lines={["That's why FunSculpting exists."]} />
      </At>
    </AbsoluteFill>
  );
};

export const AccidentEnd: React.FC = () => (
  <EndCard disclaimer="Dramatization based on the company's account of the FunSculpting origin story · Not archival footage · FunSculpting is FDA 510(k) cleared · Individual results and suitability vary" />
);
