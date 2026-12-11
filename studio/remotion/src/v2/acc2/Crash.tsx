import React from 'react';
import {AbsoluteFill} from 'remotion';
import {glide, hash, kf, tl} from '../../lib/ease';
import {DramaMark, usePx, useSec} from '../core';

/*
 * The accident, dramatized: a top-down night highway. A car loses control (no cause is shown: the company's
 * account gives none), skids across the shoulder, strikes the guardrail and leaves the road down the embankment.
 * Flash, a cracked-glass cut, then the aftermath: hazard lights blinking in the dark. Non-graphic; no people.
 * World units are metres; +y is the direction of travel. Timeline (scene seconds):
 *   0.0-2.4 cruising · 2.4-5.15 loss of control · 5.15 guardrail · 5.6 impact · 5.6-6.3 crack · 6.3+ aftermath
 */
export const IMPACT = 5.6;
const LANE = 5.25, RAIL_R = 13.4, EDGE_R = 10.5;
const tx = [0, 2.4, 3.1, 3.9, 4.7, 5.15, 5.6];
const carX = (t: number) => kf(Math.min(t, IMPACT), tx, [LANE, LANE, 4.3, 7.4, 11.0, 13.1, 16.4]);
const carYaw = (t: number) => kf(Math.min(t, IMPACT), tx, [0, 0, 9, -16, -38, -58, -96]); // degrees, + = nose left
const speed = (t: number) => kf(t, [0, 4.7, 5.15, IMPACT], [27, 25, 13, 0]);
const carY = (t: number) => {              // integrate speed (cheap: 48 steps)
  const T = Math.min(t, IMPACT); let y = 0; const n = 48;
  for (let i = 0; i < n; i++) y += speed(((i + 0.5) / n) * T) * (T / n);
  return y;
};
const Y_END = carY(IMPACT);

/** Wheel positions (rear axle) for skid marks, in world metres. */
const rearWheels = (t: number): [number, number][] => {
  const x = carX(t), y = carY(t), a = (carYaw(t) * Math.PI) / 180;
  const fwd = [-Math.sin(a), Math.cos(a)], side = [Math.cos(a), Math.sin(a)];
  return [-0.78, 0.78].map((s) => [x + side[0] * s - fwd[0] * 1.35, y + side[1] * s - fwd[1] * 1.35] as [number, number]);
};

const Car: React.FC<{lightsOn: number; hazard: number; brake: number}> = ({lightsOn, hazard, brake}) => (
  <g>
    {/* headlight cones (drawn first, under the body) */}
    <g opacity={lightsOn} style={{mixBlendMode: 'screen'}}>
      <polygon points="-0.75,2.2 -4.2,26 2.6,26 -0.35,2.2" fill="url(#beamG)" />
      <polygon points="0.35,2.2 -2.6,26 4.2,26 0.75,2.2" fill="url(#beamG)" />
    </g>
    {/* body */}
    <rect x={-0.95} y={-2.3} width={1.9} height={4.6} rx={0.55} fill="#1d222b" stroke="#3a4250" strokeWidth={0.05} />
    <rect x={-0.78} y={0.35} width={1.56} height={1.05} rx={0.25} fill="#4d5a6c" opacity={0.85} />  {/* windscreen */}
    <rect x={-0.72} y={-1.75} width={1.44} height={0.7} rx={0.2} fill="#3c4757" opacity={0.85} />  {/* rear window */}
    <rect x={-0.7} y={-0.95} width={1.4} height={1.2} rx={0.18} fill="#262c37" />                  {/* roof */}
    <line x1={-0.6} y1={-0.9} x2={-0.6} y2={0.2} stroke="#5d6877" strokeWidth={0.04} opacity={0.6} />
    {/* lamps */}
    <circle cx={-0.62} cy={2.22} r={0.16} fill="#fff6e0" opacity={0.4 + 0.6 * lightsOn} />
    <circle cx={0.62} cy={2.22} r={0.16} fill="#fff6e0" opacity={0.4 + 0.6 * lightsOn} />
    <rect x={-0.88} y={-2.33} width={0.42} height={0.12} rx={0.05} fill="#ff2a1a" />
    <rect x={0.46} y={-2.33} width={0.42} height={0.12} rx={0.05} fill="#ff2a1a" />
    <g style={{mixBlendMode: 'screen'}}>
      <ellipse cx={0} cy={-2.6} rx={1.6 + brake} ry={0.7 + brake * 0.6} fill="url(#tailG)" opacity={0.45 + 0.55 * brake} />
      {hazard > 0 && [[-0.9, 2.2], [0.9, 2.2], [-0.9, -2.25], [0.9, -2.25]].map(([x, y], i) =>
        <circle key={i} cx={x} cy={y} r={1.3} fill="url(#hazG)" opacity={hazard} />)}
    </g>
  </g>
);

