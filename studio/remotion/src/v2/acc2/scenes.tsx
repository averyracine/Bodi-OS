import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile} from 'remotion';
import {expoOut, glide, tl} from '../../lib/ease';
import {DramaMark, FONT, K, Headline, Qual, usePx, useSec} from '../core';
import {EndCard, Label, Logo, Plate, SceneProps, Wash} from '../kit';
import {Crash as CrashFilm} from './Crash';

/* 0 · CRASH — dramatized, non-graphic (Crash.tsx) */
export const Crash: React.FC<SceneProps> = ({dur}) => <CrashFilm dur={dur} />;

/* 0 · ROAD — short night road (reused V1 render), labelled dramatization ---------------------------- */
export const Road: React.FC<SceneProps> = ({dur}) => {
  const t = useSec(); const {v} = usePx();
  return (
    <AbsoluteFill style={{background: '#0b0c0e'}}>
      <AbsoluteFill style={{opacity: tl(t, 0, 0.6) * (1 - tl(t, dur - 0.5, dur))}}>
        <OffthreadVideo src={staticFile(`v2/road_${v ? '9x16' : '16x9'}.mp4`)} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      {v && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: '8.5%', background: '#000'}} />}
      <DramaMark />
    </AbsoluteFill>
  );
};

/* Schematic hand + cannula, side view. x: stroke offset in viewBox units. ----------------------------- */
const HandGrip: React.FC<{x: number; stroke?: string; fill?: string; showCannula?: boolean}> = ({x, stroke = '#E7E4DF', fill = '#2B2F35', showCannula = true}) => (
  <g transform={`translate(${x},0)`}>
    {showCannula && <line x1={520} y1={300} x2={980} y2={300} stroke={stroke} strokeWidth={5} strokeLinecap="round" />}
    {/* handle */}
    <rect x={300} y={276} width={240} height={48} rx={22} fill={fill} stroke={stroke} strokeWidth={3} />
    {/* fist: palm, four curled fingers, thumb (stylised, non-anatomical) */}
    <path d="M 330 250 C 300 200, 330 150, 400 148 L 470 150 C 510 152, 520 190, 515 228 L 512 262 L 340 262 Z" fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={346 + i * 40} y={300} width={40} height={74} rx={20} fill={fill} stroke={stroke} strokeWidth={3} />
    ))}
    <path d="M 470 236 C 510 240, 540 258, 548 286 C 552 300, 540 306, 528 300 C 512 290, 490 280, 466 276 Z" fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
    {/* wrist */}
    <path d="M 330 250 L 150 230 L 150 360 L 340 372" fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
  </g>
);

/* 1 · GRIP — non-graphic reenactment: the long stroke shortens and stalls ----------------------------- */
export const Grip: React.FC<SceneProps> = ({dur}) => {
  const t = useSec(); const {px, v} = usePx();
  const amp = 110 * (1 - tl(t, 1.2, 4.2, 0, 0.82, glide));
  const hitch = Math.sin(t * 2 * Math.PI * 7) * 3 * tl(t, 2.5, 4.0);
  const x = Math.sin(t * 2 * Math.PI * 0.85) * amp + hitch;
  const a = tl(t, 0, 0.5) * (1 - tl(t, dur - 0.4, dur));
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 60% at 50% 45%, #2a2e34 0%, #16181c 100%)'}}>
      <svg viewBox="0 0 1000 600" style={{position: 'absolute', left: v ? '-10%' : '12%', top: v ? '20%' : '8%', width: v ? '120%' : '76%', opacity: a}}>
        <HandGrip x={x - 60} />
      </svg>
      <DramaMark label="Dramatization · schematic" />
    </AbsoluteFill>
  );
};

/* 2 · QUESTION — close view of the device --------------------------------------------------------- */
export const Question: React.FC<SceneProps> = ({lines, dur}) => {
  const {v} = usePx(); const t = useSec();
  return (
    <AbsoluteFill style={{opacity: tl(t, 0, 0.6)}}>
      <Plate shot="close" dur={dur} from={1.0} to={1.12} ox={v ? 58 : 40} oy={v ? 30 : 35} />
      <Wash dir={v ? 'top' : 'left'} strength={0.96} reach={v ? 44 : 50} />
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '4%' : '15%', width: v ? '88%' : '29%'}}>
        <Headline in={lines[0].start} weight={650} size={v ? 96 : 76} style={{lineHeight: 1.04, letterSpacing: '-0.03em'}}>Could a machine do what his hand used to do?</Headline>
      </div>
    </AbsoluteFill>
  );
};

