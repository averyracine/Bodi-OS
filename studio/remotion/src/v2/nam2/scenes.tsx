import React from 'react';
import {AbsoluteFill} from 'remotion';
import {glide, expoOut, tl} from '../../lib/ease';
import {FONT, K, T, usePx, useSec} from '../core';
import {Card, EndCard, Logo, Plate, SceneProps, Wash, phraseAt} from '../kit';
import {BOX, ECON, econRows} from './script';

/**
 * Film 1, V3: one idea per screen, set large. Key phrases 96–130 px at 1080, support 52–60 px,
 * qualifications 40 px. No side ledgers: each deliverable gets the whole frame with a drawn icon.
 */
const money = (n: number) => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');

/** Big type block: kicker (accent, small caps-free), hero line, support line. */
export const Big: React.FC<{at: number; kicker?: string; hero: React.ReactNode; support?: React.ReactNode; supportAt?: number; out?: number;
  heroSize?: number; align?: 'left' | 'center'; dark?: boolean}> = ({at, kicker, hero, support, supportAt, out, heroSize = 112, align = 'left', dark}) => {
  const {px} = usePx();
  const ink = dark ? K.white : K.charcoal;
  return (
    <div style={{textAlign: align}}>
      {kicker && <T in={at - 0.1} out={out} size={44} weight={600} color={K.accent} align={align}>{kicker}</T>}
      {kicker && <div style={{height: px(18)}} />}
      <T in={at} out={out} size={heroSize} weight={650} color={ink} align={align} style={{lineHeight: 1.02, letterSpacing: '-0.03em'}}>{hero}</T>
      {support && <div style={{height: px(30)}} />}
      {support && <T in={supportAt ?? at + 0.5} out={out} size={56} weight={500} color={dark ? 'rgba(255,255,255,0.85)' : K.slate} align={align} style={{lineHeight: 1.18}}>{support}</T>}
    </div>
  );
};

/* Drawn icons (stroke, line-on). 100×100 box. ------------------------------------------------- */
const ICONS: Record<string, string[]> = {
  cap: ['M8 40 L50 22 L92 40 L50 58 Z', 'M26 48 V68 C26 76 74 76 74 68 V48', 'M92 40 V64', 'M88 64 h8 v8 h-8 Z'],
  phone: ['M30 10 h40 a6 6 0 0 1 6 6 v68 a6 6 0 0 1 -6 6 h-40 a6 6 0 0 1 -6 -6 v-68 a6 6 0 0 1 6 -6 Z', 'M42 18 h16', 'M44 80 h12',
    'M36 38 h28', 'M36 48 h20', 'M36 58 h24'],
  doc: ['M24 8 h36 l18 18 v66 h-54 Z', 'M60 8 v18 h18', 'M34 44 h32', 'M34 54 h32', 'M34 64 h20', 'M50 80 l6 6 l12 -14'],
  people: ['M36 40 a12 12 0 1 0 0.1 0 Z', 'M14 84 c0 -16 10 -26 22 -26 c12 0 22 10 22 26', 'M70 36 a10 10 0 1 0 0.1 0 Z', 'M62 58 c12 -4 26 6 26 24'],
  mega: ['M14 42 v18 h12 l40 18 v-54 l-40 18 Z', 'M26 60 l6 24 h10 l-4 -22', 'M78 38 c6 4 6 22 0 26', 'M86 30 c10 8 10 34 0 42'],
};
export const Icon: React.FC<{name: string; at: number; size: number; color?: string; draw?: number}> = ({name, at, size, color = K.charcoal, draw = 0.9}) => {
  const t = useSec();
  const d = tl(t, at, at + draw, 0, 1, glide);
  if (d <= 0) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
      {ICONS[name].map((p, i) => (
        <path key={i} d={p} pathLength={1} fill="none" stroke={color} strokeWidth={4.2} strokeLinecap="round" strokeLinejoin="round"
          strokeDasharray={1} strokeDashoffset={1 - tl(d, i * 0.12, Math.min(1, 0.55 + i * 0.12), 0, 1)} />
      ))}
    </svg>
  );
};