const World: React.FC<{t: number; camX: number; camY: number; zoom: number; rot: number; w: number; h: number; k0: number; hazard: number; tSim: number}> =
  ({t, camX, camY, zoom, rot, w, h, k0, hazard, tSim}) => {
    const k = k0 * zoom;
    const R = (Math.hypot(w, h) / k) * 0.6 + 4;
    const y0 = camY - R, y1 = camY + R;
    const dashes: React.ReactNode[] = [];
    for (let n = Math.floor(y0 / 18); n <= Math.ceil(y1 / 18); n++) {
      for (const lx of [3.5, 7.0]) dashes.push(<rect key={`${n}-${lx}`} x={lx - 0.08} y={n * 18} width={0.16} height={6} fill="#d9d6cf" opacity={0.75} />);
    }
    const posts: React.ReactNode[] = [];
    for (let n = Math.floor(y0 / 4); n <= Math.ceil(y1 / 4); n++) {
      posts.push(<rect key={`r${n}`} x={RAIL_R - 0.08} y={n * 4} width={0.16} height={0.16} fill="#9aa3ad" />);
      posts.push(<rect key={`m${n}`} x={-0.68} y={n * 4} width={0.16} height={0.16} fill="#9aa3ad" />);
    }
    // overhead light pools along the median every 45 m (cool, faint)
    const pools: React.ReactNode[] = [];
    for (let n = Math.floor(y0 / 45); n <= Math.ceil(y1 / 45); n++) pools.push(<ellipse key={n} cx={2} cy={n * 45 + 10} rx={9} ry={12} fill="url(#poolG)" />);
    // embankment texture: scattered tufts
    const tufts: React.ReactNode[] = [];
    for (let n = Math.floor(y0 / 2.2); n <= Math.ceil(y1 / 2.2); n++) {
      for (let j = 0; j < 3; j++) {
        const s = n * 3 + j; const x = 14 + hash(s) * 14; const yy = n * 2.2 + hash(s + 5) * 2.2;
        tufts.push(<circle key={s} cx={x} cy={yy} r={0.25 + hash(s + 9) * 0.5} fill="#16201a" opacity={0.6} />);
      }
    }
    // skid marks from the rear wheels, 2.6 s -> now
    const skid: string[] = ['', ''];
    if (tSim > 2.6) {
      const n = 40, T = Math.min(tSim, IMPACT);
      for (let i = 0; i <= n; i++) {
        const tt = 2.6 + ((T - 2.6) * i) / n; const wh = rearWheels(tt);
        wh.forEach(([x, y], s) => { skid[s] += `${i ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)} `; });
      }
    }
    const ct = Math.min(tSim, IMPACT);
    const cx = carX(ct), cy = carY(ct), yaw = carYaw(ct);
    const brake = tl(tSim, 2.5, 2.8) * (tSim < 6 ? 1 : 0.6);
    // guardrail damage: a bent section where the car went through
    const bent = tSim > 5.15;
    const yHit = carY(5.15);
    return (
      <svg width={w} height={h} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="asph" x1="0" x2="1"><stop offset="0" stopColor="#0d1117" /><stop offset="1" stopColor="#11151c" /></linearGradient>
          <linearGradient id="bank" x1="0" x2="1"><stop offset="0" stopColor="#141a17" /><stop offset="1" stopColor="#07090a" /></linearGradient>
          <linearGradient id="beamG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="rgba(255,246,224,0.55)" /><stop offset="1" stopColor="rgba(255,246,224,0)" /></linearGradient>
          <radialGradient id="tailG"><stop offset="0" stopColor="rgba(255,40,25,0.8)" /><stop offset="1" stopColor="rgba(255,40,25,0)" /></radialGradient>
          <radialGradient id="hazG"><stop offset="0" stopColor="rgba(255,170,40,0.95)" /><stop offset="1" stopColor="rgba(255,150,30,0)" /></radialGradient>
          <radialGradient id="poolG"><stop offset="0" stopColor="rgba(170,190,220,0.10)" /><stop offset="1" stopColor="rgba(170,190,220,0)" /></radialGradient>
          <radialGradient id="sparkG"><stop offset="0" stopColor="rgba(255,210,120,1)" /><stop offset="1" stopColor="rgba(255,120,30,0)" /></radialGradient>
        </defs>
        <g transform={`translate(${w / 2},${h * 0.5}) rotate(${rot}) scale(${k},${-k}) translate(${-camX},${-camY})`}>
          <rect x={-30} y={y0} width={43.4} height={y1 - y0} fill="url(#asph)" />
          <rect x={-30} y={y0} width={28.5} height={y1 - y0} fill="#0a0d12" />                {/* far carriageway */}
          <rect x={RAIL_R + 0.2} y={y0} width={30} height={y1 - y0} fill="url(#bank)" />       {/* embankment */}
          {tufts}
          {pools}
          <rect x={0.15} y={y0} width={0.15} height={y1 - y0} fill="#d9d6cf" opacity={0.7} />
          <rect x={EDGE_R} y={y0} width={0.15} height={y1 - y0} fill="#d9d6cf" opacity={0.7} />
          {dashes}
          {/* guardrails */}
          <rect x={-0.65} y={y0} width={0.1} height={y1 - y0} fill="#6f7782" />
          {bent ? <>
            <rect x={RAIL_R} y={y0} width={0.1} height={yHit - 3 - y0} fill="#6f7782" />
            <path d={`M${RAIL_R},${yHit - 3} Q${RAIL_R + 1.6},${yHit + 0.5} ${RAIL_R + 0.3},${yHit + 4}`} stroke="#6f7782" strokeWidth={0.1} fill="none" />
            <rect x={RAIL_R} y={yHit + 4} width={0.1} height={y1 - yHit - 4} fill="#6f7782" />
          </> : <rect x={RAIL_R} y={y0} width={0.1} height={y1 - y0} fill="#6f7782" />}
          {posts}
          {/* skid marks */}
          {skid.map((d, i) => d && <path key={i} d={d} stroke="#020304" strokeWidth={0.28} fill="none" opacity={0.85} strokeLinecap="round" />)}
          {/* sparks at the rail */}
          {t > 5.05 && t < 5.7 && Array.from({length: 26}, (_, i) => {
            const age = (t - 5.05) / 0.65; const a = hash(i) * Math.PI * 0.9 - 0.2; const r = age * (2 + hash(i + 3) * 5);
            return <circle key={i} cx={RAIL_R + Math.cos(a) * r * 0.6} cy={yHit + Math.sin(a) * r} r={0.08 + 0.12 * (1 - age)} fill="url(#sparkG)" opacity={1 - age} />;
          })}
          <g transform={`translate(${cx},${cy}) rotate(${yaw})`}>
            <Car lightsOn={1} hazard={hazard} brake={brake} />
          </g>
          {/* dust after leaving the road */}
          {tSim > 5.2 && Array.from({length: 18}, (_, i) => {
            const age = Math.min(1, (t - 5.2) / 3); const r = 0.6 + hash(i) * 1.6 + age * 1.4;
            return <circle key={`d${i}`} cx={cx - 3 + hash(i + 1) * 4} cy={cy - 4 + hash(i + 2) * 5} r={r} fill="rgba(150,160,170,0.022)" />;
          })}
        </g>
      </svg>
    );
  };