/* 3 · DESIGN — the manual stroke and the handpiece motion, same side view, labelled schematic --------- */
const Panel: React.FC<{title: string; a: number; children: React.ReactNode; note: string; style: React.CSSProperties}> = ({title, a, children, note, style}) => {
  const {px} = usePx();
  return (
    <div style={{position: 'absolute', background: K.white, border: `${px(1.5)}px solid ${K.line}`, borderRadius: px(18), padding: px(30), boxSizing: 'border-box',
      opacity: a, transform: `translateY(${(1 - a) * px(16)}px)`, display: 'flex', flexDirection: 'column', ...style}}>
      <div style={{fontFamily: FONT.display, fontWeight: 650, fontSize: px(64), color: K.charcoal, letterSpacing: '-0.02em'}}>{title}</div>
      <div style={{flex: 1, position: 'relative', minHeight: 0}}>{children}</div>
      <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(44), color: K.slate, lineHeight: 1.15}}>{note}</div>
    </div>
  );
};
export const Design: React.FC<SceneProps> = ({lines, dur}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2, L3] = lines;
  const aA = tl(t, L0.start - 0.4, L0.start + 0.2, 0, 1, expoOut);
  // L1: "close to two hundred designs" counter sits where panel B will land, then gives way to it at L2
  const cA = tl(t, L1.start - 0.3, L1.start + 0.2, 0, 1, expoOut) * (1 - tl(t, L2.start - 0.4, L2.start));
  const count = Math.round(tl(t, L1.start, L1.end - 0.2, 1, 200, glide));
  const aB = tl(t, L2.start - 0.3, L2.start + 0.3, 0, 1, expoOut);
  const dim = 1 - tl(t, L3.start - 0.3, L3.start + 0.3);
  const logoA = tl(t, L3.start - 0.1, L3.start + 0.6, 0, 1, expoOut) * (1 - tl(t, dur - 0.5, dur));
  // A: long manual stroke (company account: 2-4 inches); B: hand nearly still, small fast motion at the tip
  const xA = Math.sin(t * 2 * Math.PI * 0.8) * 70;
  const stroke = '#22252A', fill = '#F1EEE9';
  const ghosts = [0, 1, 2, 3, 4];
  const tipPhase = t * 2 * Math.PI * 2.2;
  const pA = v ? {left: '6%', top: '11%', width: '88%', height: '25%'} : {left: '5%', top: '17%', width: '43%', height: '52%'};
  const pB = v ? {left: '6%', top: '38%', width: '88%', height: '25%'} : {left: '52%', top: '17%', width: '43%', height: '52%'};
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '6%' : '5%', top: v ? '4%' : '6%', opacity: tl(t, 0.1, 0.6) * dim}}>
        <Label color={K.slate} style={{fontSize: px(40)}}>Schematic, not to scale</Label>
      </div>
      <div style={{opacity: dim}}>
        <Panel title="By hand" a={aA} note="Long stroke: about 2–4 inches" style={pA}>
          <svg viewBox="90 110 930 420" preserveAspectRatio="xMidYMid meet" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
            <g transform="translate(0,-20)"><HandGrip x={xA - 120} stroke={stroke} fill={fill} /></g>
            <g stroke={K.accent} strokeWidth={4} fill="none">
              <line x1={330} y1={490} x2={530} y2={490} /><path d="M 345 478 L 330 490 L 345 502 M 515 478 L 530 490 L 515 502" />
            </g>
          </svg>
        </Panel>
        <div style={{position: 'absolute', ...pB, opacity: cA, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          background: K.charcoal, borderRadius: px(18), transform: `scale(${0.96 + 0.04 * cA})`}}>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(v ? 200 : 220), lineHeight: 0.95, letterSpacing: '-0.05em', color: K.white}}>
            {count < 200 ? count : '~200'}</div>
          <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(56), color: 'rgba(255,255,255,0.82)', marginTop: px(16)}}>designs</div>
        </div>
        <Panel title="With the handpiece" a={aB} note="Small, fast motion at the cannula tip" style={pB}>
          <svg viewBox="90 110 930 420" preserveAspectRatio="xMidYMid meet" style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
            <g transform="translate(0,-20)">
              {/* handpiece body: hand stays nearly still */}
              <HandGrip x={-120 + Math.sin(t * 2 * Math.PI * 0.8) * 8} stroke={stroke} fill={fill} showCannula={false} />
              {ghosts.map((g) => {
                const ph = tipPhase - g * 0.35;
                const dy = Math.sin(ph) * 26, dz = Math.cos(ph) * 10;
                return <line key={g} x1={420} y1={300} x2={900 + dz} y2={300 + dy} stroke={g === 0 ? stroke : K.accent} strokeWidth={g === 0 ? 5 : 3}
                  strokeLinecap="round" opacity={g === 0 ? 1 : 0.45 - g * 0.08} />;
              })}
              <ellipse cx={900} cy={300} rx={14} ry={30} fill="none" stroke={K.accent} strokeWidth={3} strokeDasharray="6 6" />
            </g>
          </svg>
        </Panel>
      </div>
      <AbsoluteFill style={{display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: logoA, pointerEvents: 'none'}}>
        <div style={{transform: `translateY(${v ? '-12%' : '-8%'}) scale(${0.96 + 0.04 * logoA})`}}>
          <Logo width={px(v ? 760 : 820)} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* 4 · CLOSE — the real device in the room; CTA shared with the narrator ------------------------------ */
export const Close: React.FC<SceneProps> = ({lines, dur}) => (
  <EndCard dur={dur} headline="Book a Practice Growth Call" support="See the device, and walk through how the service would fit your practice."
    inAt={lines[0].start} supportAt={lines[1].start} supportFirst />
);

export const ACC2_SCENES = {crash: Crash, road: Road, grip: Grip, question: Question, design: Design, close: Close};