/* 0 · OPEN — the empty room; one line, big ------------------------------------------------------ */
export const Open: React.FC<SceneProps> = ({lines, dur}) => {
  const t = useSec(); const {px, v} = usePx();
  const fadeIn = tl(t, 0, 0.6, 0, 1);
  const q = lines[1].start;
  return (
    <AbsoluteFill style={{opacity: fadeIn}}>
      <Plate shot="empty" dur={dur} from={1.0} to={1.1} ox={45} oy={55} />
      <Wash dir={v ? 'top' : 'left'} strength={0.94} reach={v ? 66 : 62} />
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '7%' : '17%', width: v ? '86%' : '50%'}}>
        <Big at={lines[0].start} out={q - 0.3} hero="An empty treatment room still costs money." heroSize={v ? 112 : 104} />
        <div style={{position: 'absolute', top: 0, left: 0, right: 0}}>
          <Big at={q + 0.1} kicker="Before you buy another device" hero="Ask what it takes to build a service around it." heroSize={v ? 96 : 88} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 1 · ROOM — no surgery center; your existing room ---------------------------------------------- */
export const Room: React.FC<SceneProps> = ({lines, dur}) => {
  const {px, v} = usePx();
  const L = lines[0];
  return (
    <AbsoluteFill>
      <Plate shot="empty" dur={dur} from={1.1} to={1.16} ox={55} oy={55} />
      <Wash dir={v ? 'top' : 'left'} strength={0.94} reach={v ? 66 : 62} />
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '7%' : '16%', width: v ? '86%' : '52%'}}>
        <Big at={L.start} hero="No surgery center needed." support="It fits a treatment room you already have." supportAt={phraseAt(L, 'It fits')} heroSize={v ? 120 : 112} />
        <div style={{height: px(36)}} />
        <T in={phraseAt(L, 'It fits') + 0.8} size={40} weight={450} color={K.mute}>Facility requirements vary by state.</T>
      </div>
    </AbsoluteFill>
  );
};

/* 2 · REVEAL — the real device in the clinical room --------------------------------------------- */
export const Reveal: React.FC<SceneProps> = ({lines, dur}) => {
  const {px, v} = usePx();
  const L = lines[0];
  return (
    <AbsoluteFill>
      <Plate shot="device" dur={dur} from={1.0} to={1.07} ox={v ? 58 : 62} oy={v ? 45 : 55} />
      <Wash dir={v ? 'top' : 'left'} strength={0.93} reach={v ? 40 : 54} />
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '5%' : '14%', width: v ? '86%' : '44%'}}>
        <Logo width={px(v ? 520 : 480)} />
        <div style={{height: px(34)}} />
        <T in={phraseAt(L, 'minimally') - 0.1} size={v ? 80 : 76} weight={650} style={{lineHeight: 1.04, letterSpacing: '-0.025em'}}>Minimally invasive body contouring</T>
        <div style={{height: px(26)}} />
        <T in={phraseAt(L, 'done awake')} size={56} weight={500} color={K.slate}>Patient awake · local anesthesia</T>
      </div>
      <div style={{position: 'absolute', right: v ? '5%' : '4%', bottom: v ? '21%' : '5%'}}>
        <T in={0.6} size={32} weight={450} color={K.slate} style={{background: 'rgba(255,255,255,0.88)', padding: `${px(5)}px ${px(16)}px`, borderRadius: px(6)}}>Product photo, rendered room</T>
      </div>
    </AbsoluteFill>
  );
};

