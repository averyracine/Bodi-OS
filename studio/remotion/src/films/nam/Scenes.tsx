import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate} from 'remotion';
import {C, F} from '../../lib/tokens';
import {expoOut, glide, kf, tl, hash} from '../../lib/ease';
import {At, HardCut, MaskRise, MonoLabel, TrackIn} from '../../lib/Type';
import {DevicePlate, Haze, LightShaft} from '../../lib/Device';
import {Logo, Vignette} from '../../lib/Finish';
import {flicker} from '../../lib/three/common';
import {RoomShot, useDeviceTexture} from './RoomShot';
import {Stage} from '../../lib/three/Stage';
import {Desk} from '../../lib/three/Desk';
import {Amplitude} from '../../lib/three/Amplitude';
import {System} from '../../lib/three/System';
import TL from '../../../../timeline/not-another-machine.json';

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };
const useL = () => { const {width, height} = useVideoConfig(); const u = Math.min(width, height) / 100; return {u, v: height > width, w: width, h: height}; };

/* S01 — Light on. A fluorescent tube stutters on over an unused room. */
export const LightOn: React.FC = () => {
  const t = useT(); const {u, v} = useL();
  const on = flicker(t - 0.6);
  return (
    <AbsoluteFill>
      <RoomShot cold={on} warm={0} push={tl(t, 0.6, 4, 0, 1, glide)} shot="wide" />
      <At x={v ? 8 : 7} y={v ? 14 : 70} w={v ? 84 : 60}>
        <MaskRise in={1.35} out={3.55} size={u * (v ? 8.4 : 6.4)} weight={200} lines={['A machine', "doesn't build a business."]} stagger={0.85} />
      </At>
      <At x={v ? 8 : 7} y={v ? 9 : 63}><MonoLabel in={1.0} out={3.5} size={u * 1.3} color={C.steel}>Treatment Room 2</MonoLabel></At>
    </AbsoluteFill>
  );
};