/** Atmosphere in screen space: drifting mist specks and a cold vignette. */
const Mist: React.FC<{t: number; w: number; h: number; o?: number}> = ({t, w, h, o = 1}) => (
  <svg width={w} height={h} style={{position: 'absolute', inset: 0, opacity: o}}>
    {Array.from({length: 70}, (_, i) => {
      const x = ((hash(i) * w + t * (8 + hash(i + 1) * 20)) % w); const y = ((hash(i + 2) * h + t * (4 + hash(i + 3) * 10)) % h);
      return <circle key={i} cx={x} cy={y} r={1 + hash(i + 4) * 2.2} fill="rgba(200,212,230,0.18)" />;
    })}
  </svg>
);

/** Radiating crack lines (cracked glass), drawn as the cut. */
const Crack: React.FC<{a: number; w: number; h: number}> = ({a, w, h}) => {
  const cx = w * 0.58, cy = h * 0.42; const L = Math.hypot(w, h) * 0.6;
  return (
    <svg width={w} height={h} style={{position: 'absolute', inset: 0, opacity: a}}>
      {Array.from({length: 16}, (_, i) => {
        const ang = (i / 16) * Math.PI * 2 + hash(i) * 0.3; let x = cx, y = cy; let d = `M${x},${y}`;
        for (let s = 1; s <= 5; s++) { const r = (L * s) / 5 * (0.6 + hash(i * 7 + s) * 0.5); const j = (hash(i * 3 + s) - 0.5) * 0.35;
          x = cx + Math.cos(ang + j) * r; y = cy + Math.sin(ang + j) * r; d += ` L${x.toFixed(1)},${y.toFixed(1)}`; }
        return <path key={i} d={d} stroke="rgba(225,232,240,0.55)" strokeWidth={1.4} fill="none" />;
      })}
      {Array.from({length: 4}, (_, r) => (
        <circle key={r} cx={cx} cy={cy} r={40 + r * 70 + hash(r) * 30} stroke="rgba(225,232,240,0.25)" strokeWidth={1} fill="none" strokeDasharray="30 18" />
      ))}
    </svg>
  );
};