/* 3 · DIFF — no heat, no freezing: physical removal --------------------------------------------- */
export const Diff: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const L = lines[0];
  const rows = [
    {mark: '×', text: 'No heat', at: L.start, col: K.mute},
    {mark: '×', text: 'No freezing', at: phraseAt(L, 'No freezing'), col: K.mute},
    {mark: '✓', text: 'Physical removal', at: phraseAt(L, 'A vibration'), col: K.accent},
  ];
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '8%' : '9%', top: v ? '9%' : '20%', width: v ? '84%' : '82%'}}>
        {rows.map((r, i) => {
          const a = tl(t, r.at - 0.05, r.at + 0.5, 0, 1, expoOut);
          const strike = i < 2 ? tl(t, r.at + 0.45, r.at + 0.85, 0, 1, glide) : 0;
          return (
            <div key={r.text} style={{display: 'flex', alignItems: 'center', gap: px(40), marginTop: px(i ? (v ? 46 : 30) : 0), opacity: a,
              transform: `translateX(${(1 - a) * px(30)}px)`}}>
              <div style={{width: px(v ? 130 : 120), height: px(v ? 130 : 120), borderRadius: '50%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: i === 2 ? K.accent : K.mist, color: i === 2 ? K.white : K.slate, fontFamily: FONT.display, fontWeight: 700, fontSize: px(80)}}>{r.mark}</div>
              <div style={{position: 'relative', fontFamily: FONT.display, fontWeight: 650, fontSize: px(i === 2 ? (v ? 112 : 120) : (v ? 112 : 120)),
                letterSpacing: '-0.03em', lineHeight: 1.0, color: i === 2 ? K.charcoal : K.slate}}>
                {r.text}
                {i < 2 && <div style={{position: 'absolute', left: 0, top: '54%', height: px(8), width: `${strike * 100}%`, background: K.loss, borderRadius: px(4)}} />}
              </div>
            </div>
          );
        })}
        <div style={{height: px(v ? 60 : 44)}} />
        <T in={phraseAt(L, 'A vibration') + 0.6} size={56} weight={500} color={K.slate}>A vibration-assisted cannula removes the fat.</T>
      </div>
    </AbsoluteFill>
  );
};

/* 4 · FEES — no per-use fee --------------------------------------------------------------------- */
export const Fees: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const L = lines[0];
  const dAt = phraseAt(L, 'Disposables');
  const a = tl(t, L.start, L.start + 0.6, 0, 1, expoOut);
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '8%' : '9%', top: v ? '10%' : '24%', width: v ? '84%' : '82%', display: 'flex',
        flexDirection: v ? 'column' : 'row', gap: px(v ? 60 : 110), alignItems: v ? 'flex-start' : 'flex-end'}}>
        <div style={{opacity: a, transform: `scale(${0.92 + 0.08 * a})`, transformOrigin: 'left bottom'}}>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(300), lineHeight: 0.9, letterSpacing: '-0.05em', color: K.charcoal}}>$0</div>
          <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(72), color: K.accent, marginTop: px(16)}}>per-use fee</div>
        </div>
        <div style={{paddingBottom: px(v ? 0 : 10)}}>
          <T in={dAt} size={56} weight={500} color={K.slate}>Disposables</T>
          <div style={{height: px(10)}} />
          <T in={dAt + 0.2} size={112} weight={650} style={{letterSpacing: '-0.03em', lineHeight: 1}}>~$250</T>
          <div style={{height: px(10)}} />
          <T in={dAt + 0.4} size={56} weight={500} color={K.slate}>per case</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 5 · BUSINESS IN A BOX — one deliverable per screen, then the quote ------------------------------ */