/* S02 — The week, mostly open. A schedule on a monitor in a dark office; slots release as we track across. */
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const HOURS = ['9:00', '10:00', '11:00', '12:00', '1:00', '2:00', '3:00', '4:00'];
const booked: Record<string, string> = {'0-1': 'Consult', '1-3': 'Follow-up', '2-0': 'Consult', '3-5': 'Review', '1-6': 'Consult', '4-2': 'Follow-up'};
const releaseAt: Record<string, number> = {'1-3': 1.6, '1-6': 2.4, '3-5': 3.1};
const Grid: React.FC<{t: number; u: number}> = ({t, u}) => (
  <div style={{width: u * 150, padding: u * 3, background: 'linear-gradient(180deg,#0e1624,#0a101b)', borderRadius: u * 0.8,
    boxShadow: `0 0 ${u * 8}px rgba(120,160,220,0.18)`, fontFamily: F.mono}}>
    <div style={{display: 'flex', justifyContent: 'space-between', color: C.steel, fontSize: u * 1.5, letterSpacing: '0.16em', marginBottom: u * 2.2}}>
      <span>TREATMENT ROOM 2</span><span>WEEK OF DEC 8</span>
    </div>
    <div style={{display: 'grid', gridTemplateColumns: `${u * 9}px repeat(5, 1fr)`, gap: u * 0.7}}>
      <div />
      {DAYS.map((d) => <div key={d} style={{color: C.bone, opacity: 0.6, fontSize: u * 1.5, letterSpacing: '0.12em', paddingBottom: u * 0.6}}>{d.toUpperCase()}</div>)}
      {HOURS.map((h, r) => (
        <React.Fragment key={h}>
          <div style={{color: C.steel, fontSize: u * 1.3, paddingTop: u * 0.9}}>{h}</div>
          {DAYS.map((_, c) => {
            const k = `${c}-${r}`; const b = booked[k];
            const rel = releaseAt[k] !== undefined ? tl(t, releaseAt[k], releaseAt[k] + 0.35, 0, 1, expoOut) : 0;
            const filled = b && rel < 1;
            return (
              <div key={k} style={{height: u * 4.6, borderRadius: u * 0.4, padding: `${u * 0.6}px ${u * 0.9}px`, fontSize: u * 1.25, letterSpacing: '0.08em',
                border: `1px solid rgba(125,138,156,${filled ? 0 : 0.22})`,
                background: filled ? `rgba(215,227,244,${0.85 * (1 - rel)})` : 'rgba(255,255,255,0.015)',
                color: filled ? '#0b1220' : 'rgba(125,138,156,0.55)'}}>
                {filled ? b : 'Open'}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  </div>
);
export const Schedule: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const pan = kf(t, [0, 5], [0, 1], glide);
  const scr = (blur: number, mask?: string) => (
    <AbsoluteFill style={{perspective: u * 120, alignItems: 'center', justifyContent: 'center', filter: blur ? `blur(${blur}px)` : undefined,
      WebkitMaskImage: mask, maskImage: mask} as any}>
      <div style={{transform: `translate(${(v ? 18 : 10) * u - pan * (v ? 52 : 22) * u}px, ${-4 * u + pan * 3 * u}px) rotateY(${-24 + pan * 6}deg) rotateX(8deg) scale(${v ? 1.25 : 1.05})`}}>
        <Grid t={t} u={u} />
      </div>
    </AbsoluteFill>
  );
  const focusX = v ? 50 : 52;
  return (
    <AbsoluteFill style={{background: '#030406'}}>
      {scr(u * 0.9)}
      {scr(0, `radial-gradient(ellipse ${v ? 60 : 34}% 60% at ${focusX}% 50%, #000 40%, transparent 85%)`)}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%)'}} />
      <At x={v ? 8 : 7} y={v ? 78 : 76} w={v ? 84 : 60}>
        <MaskRise in={2.2} out={4.6} size={u * (v ? 7.2 : 5.4)} weight={200} lines={['Empty rooms', 'still cost money.']} stagger={0.2} />
      </At>
    </AbsoluteFill>
  );
};

/* S03 — Overhead. Costs keep climbing; revenue stays flat. No numbers (nothing fabricated). */
export const Overhead: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const p = tl(t, 0.2, 4.6, 0, 1, (x) => x);
  const W = 1000, H = 560;
  const cost = (x: number) => 470 - x * 330 - Math.floor(x * 5) * 16;
  const rev = (x: number) => 395 + Math.sin(x * 9) * 7;
  const path = (fn: (x: number) => number, upto: number) => {
    let d = ''; const n = 160;
    for (let i = 0; i <= n * upto; i++) { const x = i / n; d += `${i ? 'L' : 'M'}${40 + x * 920},${fn(x)}`; }
    return d;
  };
  const head = (fn: (x: number) => number) => ({x: 40 + p * 920, y: fn(p)});
  const labels = [['Lease', 0.12], ['Payroll', 0.34], ['Rent', 0.55], ['Insurance', 0.72], ['Supplies', 0.88]] as const;
  const zoom = 1.25 - p * 0.18;
  const cx = (40 + p * 920) / W;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 90% 80% at 50% 55%, #0b111b, #020304)'}}>
      <AbsoluteFill style={{transform: `scale(${v ? zoom * 1.6 : zoom}) translateX(${(0.5 - cx) * (v ? 55 : 18)}%)`, transformOrigin: '50% 55%'}}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{width: '100%', height: '100%'}} preserveAspectRatio="xMidYMid meet">
          <defs>
            <filter id="glow"><feGaussianBlur stdDeviation="3.5" /></filter>
            <linearGradient id="gap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9c4e0" stopOpacity="0.09" /><stop offset="1" stopColor="#a9c4e0" stopOpacity="0" /></linearGradient>
          </defs>
          {Array.from({length: 9}).map((_, i) => <line key={i} x1={40} x2={960} y1={90 + i * 50} y2={90 + i * 50} stroke="#7d8a9c" strokeOpacity={0.08} />)}
          <path d={path(rev, p)} stroke="#9a958f" strokeWidth={2} fill="none" opacity={0.8} />
          <path d={path(cost, p)} stroke="#dce8ff" strokeWidth={2.4} fill="none" filter="url(#glow)" opacity={0.7} />
          <path d={path(cost, p)} stroke="#eef4ff" strokeWidth={1.6} fill="none" />
          <circle cx={head(cost).x} cy={head(cost).y} r={5} fill="#fff" filter="url(#glow)" />
          <circle cx={head(rev).x} cy={head(rev).y} r={3.5} fill="#cfc9c2" />
          {labels.map(([name, at]) => {
            const o = tl(p, at, at + 0.06, 0, 1, expoOut);
            return <text key={name} x={40 + at * 920 + 8} y={cost(at) - 14} fill="#a9b6c8" fontFamily="JBMono" fontSize={13} letterSpacing={2.4} opacity={o * 0.85}>{name.toUpperCase()}</text>;
          })}
          <text x={40 + p * 920 + 10} y={rev(p) + 26} fill="#9a958f" fontFamily="JBMono" fontSize={12} letterSpacing={2.4} opacity={tl(t, 1.6, 2.2)}>REVENUE</text>
        </svg>
      </AbsoluteFill>
      <At x={v ? 8 : 7} y={v ? 12 : 12} w={86}>
        <MaskRise in={0.6} out={4.4} size={u * (v ? 7.2 : 5.4)} weight={200} lines={['Costs keep climbing.']} />
      </At>
      <At x={v ? 8 : 7} y={v ? 19.5 : 21} w={86}>
        <HardCut in={2.3} out={4.85} size={u * (v ? 7.2 : 5.4)} weight={200} color={C.ash}>Revenue doesn't.</HardCut>
      </At>
    </AbsoluteFill>
  );
};

/* S04 — 11:48 PM. The owner's desk. Three questions, cut on the pulse. */
export const LateNight: React.FC = () => {
  const t = useT(); const {u, v} = useL();
  const push = tl(t, 0, 6, 0, 1, glide);
  const cam = v
    ? {pos: [-0.05 + push * 0.05, 0.42 - push * 0.06, 0.95 - push * 0.25] as [number, number, number], target: [0.02, 0.06, -0.08] as [number, number, number], fov: 46}
    : {pos: [-0.62 + push * 0.12, 0.34 - push * 0.05, 0.78 - push * 0.2] as [number, number, number], target: [0.02, 0.07, -0.08] as [number, number, number], fov: 30};
  const q: [string, number, number][] = [['Another device?', 1.0, 2.35], ['Another vendor?', 2.35, 3.7], ['Another learning curve?', 3.7, 5.9]];
  return (
    <AbsoluteFill>
      <Stage cam={cam} env={0.015} bloom={0.7} focus={v ? 0.95 : 0.85} focusRange={0.25} bokeh={5} aoRadius={0.12}>
        <Desk lamp={1} screen={0.95 + Math.sin(t * 3.1) * 0.02} />
      </Stage>
      <At x={v ? 8 : 6} y={v ? 9 : 8}><MonoLabel in={0.25} out={5.8} size={u * 1.4} color={C.steel}>11:48 PM</MonoLabel></At>
      {q.map(([s, a, b]) => (
        <At key={s} x={v ? 8 : 67} y={v ? 72 : 20} w={v ? 84 : 34}>
          <HardCut in={a} out={b} size={u * (v ? 7.4 : 5.2)} weight={200}>{s}</HardCut>
        </At>
      ))}
    </AbsoluteFill>
  );
};

/* S05 — Covered. The conflict line lands in the dark. */
export const Covered: React.FC = () => {
  const t = useT(); const {u, v} = useL();
  const off = t < 2.8 ? 1 : 0;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {off > 0 && <RoomShot cold={1} warm={0} shot="machine" push={tl(t, 0, 2.8, 0, 1, glide)} />}
      <At x={v ? 8 : 7} y={v ? 14 : 74} w={86}>
        <MaskRise in={0.4} out={2.6} size={u * (v ? 7.6 : 5.6)} weight={200} lines={['Buying equipment is easy.']} />
      </At>
      <At x={v ? 50 : 50} y={50} anchor="c" w={90}>
        <HardCut in={3.0} size={u * (v ? 7.6 : 5.6)} weight={200} align="center">Building a service line isn't.</HardCut>
      </At>
    </AbsoluteFill>
  );
};

/* S06 — Ignition. The S of the logo becomes a filament of light; we push through it. */
export const Ignition: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const draw = tl(t, 0.55, 1.15, 0, 1, expoOut);
  const glow = tl(t, 1.0, 1.4, 0, 1, expoOut) * (1 - tl(t, 2.4, 3, 0, 0.6));
  const push = tl(t, 1.6, 3.0, 1, 9, (x) => x * x * x);
  const fade = 1 - tl(t, 2.55, 3.0, 0, 1);
  const len = 1000;
  return (
    <AbsoluteFill style={{background: '#000', alignItems: 'center', justifyContent: 'center'}}>
      <svg viewBox="-200 -300 400 600" style={{height: '78%', transform: `scale(${push})`, opacity: fade, overflow: 'visible'}}>
        <defs>
          <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.ember} /><stop offset="1" stopColor={C.gold} /></linearGradient>
          <filter id="b1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
          <filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28" /></filter>
        </defs>
        {[['b2', 14, 0.55 * glow], ['b1', 6, 0.9], ['', 2.2, 1]].map(([f, sw, o], i) => (
          <path key={i} d="M 90 -270 C -60 -170, -80 -60, -10 20 C 60 100, 40 200, -110 280" fill="none" stroke="url(#sg)" strokeWidth={sw as number}
            strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} opacity={o as number} filter={f ? `url(#${f})` : undefined} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/* S07 — The reveal. The real device emerges under a moving blade of light. */
export const Reveal: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const light = tl(t, 0.2, 2.6, 0, 1, glide);
  const sweep = kf(t, [0.4, 3.2], [-0.15, 1.15], glide);
  const push = 1 + tl(t, 0, 8, 0, 0.07, glide);
  const dh = (v ? 0.52 : 0.84) * h;
  return (
    <AbsoluteFill style={{background: `radial-gradient(ellipse 60% 70% at ${v ? 50 : 63}% 62%, #101826 0%, #070a10 55%, #020304 100%)`}}>
      {/* floor horizon glow */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse 40% 8% at ${v ? 50 : 63}% ${v ? 84 : 88}%, rgba(255,150,80,${0.12 * light}), rgba(0,0,0,0))`}} />
      <div style={{position: 'absolute', left: v ? '50%' : '63%', top: v ? '58%' : '53%', transform: `translate(-50%,-50%) scale(${push})`}}>
        <DevicePlate height={dh} light={light} sweep={sweep} rim={tl(t, 0.1, 1.2, 0, 0.75) * (0.6 + 0.4 * (1 - light))} reflect={0.14} />
      </div>
      <AbsoluteFill style={{opacity: 0.7}}><Haze t={t + 27} w={w} h={h} count={30} seed={4} opacity={0.35} /></AbsoluteFill>
      <At x={v ? 50 : 7} y={v ? 10 : 36} anchor={v ? 'tc' : 'tl'} w={v ? 90 : 42}>
        <TrackIn in={2.4} out={7.6} size={u * (v ? 9 : 7.2)} weight={200} align={v ? 'center' : 'left'}>FunSculpting</TrackIn>
      </At>
      <At x={v ? 50 : 7} y={v ? 18 : 49} anchor={v ? 'tc' : 'tl'} w={v ? 86 : 40}>
        <MaskRise in={3.9} out={7.6} size={u * (v ? 4.4 : 3.1)} weight={300} color={C.bone} align={v ? 'center' : 'left'} lines={['One platform.', 'Multiple clinical applications.']} stagger={0.25} />
      </At>
      <At x={v ? 50 : 7} y={v ? 92 : 64} anchor={v ? 'tc' : 'tl'}>
        <MonoLabel in={5.4} out={7.6} size={u * 1.3} legal color={C.ash} align={v ? 'center' : 'left'}>FDA 510(k) cleared · Minimally invasive</MonoLabel>
      </At>
    </AbsoluteFill>
  );
};

/* S08 — Amplitude. Engineered around one motion. */
export const AmplitudeScene: React.FC<{tOffset?: number; energy?: number; whip?: number; erratic?: number; warm?: number; labels?: boolean; text?: boolean}> =
  ({tOffset = 0, energy = 1, whip = 1, erratic = 0, warm = 1, labels = true, text = true}) => {
    const t = useT(); const {u, v} = useL();
    const dolly = tl(t, 0, 6, 0, 1, glide);
    const cam = v
      ? {pos: [1.05 - dolly * 0.15, 0.25, 2.1 - dolly * 0.2] as [number, number, number], target: [0.92, 0, 0] as [number, number, number], fov: 40}
      : {pos: [1.6 - dolly * 0.35, 0.22, 1.35 - dolly * 0.12] as [number, number, number], target: [0.75, 0, 0] as [number, number, number], fov: 30};
    return (
      <AbsoluteFill>
        <Stage cam={cam} env={0.06} bloom={0.32} focus={v ? 2.05 : 1.45} focusRange={0.35} bokeh={5} background="#05070b" aoRadius={0.15}>
          <Amplitude t={t + tOffset} energy={energy} whip={whip} erratic={erratic} warm={warm} />
        </Stage>
        <Vignette strength={0.6} />
        <AbsoluteFill style={{background: v ? 'linear-gradient(0deg, rgba(4,6,10,0.85) 0%, rgba(4,6,10,0) 42%)' : 'radial-gradient(70% 60% at 0% 100%, rgba(4,6,10,0.88) 0%, rgba(4,6,10,0) 70%)'}} />
        {labels && <>
          <At x={v ? 8 : 7} y={v ? 66 : 64}><MonoLabel in={1.0} out={5.7} size={u * 1.25} color={C.bone}>Amplitude</MonoLabel></At>
          <At x={v ? 8 : 7} y={v ? 68.5 : 68}><MonoLabel in={1.4} out={5.7} size={u * 1.05} color={C.steel}>Reciprocating motion · whip at the tip</MonoLabel></At>
        </>}
        {text && <At x={v ? 8 : 7} y={v ? 74 : 74} w={86}>
          <MaskRise in={1.8} out={5.6} size={u * (v ? 7 : 5.2)} weight={200} lines={['Engineered around', 'one motion.']} stagger={0.2} />
        </At>}
      </AbsoluteFill>
    );
  };

/* S09+S10 — Not the point → the system. The business is built, literally, around the machine. */
export const SystemScene: React.FC<{mode?: 'full' | 'fast' | 'flash'}> = ({mode = 'full'}) => {
  const t0 = useT(); const {u, v} = useL();
  // cutdowns compress the build: remap scene time so the camera is already craned and pillars rise faster
  const fast = mode !== 'full';
  const t = fast ? 3.9 + t0 : t0;
  const tex = useDeviceTexture();
  const crane = kf(t, [0, 3.8, 15], [0, 0.8, 1], glide);
  const orbit = kf(t, [3.5, 15], [0, 1], glide);
  const a = -0.18 + orbit * 0.36;
  // vertical: crane up into a steeper overhead so the full ring fits the narrow frame
  const dist = (v ? 4.6 : 3.4) + crane * (v ? 3.0 : 4.4);
  const elev = 0.85 + crane * (v ? 10.5 : 2.6);
  const cam = {pos: [Math.sin(a) * dist, elev, Math.cos(a) * dist] as [number, number, number], target: [0, 0.55 - crane * 0.2, -0.4 * crane] as [number, number, number], fov: v ? 50 : 32};
  const step = mode === 'flash' ? 0.34 : 0.62;
  const times = fast ? TL.pillars.map((_, i) => 3.9 + 0.25 + i * step) : TL.hits.filter((x) => x.type === 'pillar').map((x) => x.t - 41);
  const ringAt = fast ? 3.9 + 0.25 + 6 * step : 54.6 - 41;
  return (
    <AbsoluteFill>
      <Stage cam={cam} env={0.06} bloom={0.9} ao={false} background="#020304" fog={['#020304', 10, 30]}>
        <System t={t} deviceTex={tex} pillars={TL.pillars} times={times} ringAt={ringAt} labelOpacity={0} />
      </Stage>
      <Vignette strength={0.55} />
      <At x={v ? 8 : 7} y={v ? 12 : 12} w={86}>
        {!fast && <MaskRise in={0.7} out={3.9} size={u * (v ? 7 : 5.2)} weight={200} lines={['But the machine', 'was never the point.']} stagger={0.3} />}
      </At>
      {/* index of the six pillars, typeset in sync with each rise */}
      {TL.pillars.map((name, i) => {
        const at = times[i] - (fast ? 3.9 : 0);
        return (
          <At key={name} x={v ? 8 : 6} y={(v ? 9 : 30) + i * (v ? 3.1 : 5.2)}>
            <MonoLabel in={at + 0.15} out={fast ? undefined : 14.6} size={u * (v ? 1.9 : 1.35)} color={i === TL.pillars.length - 1 ? C.bone : C.bone} cps={60}>
              {`0${i + 1}   ${name.toUpperCase()}`}
            </MonoLabel>
          </At>
        );
      })}
      <At x={50} y={v ? 88 : 92.5} anchor="tc" w={90}>
        <MaskRise in={fast ? ringAt + 0.1 : 13.8} out={fast ? 99 : 14.6} size={u * (v ? 5.4 : 3.8)} weight={300} align="center" lines={['A complete service line.']} />
      </At>
    </AbsoluteFill>
  );
};

/* S11 — Economics. Illustrative pricing as columns of light. */
const fmt = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
export const Economics: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  const items = TL.pricing;
  const max = 12000;
  const colW = v ? 18 : 9, gap = v ? 9 : 7;
  const baseY = v ? 72 : 76;
  const maxH = v ? 38 : 42;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 80%, #0d1320, #020304 75%)'}}>
      <At x={v ? 8 : 7} y={v ? 9 : 10}>
        <MaskRise in={0.3} out={7.6} size={u * (v ? 7 : 5.2)} weight={200} lines={['One room.', 'Several high-ticket, cash-pay services.']} stagger={0.35} />
      </At>
      {/* floor line */}
      <div style={{position: 'absolute', left: '8%', right: '8%', top: `${baseY}%`, height: 1, background: 'linear-gradient(90deg, transparent, rgba(238,233,226,0.25), transparent)'}} />
      <div style={{position: 'absolute', left: '50%', top: `${baseY}%`, transform: 'translateX(-50%)', display: 'flex', gap: `${gap}vw`, alignItems: 'flex-end'}}>
        {items.map((it, i) => {
          const start = 1.4 + i * 0.55;
          const p = tl(t, start, start + 1.6, 0, 1, expoOut);
          const hh = (it.value / max) * maxH * h / 100 * p;
          return (
            <div key={it.label} style={{position: 'relative', width: `${colW}vw`, height: 0}}>
              {/* column */}
              <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: hh,
                background: 'linear-gradient(180deg, rgba(247,179,43,0.55) 0%, rgba(242,106,33,0.22) 18%, rgba(242,106,33,0.05) 100%)',
                borderTop: `2px solid ${C.gold}`, boxShadow: `0 -${u * 1.5}px ${u * 5}px rgba(247,179,43,${0.25 * p})`}} />
              {/* reflection */}
              <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: hh * 0.35, background: 'linear-gradient(180deg, rgba(242,106,33,0.12), transparent)'}} />
              {/* value */}
              <div style={{position: 'absolute', bottom: hh + u * 1.6, left: '50%', transform: 'translateX(-50%)', fontFamily: F.display, fontWeight: 200,
                fontSize: u * (v ? 5.2 : 4.2), color: C.bone, opacity: tl(t, start + 0.2, start + 0.6), whiteSpace: 'nowrap', letterSpacing: '-0.02em',
                fontVariantNumeric: 'tabular-nums'}}>{fmt(it.value * p)}</div>
              {/* label */}
              <div style={{position: 'absolute', top: u * 2, left: '50%', transform: 'translateX(-50%)', width: v ? '150%' : '170%', textAlign: 'center', fontFamily: F.mono,
                fontSize: u * (v ? 1.55 : 1.2), letterSpacing: '0.14em', color: C.ash, opacity: tl(t, start + 0.4, start + 0.9), textTransform: 'uppercase', lineHeight: 1.5}}>{it.label}</div>
            </div>
          );
        })}
      </div>
      <At x={50} y={v ? 93 : 93} anchor="tc" w={92}>
        <MonoLabel in={3.6} out={7.7} size={u * (v ? 1.25 : 1.05)} legal color={C.steel} align="center" cps={90}>Illustrative procedure pricing · Not a guarantee of revenue or outcome</MonoLabel>
      </At>
    </AbsoluteFill>
  );
};

/* S12 — Room Two, revisited. Same frame as the opening; now it's owned. */
export const Revisited: React.FC = () => {
  const t = useT(); const {u, v, w, h} = useL();
  return (
    <AbsoluteFill>
      <RoomShot cold={0.12} warm={1} covered={false} push={tl(t, 0, 6, 0.2, 0.75, glide)} shot="wide" />
      <AbsoluteFill style={{mixBlendMode: 'screen', opacity: 0.55}}>
        <LightShaft x={w * 0.98} y={-h * 0.1} angle={52} length={h * 1.6} width={w * 0.22} opacity={0.35} />
        <LightShaft x={w * 1.06} y={-h * 0.05} angle={55} length={h * 1.6} width={w * 0.12} opacity={0.25} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: 0.6}}><Haze t={t + 64} w={w} h={h} count={22} seed={9} opacity={0.3} color="255,214,170" /></AbsoluteFill>
      <AbsoluteFill style={{background: v ? 'linear-gradient(180deg, rgba(5,6,9,0.8) 0%, rgba(5,6,9,0) 30%)' : 'linear-gradient(0deg, rgba(5,6,9,0.86) 0%, rgba(5,6,9,0.55) 22%, rgba(5,6,9,0) 45%)'}} />
      <At x={v ? 8 : 7} y={v ? 12 : 80} w={v ? 84 : 70}>
        <MaskRise in={0.8} out={3.1} size={u * (v ? 7.4 : 5.6)} weight={200} lines={["We didn't just build a machine."]} />
      </At>
      <At x={v ? 8 : 7} y={v ? 12 : 80} w={v ? 84 : 70}>
        <MaskRise in={3.4} out={5.75} size={u * (v ? 7.4 : 5.6)} weight={300} lines={['We built the business around it.']} />
      </At>
    </AbsoluteFill>
  );
};

/* S13 — End card. */
export const EndCard: React.FC<{disclaimer?: string}> = ({disclaimer}) => {
  const t = useT(); const {u, v} = useL();
  const a = tl(t, 0.3, 1.6, 0, 1, expoOut);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 45%, #0b1220, #000 80%)', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{opacity: a, filter: `blur(${(1 - a) * 8}px)`, transform: `translateY(${-u * 4}px) scale(${0.97 + a * 0.03})`}}>
        <Logo width={u * (v ? 62 : 40)} />
      </div>
      <At x={50} y={v ? 60 : 64} anchor="tc">
        <TrackIn in={1.3} size={u * (v ? 4.2 : 2.8)} weight={300} from={0.25} to={0.02}>Book a Practice Growth Call</TrackIn>
      </At>
      <At x={50} y={v ? 66 : 72} anchor="tc"><MonoLabel in={2.1} size={u * (v ? 1.9 : 1.4)} color={C.ash} align="center">funsculpting.com</MonoLabel></At>
      <At x={50} y={v ? 92 : 92} anchor="tc" w={90}>
        <MonoLabel in={2.4} size={u * (v ? 1.15 : 0.95)} legal color={C.steel} align="center" cps={200}>{disclaimer ?? 'Dramatization · Pricing shown is illustrative and varies by market and practice · FunSculpting is FDA 510(k) cleared'}</MonoLabel>
      </At>
    </AbsoluteFill>
  );
};

/* Alternative hook C: the covered machine, a question of recognition. */
export const HookRoom: React.FC<{lines?: string[]}> = ({lines = ['Every practice', 'has a room like this.']}) => {
  const t = useT(); const {u, v} = useL();
  const on = flicker(t - 0.35);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <RoomShot cold={on} warm={0} shot="machine" push={tl(t, 0, 4.5, 0, 1, glide)} />
      <At x={v ? 8 : 7} y={v ? 13 : 70} w={86}>
        <MaskRise in={0.9} out={3.7} size={u * (v ? 8 : 6)} weight={200} lines={lines} stagger={0.5} />
      </At>
    </AbsoluteFill>
  );
};

/* Alternative hook D: price first, honestly labelled. */
export const HookPrice: React.FC = () => {
  const t = useT(); const {u, v} = useL();
  const p = tl(t, 0.25, 1.6, 0, 1, expoOut);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 50%, #0d1320, #000 80%)', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: F.display, fontWeight: 100, fontSize: u * (v ? 24 : 20), color: C.bone, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums',
        opacity: p, filter: `blur(${(1 - p) * 8}px)`}}>{fmt(12000 * p)}</div>
      <At x={50} y={v ? 60 : 66} anchor="tc" w={90}><MonoLabel in={1.0} size={u * (v ? 1.8 : 1.35)} legal color={C.gold} align="center">Illustrative price · Comprehensive fat transfer</MonoLabel></At>
      <At x={50} y={v ? 68 : 76} anchor="tc" w={90}><MaskRise in={1.9} out={3.8} size={u * (v ? 5.6 : 3.8)} weight={300} align="center" lines={['From a room you already have.']} /></At>
    </AbsoluteFill>
  );
};