export const Crash: React.FC<{dur: number}> = ({dur}) => {
  const t = useSec(); const {v, w, h} = usePx();
  const k0 = v ? h / 30 : h / 21;
  let body: React.ReactNode;
  if (t < IMPACT) {
    // chase camera: locked ahead of the car while cruising, then lets the car slide forward and right in frame
    // follows the car: the look-ahead shrinks as it slows, and the frame drifts right with the slide
    const camY = carY(t) + kf(t, [0, 2.4, 4.7, IMPACT], v ? [3.0, 3.0, 2.0, 1.0] : [4.5, 4.5, 2.5, 1.0]);
    const camX = (v ? 0.3 : 0.4) * LANE + (v ? 0.7 : 0.6) * carX(t) + (v ? 0 : 1.2);
    const zoom = kf(t, [0, 2.4, IMPACT], [1.0, 1.0, v ? 0.92 : 0.86]);
    const sh = tl(t, 4.9, IMPACT) * 0.6;
    const rot = kf(t, [0, 2.4, IMPACT], [0, 0, -4]) + Math.sin(t * 61) * sh;
    body = <World t={t} tSim={t} camX={camX + Math.sin(t * 47) * sh * 0.3} camY={camY} zoom={zoom} rot={rot} w={w} h={h} k0={k0} hazard={0} />;
  } else {
    // aftermath: closer, slow push, hazards blinking
    const ta = t - IMPACT;
    const blink = (Math.floor((ta - 0.9) / 0.45) % 2 === 0 && ta > 0.9) ? 1 : 0;
    body = <World t={t} tSim={t} camX={carX(IMPACT) - (v ? 0.5 : 2)} camY={Y_END + (v ? 0.5 : 1)} zoom={kf(ta, [0, dur - IMPACT], [1.7, 1.95])} rot={-8 + ta * 0.6} w={w} h={h} k0={k0} hazard={blink} />;
  }
  const flash = t >= IMPACT && t < IMPACT + 0.07;
  const black = t >= IMPACT + 0.07 && t < IMPACT + 0.75;
  const fadeIn = tl(t, 0, 0.5);
  const afterIn = tl(t, IMPACT + 0.75, IMPACT + 1.5, 0, 1, glide);
  const end = 1 - tl(t, dur - 0.35, dur);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: fadeIn * end * (t < IMPACT ? 1 : afterIn)}}>
        {body}
        <Mist t={t} w={w} h={h} o={0.8} />
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 100%)'}} />
      </AbsoluteFill>
      {flash && <AbsoluteFill style={{background: '#f4f6f8'}} />}
      {(black || (t >= IMPACT + 0.07 && t < IMPACT + 1.4)) && <Crack a={(black ? 1 : 1 - afterIn) * 0.9} w={w} h={h} />}
      <DramaMark />
    </AbsoluteFill>
  );
};