export const Box: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2, L3, L4] = lines;
  const at: Record<string, number> = {training: L1.start, desk: L2.start, forms: L3.start, launch: phraseAt(L3, 'launch')};
  const items = BOX.map((b) => ({...b, at: at[b.id]}));
  const quoteAt = L4.start - 0.15;
  const curIdx = t >= quoteAt ? -2 : [...items].map((b) => t >= b.at - 0.05).lastIndexOf(true);
  const cur = curIdx >= 0 ? items[curIdx] : null;
  const since = cur ? cur.at - 0.05 : curIdx === -2 ? quoteAt : 0;
  const f = tl(t, since, since + 0.5, 0, 1, expoOut);
  const titleA = tl(t, 0.05, 0.6, 0, 1, expoOut);
  // the four icons line up under the title while the line is read, then the strip becomes a progress row
  const strip = (
    <div style={{display: 'flex', gap: px(v ? 26 : 34), justifyContent: 'flex-start'}}>
      {items.map((b, i) => {
        const done = curIdx === -2 || i < curIdx; const on = i === curIdx;
        const s = px(curIdx === -1 ? (v ? 170 : 160) : (v ? 92 : 84));
        return (
          <div key={b.id} style={{width: s + px(36), height: s + px(36), borderRadius: px(24), display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: on ? K.accent : done ? K.white : K.white, border: `${px(2)}px solid ${on ? K.accent : K.line}`, opacity: curIdx === -1 ? tl(t, 0.3 + i * 0.25, 0.8 + i * 0.25) : 1}}>
            <Icon name={b.icon} at={0.3 + i * 0.25} size={s} color={on ? K.white : done ? K.slate : K.charcoal} />
          </div>
        );
      })}
    </div>
  );
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '6%' : '8%', width: v ? '86%' : '88%'}}>
        <div style={{display: 'flex', flexDirection: curIdx === -1 ? 'column' : (v ? 'column' : 'row'), gap: px(curIdx === -1 ? 50 : 28),
          alignItems: curIdx === -1 || v ? 'flex-start' : 'center', justifyContent: 'space-between'}}>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(curIdx === -1 ? (v ? 120 : 128) : 64), letterSpacing: '-0.03em', lineHeight: 1,
            color: K.charcoal, opacity: titleA}}>Business in a box</div>
          {curIdx !== -2 && strip}
        </div>
      </div>
      {cur && (
        <div key={cur.id} style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '31%' : '34%', width: v ? '86%' : '84%', opacity: f,
          transform: `translateY(${(1 - f) * px(30)}px)`, display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(v ? 40 : 70), alignItems: v ? 'flex-start' : 'center'}}>
          <div style={{width: px(v ? 300 : 320), height: px(v ? 300 : 320), borderRadius: px(40), background: K.white, border: `${px(2)}px solid ${K.line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: `0 ${px(18)}px ${px(48)}px rgba(34,37,42,0.10)`}}>
            <Icon name={cur.icon} at={cur.at} size={px(v ? 210 : 220)} color={K.accent} draw={0.8} />
          </div>
          <div>
            <div style={{fontFamily: FONT.display, fontWeight: 650, fontSize: px(v ? 104 : 108), letterSpacing: '-0.03em', lineHeight: 1.02, color: K.charcoal}}>{cur.title}</div>
            <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(56), lineHeight: 1.2, color: K.slate, marginTop: px(28), textWrap: 'balance' as any}}>{cur.detail}</div>
          </div>
        </div>
      )}
      {curIdx === -2 && (
        <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '24%' : '30%', width: v ? '86%' : '80%', opacity: f, transform: `translateY(${(1 - f) * px(24)}px)`}}>
          <div style={{width: px(120), height: px(10), background: K.accent, borderRadius: px(5), marginBottom: px(44)}} />
          <div style={{fontFamily: FONT.display, fontWeight: 650, fontSize: px(v ? 104 : 100), letterSpacing: '-0.03em', lineHeight: 1.06, color: K.charcoal, textWrap: 'balance' as any}}>
            You went to medical school to practice medicine, <span style={{color: K.accent}}>not marketing.</span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* 6 · TRAINING — the four-step path (MFAQ #22) ---------------------------------------------------- */
export const Training: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1] = lines;
  const steps = [
    {n: '40', unit: 'hours', what: 'Coursework', at: phraseAt(L0, 'forty')},
    {n: '10', unit: 'videos', what: 'Procedure videos', at: phraseAt(L0, 'ten')},
    {n: '2', unit: 'live cases', what: 'Supervised', at: phraseAt(L0, 'two')},
    {n: '4', unit: 'cases', what: 'Proctored in your office', at: phraseAt(L1, 'four')},
  ];
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '6%' : '9%'}}>
        <T in={0.1} size={v ? 96 : 88} weight={700} style={{letterSpacing: '-0.03em'}}>Provider training</T>
      </div>
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '18%' : '33%', width: v ? '86%' : '88%', display: 'flex',
        flexDirection: v ? 'column' : 'row', gap: px(v ? 26 : 26)}}>
        {steps.map((s, i) => {
          const a = tl(t, s.at - 0.15, s.at + 0.4, 0, 1, expoOut);
          const last = i === 3;
          return (
            <div key={s.what} style={{flex: 1, opacity: 0.12 + 0.88 * a, transform: `translateY(${(1 - a) * px(24)}px)`, background: last ? K.charcoal : K.white,
              borderRadius: px(26), border: `${px(2)}px solid ${last ? K.charcoal : K.line}`, padding: px(v ? 30 : 36), boxSizing: 'border-box',
              display: 'flex', flexDirection: v ? 'row' : 'column', alignItems: v ? 'center' : 'flex-start', gap: px(v ? 34 : 0)}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: px(12), minWidth: v ? px(300) : undefined}}>
                <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(v ? 120 : 150), lineHeight: 0.95, letterSpacing: '-0.04em', color: last ? K.white : K.accent}}>{s.n}</div>
                <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(44), color: last ? 'rgba(255,255,255,0.8)' : K.slate}}>{s.unit}</div>
              </div>
              <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(v ? 54 : 50), lineHeight: 1.1, color: last ? K.white : K.charcoal, marginTop: px(v ? 0 : 22)}}>{s.what}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* 7 · PATIENTS — first consults may already be in your chart -------------------------------------- */
export const Patients: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const L = lines[0];
  const steps = [
    {text: 'Patients already in your chart', at: L.start + 0.2},
    {text: 'GLP-1 patients with stubborn areas', at: phraseAt(L, 'like GLP-1')},
    {text: 'Consult: body contouring, if eligible', at: phraseAt(L, 'left with') + 0.3},
  ];
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '6%' : '8%', width: v ? '86%' : '88%'}}>
        <T in={0.1} size={v ? 96 : 88} weight={700} style={{letterSpacing: '-0.03em'}}>Your first patients</T>
        <div style={{height: px(v ? 60 : 44)}} />
        {steps.map((s, i) => {
          const a = tl(t, s.at - 0.1, s.at + 0.45, 0, 1, expoOut);
          return (
            <div key={s.text} style={{opacity: a, transform: `translateX(${(1 - a) * px(26)}px)`}}>
              {i > 0 && <div style={{marginLeft: px(42), height: px(v ? 50 : 30), width: px(5), background: K.line, borderRadius: px(3)}} />}
              <div style={{display: 'flex', alignItems: 'center', gap: px(32)}}>
                <div style={{width: px(88), height: px(88), borderRadius: '50%', flexShrink: 0, background: i === 2 ? K.accent : K.white,
                  border: `${px(3)}px solid ${i === 2 ? K.accent : K.charcoal}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: FONT.display, fontWeight: 700, fontSize: px(48), color: i === 2 ? K.white : K.charcoal}}>{i + 1}</div>
                <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(v ? 66 : 68), lineHeight: 1.1, letterSpacing: '-0.015em', color: K.charcoal}}>{s.text}</div>
              </div>
            </div>
          );
        })}
        <div style={{height: px(v ? 60 : 40)}} />
        <T in={steps[2].at + 0.6} size={40} weight={450} color={K.mute}>Body contouring is not a substitute for medical weight management.</T>
      </div>
    </AbsoluteFill>
  );
};

/* 8 · ECONOMICS — inputs first, then the three months, set large ---------------------------------- */
export const Econ: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2] = lines;
  const inputs = [
    {label: 'Per case', value: money(ECON.price), at: phraseAt(L0, '$6,500')},
    {label: 'Disposables', value: money(ECON.disposables), at: phraseAt(L0, 'disposables')},
    {label: 'Equipment / month', value: money(ECON.payment), at: phraseAt(L0, '$4,400')},
  ];
  const colAt = [phraseAt(L1, 'Zero'), phraseAt(L1, 'One'), phraseAt(L1, 'Two')];
  const footA = tl(t, L2.start - 0.1, L2.start + 0.4);
  const labelA = tl(t, colAt[0] - 0.1, colAt[0] + 0.4);
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '6%' : '5%', top: v ? '4%' : '5%', width: v ? '88%' : '90%'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: px(24), flexWrap: 'wrap'}}>
          <T in={0} size={v ? 80 : 72} weight={700} style={{letterSpacing: '-0.03em'}}>One illustrative month</T>
          <T in={0.3} size={36} weight={600} color={K.accent} style={{background: K.accentSoft, padding: `${px(6)}px ${px(18)}px`, borderRadius: px(10)}}>Example, not a forecast</T>
        </div>
        {/* inputs */}
        <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(v ? 10 : 22), marginTop: px(v ? 30 : 28)}}>
          {inputs.map((x) => {
            const a = tl(t, x.at - 0.1, x.at + 0.35, 0, 1, expoOut);
            return (
              <div key={x.label} style={{flex: 1, opacity: 0.18 + 0.82 * a, background: K.white, border: `${px(2)}px solid ${K.line}`, borderRadius: px(18),
                padding: `${px(v ? 14 : 18)}px ${px(28)}px`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: px(20)}}>
                <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(44), color: K.slate}}>{x.label}</div>
                <div style={{fontFamily: FONT.display, fontWeight: 650, fontSize: px(64), color: K.charcoal, letterSpacing: '-0.02em'}}>{a > 0.05 ? x.value : '—'}</div>
              </div>
            );
          })}
        </div>
        {/* results */}
        <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(v ? 14 : 22), marginTop: px(v ? 30 : 24)}}>
          {econRows.map((r, i) => {
            const a = tl(t, colAt[i] - 0.1, colAt[i] + 0.4, 0, 1, expoOut);
            const now = t >= colAt[i] && (i === 2 || t < colAt[i + 1]) && t < L1.end + 0.3;
            return (
              <div key={r.cases} style={{flex: 1, opacity: 0.15 + 0.85 * a, borderRadius: px(22), padding: `${px(v ? 18 : 26)}px ${px(30)}px`,
                background: now ? K.charcoal : K.white, border: `${px(2)}px solid ${now ? K.charcoal : K.line}`,
                display: 'flex', flexDirection: v ? 'row' : 'column', justifyContent: 'space-between', alignItems: v ? 'center' : 'flex-start'}}>
                <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(56), color: now ? K.white : K.charcoal}}>{r.cases} {r.cases === 1 ? 'case' : 'cases'}</div>
                <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(v ? 104 : 104), letterSpacing: '-0.035em', lineHeight: 1, marginTop: px(v ? 0 : 14),
                  color: r.remains < 0 ? (now ? '#F2A08E' : K.loss) : now ? K.white : K.charcoal}}>{a > 0.05 ? money(r.remains) : '—'}</div>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: px(v ? 34 : 26), opacity: labelA, display: 'flex', alignItems: 'center', gap: px(18)}}>
          <div style={{width: px(8), alignSelf: 'stretch', background: K.accent, borderRadius: px(4)}} />
          <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(44), color: K.charcoal, lineHeight: 1.2}}>Before labor, marketing, facility and other overhead.</div>
        </div>
        <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(40), color: K.slate, marginTop: px(16), lineHeight: 1.25, opacity: footA}}>
          Pricing, volume and payment terms vary. Your call models break-even with your actual costs.
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* 9 · CLOSE ------------------------------------------------------------------------------------- */
export const Close: React.FC<SceneProps> = ({lines, dur}) => (
  <EndCard dur={dur} headline="Book a Practice Growth Call" support="We’ll model the case volume, staffing, and launch plan for your practice."
    inAt={lines[0].start} supportAt={lines[1].start} />
);

export const NAM2_SCENES = {open: Open, room: Room, reveal: Reveal, diff: Diff, fees: Fees, box: Box, training: Training, patients: Patients, econ: Econ, close: Close};
