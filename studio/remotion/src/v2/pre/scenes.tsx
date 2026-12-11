import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {expoOut, glide, tl} from '../../lib/ease';
import {FONT, K, T, usePx, useSec} from '../core';
import {EndCard, Logo, Plate, SceneProps, Wash, phraseAt} from '../kit';
import {Big, Icon} from '../nam2/scenes';
import {ECON, PRE_ROWS, QA} from './script';

/** PRE: the pre-meeting film. Same system as Film 1 V3: one idea per screen, 96–130 px key type. */
const money = (n: number) => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');
const pad = (v: boolean) => ({left: v ? '7%' : '6%', width: v ? '86%' : '88%'});
const Title: React.FC<{at?: number; children: React.ReactNode}> = ({at = 0.1, children}) => {
  const {v} = usePx();
  return <T in={at} size={v ? 92 : 84} weight={700} style={{letterSpacing: '-0.03em', lineHeight: 1.04}}>{children}</T>;
};
const Chip: React.FC<{at: number; children: React.ReactNode; dark?: boolean; size?: number}> = ({at, children, dark, size = 48}) => {
  const t = useSec(); const {px} = usePx();
  const a = tl(t, at - 0.1, at + 0.4, 0, 1, expoOut);
  return (
    <div style={{opacity: a, transform: `translateY(${(1 - a) * px(18)}px)`, background: dark ? K.charcoal : K.white, color: dark ? K.white : K.charcoal,
      border: `${px(2)}px solid ${dark ? K.charcoal : K.line}`, borderRadius: px(18), padding: `${px(16)}px ${px(28)}px`, fontFamily: FONT.display,
      fontWeight: 600, fontSize: px(size), lineHeight: 1.1}}>{children}</div>
  );
};

/* HELLO — name card over the room ------------------------------------------------------------- */
export const Hello: React.FC<SceneProps> = ({lines, dur}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1] = lines;
  const a = tl(t, 0, 0.8, 0, 1, glide);
  const card = tl(t, L0.start - 0.2, L0.start + 0.4, 0, 1, expoOut) * (1 - tl(t, L1.start - 0.2, L1.start + 0.2));
  return (
    <AbsoluteFill style={{opacity: a}}>
      <Plate shot="device" dur={dur} from={1.08} to={1.0} ox={v ? 58 : 62} oy={50} />
      <Wash dir={v ? 'top' : 'left'} strength={0.95} reach={v ? 52 : 60} />
      <div style={{position: 'absolute', ...pad(v), top: v ? '7%' : '15%', width: v ? '86%' : '42%'}}>
        <Logo width={px(v ? 520 : 480)} />
        <div style={{height: px(50)}} />
        <div style={{opacity: card, transform: `translateY(${(1 - card) * px(16)}px)`, borderLeft: `${px(10)}px solid ${K.accent}`, paddingLeft: px(30)}}>
          <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(84), letterSpacing: '-0.025em', color: K.charcoal}}>Avery Racine</div>
          <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(48), color: K.slate, marginTop: px(8)}}>VP, Growth & Business Development</div>
        </div>
        <div style={{position: 'absolute', top: px(v ? 210 : 190), left: 0, right: 0}}>
          <Big at={L1.start} kicker="Before we talk" hero="The short version: who we are and what we do." heroSize={v ? 100 : 84} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* PROBLEM — the idle device ---------------------------------------------------------------------- */
export const Problem: React.FC<SceneProps> = ({lines, dur}) => {
  const {v} = usePx();
  const [L0, L1] = lines;
  return (
    <AbsoluteFill>
      <Plate shot="empty" dur={dur} from={1.0} to={1.1} ox={45} oy={55} />
      <Wash dir={v ? 'top' : 'left'} strength={0.95} reach={v ? 66 : 64} />
      <div style={{position: 'absolute', ...pad(v), top: v ? '7%' : '16%', width: v ? '86%' : '56%'}}>
        <Big at={L0.start} out={L1.start - 0.3} hero="Most practices already own a device that never got used." heroSize={v ? 108 : 100} />
        <div style={{position: 'absolute', top: 0, left: 0, right: 0}}>
          <Big at={L1.start} kicker="It’s rarely a pricing problem" hero={<>It’s an <span style={{color: K.accent}}>implementation</span> problem.</>} heroSize={v ? 112 : 104} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* WHO — distributor and footprint ---------------------------------------------------------------- */
export const Who: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1] = lines;
  const lg = tl(t, L0.start - 0.2, L0.start + 0.5, 0, 1, expoOut);
  const stats = [
    {big: '550+', small: 'systems placed', at: L1.start + 0.2},
    {big: '9', small: 'specialties', at: phraseAt(L1, 'nine')},
    {big: '510(k)', small: 'FDA cleared', at: L0.start + 1.6},
    {big: '$0', small: 'per-use fees', at: L0.start + 2.2},
  ];
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', ...pad(v), top: v ? '6%' : '8%', display: 'flex', alignItems: 'center', gap: px(40), opacity: lg,
        flexDirection: v ? 'column' : 'row', justifyContent: 'center'}}>
        <Logo width={px(v ? 560 : 520)} />
        <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(44), color: K.slate}}>distributed by</div>
        <Img src={staticFile('v2/pre/ip_logo_c.png')} style={{height: px(v ? 280 : 220), mixBlendMode: 'multiply'}} />
      </div>
      <div style={{position: 'absolute', ...pad(v), top: v ? '42%' : '44%', display: 'grid', gridTemplateColumns: v ? '1fr 1fr' : 'repeat(4, 1fr)', gap: px(24)}}>
        {stats.map((s) => {
          const a = tl(t, s.at - 0.1, s.at + 0.45, 0, 1, expoOut);
          return (
            <div key={s.small} style={{opacity: a, transform: `translateY(${(1 - a) * px(20)}px)`, background: K.white, border: `${px(2)}px solid ${K.line}`,
              borderRadius: px(24), padding: px(30)}}>
              <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(s.big.length > 4 ? 84 : 110), letterSpacing: '-0.04em', lineHeight: 1, color: K.accent}}>{s.big}</div>
              <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(44), color: K.charcoal, marginTop: px(12)}}>{s.small}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* WHAT — the device and the procedure in plain words ------------------------------------------------- */
export const What: React.FC<SceneProps> = ({lines, dur}) => {
  const {px, v} = usePx();
  const [L0, L1] = lines;
  const chips = [
    ['Your treatment room', phraseAt(L0, 'in your own')], ['Local tumescent anesthesia', phraseAt(L0, 'under local')], ['Patient awake', phraseAt(L0, 'with the patient')],
    ['~90 min typical case', phraseAt(L1, 'about ninety')], ['NP · PA · MD · DO', phraseAt(L1, 'performed')],
  ] as const;
  return (
    <AbsoluteFill>
      <Plate shot="device" dur={dur} from={1.0} to={1.06} ox={v ? 58 : 66} oy={v ? 45 : 55} />
      <Wash dir={v ? 'top' : 'left'} strength={0.95} reach={v ? 48 : 58} />
      <div style={{position: 'absolute', ...pad(v), top: v ? '5%' : '10%', width: v ? '86%' : '50%'}}>
        <T in={L0.start} size={v ? 92 : 84} weight={700} style={{letterSpacing: '-0.03em', lineHeight: 1.02}}>Minimally invasive body contouring</T>
        <div style={{height: px(36)}} />
        <div style={{display: 'flex', flexWrap: 'wrap', gap: px(16)}}>
          {chips.map(([c, at], i) => <Chip key={c} at={at} dark={i === 4} size={v ? 46 : 44}>{c}</Chip>)}
        </div>
      </div>
      <div style={{position: 'absolute', right: v ? '5%' : '4%', bottom: v ? '21%' : '5%'}}>
        <T in={0.5} size={32} weight={450} color={K.slate} style={{background: 'rgba(255,255,255,0.88)', padding: `${px(5)}px ${px(16)}px`, borderRadius: px(6)}}>Product photo, rendered room</T>
      </div>
    </AbsoluteFill>
  );
};

/* MOTION — a line vs. a volume (schematic), then "changed the motion itself" ------------------------ */
const Stroke: React.FC<{mode: 'line' | 'volume'; t: number}> = ({mode, t}) => {
  // side-on schematic: handle at left, cannula to the tip; the tip traces its path
  const pts: string[] = [];
  const tip = (tt: number): [number, number] => mode === 'line'
    ? [640 + Math.sin(tt * 2 * Math.PI * 0.8) * 120, 300]
    : [700 + Math.sin(tt * 2 * Math.PI * 2.1) * 34, 300 + Math.sin(tt * 2 * Math.PI * 3.1 + 0.7) * 70];
  for (let k = 0; k < 90; k++) { const [x, y] = tip(t - k * 0.012); pts.push(`${x.toFixed(1)},${y.toFixed(1)}`); }
  const [x, y] = tip(t);
  const hx = mode === 'line' ? x - 420 : 260;
  return (
    <svg viewBox="200 190 640 220" style={{width: '100%', height: '100%'}}>
      <polyline points={pts.join(' ')} fill="none" stroke={K.accent} strokeWidth={9} strokeLinecap="round" opacity={0.55} />
      <line x1={hx + 150} y1={300} x2={x} y2={y} stroke={K.charcoal} strokeWidth={10} strokeLinecap="round" />
      <rect x={hx} y={274} width={160} height={52} rx={24} fill={K.white} stroke={K.charcoal} strokeWidth={5} />
      <circle cx={x} cy={y} r={16} fill={K.accent} />
      {mode === 'volume' && <ellipse cx={700} cy={300} rx={44} ry={82} fill="none" stroke={K.accent} strokeWidth={3} strokeDasharray="8 8" />}
    </svg>
  );
};
export const Motion: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2, L3] = lines;
  const aA = tl(t, L0.start, L0.start + 0.6, 0, 1, expoOut);
  const aB = tl(t, phraseAt(L1, 'After about') - 0.2, phraseAt(L1, 'After about') + 0.4, 0, 1, expoOut);
  const out1 = 1 - tl(t, L2.start - 0.4, L2.start);
  const no = [['No heat', L2.start], ['No laser', phraseAt(L2, 'no laser')], ['No ultrasound', phraseAt(L2, 'no ultrasound')]] as const;
  const show2 = t >= L2.start - 0.4 && t < L3.start - 0.2;
  const panel = (title: string, note: string, mode: 'line' | 'volume', a: number) => (
    <div style={{flex: 1, opacity: a, transform: `translateY(${(1 - a) * px(20)}px)`, background: K.white, border: `${px(2)}px solid ${K.line}`, borderRadius: px(26),
      padding: px(30), display: 'flex', flexDirection: 'column', minHeight: 0}}>
      <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(64), letterSpacing: '-0.02em', color: K.charcoal}}>{title}</div>
      <div style={{flex: 1, minHeight: px(v ? 300 : 340)}}><Stroke mode={mode} t={t} /></div>
      <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(44), color: K.slate}}>{note}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: K.paper}}>
      {out1 > 0 && (
        <div style={{opacity: out1}}>
          <div style={{position: 'absolute', ...pad(v), top: v ? '4%' : '6%'}}>
            <T in={L0.start} size={40} weight={500} color={K.mute}>Schematic, not to scale</T>
          </div>
          <div style={{position: 'absolute', ...pad(v), top: v ? '9%' : '13%', height: v ? '50%' : '56%', display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(28)}}>
            {panel('Standard stroke', 'The tip moves along a line', 'line', aA)}
            {panel('FunSculpting', 'The tip sweeps a volume · ~200 iterations', 'volume', aB)}
          </div>
        </div>
      )}
      {show2 && (
        <div style={{position: 'absolute', ...pad(v), top: v ? '12%' : '18%'}}>
          {no.map(([s, at]) => {
            const a = tl(t, at - 0.1, at + 0.4, 0, 1, expoOut); const strike = tl(t, at + 0.35, at + 0.75, 0, 1, glide);
            return (
              <div key={s} style={{opacity: a, display: 'flex', alignItems: 'center', gap: px(30), marginBottom: px(v ? 34 : 22)}}>
                <div style={{width: px(96), height: px(96), borderRadius: '50%', background: K.mist, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: FONT.display, fontWeight: 700, fontSize: px(64), color: K.slate}}>×</div>
                <div style={{position: 'relative', fontFamily: FONT.display, fontWeight: 650, fontSize: px(v ? 104 : 100), letterSpacing: '-0.03em', color: K.slate}}>
                  {s}<div style={{position: 'absolute', left: 0, top: '54%', height: px(8), width: `${strike * 100}%`, background: K.loss, borderRadius: px(4)}} />
                </div>
              </div>
            );
          })}
          <div style={{height: px(20)}} />
          <T in={phraseAt(L2, 'mechanical')} size={60} weight={600} color={K.charcoal}>Mechanical motion · infiltration · aspiration</T>
        </div>
      )}
      {t >= L3.start - 0.2 && (
        <div style={{position: 'absolute', ...pad(v), top: v ? '20%' : '24%'}}>
          <div style={{width: px(120), height: px(10), background: K.accent, borderRadius: px(5), marginBottom: px(44), opacity: tl(t, L3.start - 0.2, L3.start + 0.3)}} />
          <Big at={L3.start} hero={<>Most of the industry made the same motion faster. <span style={{color: K.accent}}>FunSculpting changed the motion itself.</span></>} heroSize={v ? 96 : 92} />
        </div>
      )}
    </AbsoluteFill>
  );
};

/* OWN — you own it; no per-use fees ---------------------------------------------------------------- */
export const Own: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1] = lines;
  const nos = [['Activation cards', phraseAt(L0, 'No activation')], ['Applicators to buy', phraseAt(L0, 'no applicators')], ['Per-use fees', phraseAt(L0, 'no per-use')]] as const;
  const img = tl(t, 0, 0.6, 0, 1, expoOut);
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <Img src={staticFile('v2/pre/platform_c.png')} style={{position: 'absolute', right: v ? '-4%' : '2%', top: v ? '35%' : '18%', width: v ? '78%' : '42%',
        mixBlendMode: 'multiply', opacity: img}} />
      <div style={{position: 'absolute', ...pad(v), top: v ? '5%' : '9%', width: v ? '86%' : '54%'}}>
        <Title at={L0.start}>You own the system.</Title>
        <div style={{height: px(34)}} />
        {nos.map(([s, at]) => {
          const a = tl(t, at - 0.1, at + 0.4, 0, 1, expoOut); const strike = tl(t, at + 0.3, at + 0.7, 0, 1, glide);
          return (
            <div key={s} style={{opacity: a, display: 'flex', alignItems: 'center', gap: px(24), marginBottom: px(18)}}>
              <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(56), color: K.loss, width: px(50)}}>×</div>
              <div style={{position: 'relative', fontFamily: FONT.display, fontWeight: 600, fontSize: px(64), color: K.slate}}>
                {s}<div style={{position: 'absolute', left: 0, top: '54%', height: px(6), width: `${strike * 100}%`, background: K.loss, borderRadius: px(3)}} />
              </div>
            </div>
          );
        })}
        <div style={{height: px(26)}} />
        <div style={{display: 'flex', flexWrap: 'wrap', gap: px(16)}}>
          <Chip at={phraseAt(L1, 'Disposables')} size={50}>~$250 disposables / case</Chip>
          <Chip at={phraseAt(L1, 'two-year')} dark size={50}>2-year technology warranty</Chip>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* MATH — the published illustration: 1 / 2 / 4 cases ------------------------------------------------ */
export const MathScene: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2, L3, L4] = lines;
  const rowAt = [L1.start, phraseAt(L2, 'Two'), phraseAt(L2, 'Four')];
  const phase2 = t >= L4.start - 0.3;
  const out = 1 - tl(t, L4.start - 0.3, L4.start);
  return (
    <AbsoluteFill style={{background: K.paper}}>
      {!phase2 || out > 0 ? (
        <div style={{position: 'absolute', ...pad(v), top: v ? '4%' : '5%', opacity: out}}>
          <div style={{display: 'flex', alignItems: 'center', gap: px(22), flexWrap: 'wrap'}}>
            <Title at={0.1}>The math, illustrated</Title>
            <T in={0.4} size={36} weight={600} color={K.accent} style={{background: K.accentSoft, padding: `${px(6)}px ${px(18)}px`, borderRadius: px(10)}}>Example, not a forecast</T>
          </div>
          <div style={{display: 'flex', gap: px(20), marginTop: px(28), flexDirection: v ? 'column' : 'row'}}>
            <Chip at={phraseAt(L0, 'A typical')} size={52}>Typical case {money(ECON.price)}</Chip>
            <Chip at={phraseAt(L0, 'An example')} size={52}>Example payment ~{money(ECON.payment)}/mo</Chip>
          </div>
          <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(v ? 16 : 22), marginTop: px(30)}}>
            {PRE_ROWS.map((r, i) => {
              const a = tl(t, rowAt[i] - 0.1, rowAt[i] + 0.4, 0, 1, expoOut);
              const first = i === 0;
              return (
                <div key={r.cases} style={{flex: 1, opacity: 0.12 + 0.88 * a, background: first ? K.charcoal : K.white, border: `${px(2)}px solid ${first ? K.charcoal : K.line}`,
                  borderRadius: px(24), padding: `${px(v ? 20 : 28)}px ${px(30)}px`, display: 'flex', flexDirection: v ? 'row' : 'column', justifyContent: 'space-between',
                  alignItems: v ? 'center' : 'flex-start'}}>
                  <div>
                    <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(56), color: first ? K.white : K.charcoal}}>{r.cases} {r.cases === 1 ? 'case' : 'cases'} / month</div>
                    {first && <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(40), color: '#F6B48C', marginTop: px(6)}}>Payment covered, not profited</div>}
                  </div>
                  <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(v ? 100 : 104), letterSpacing: '-0.035em', lineHeight: 1, marginTop: px(v ? 0 : 16),
                    color: first ? K.white : K.charcoal}}>{a > 0.05 ? money(r.remains) : '—'}</div>
                </div>
              );
            })}
          </div>
          <div style={{marginTop: px(28), display: 'flex', alignItems: 'center', gap: px(18), opacity: tl(t, L1.start, L1.start + 0.5)}}>
            <div style={{width: px(8), alignSelf: 'stretch', background: K.accent, borderRadius: px(4)}} />
            <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(44), color: K.charcoal, lineHeight: 1.2, background: `rgba(246,217,198,${tl(t, L3.start - 0.1, L3.start + 0.3)})`, padding: `${px(4)}px ${px(10)}px`, borderRadius: px(8)}}>
              Left after disposables and the payment. Before labor, marketing, facility and other overhead. Terms vary.</div>
          </div>
        </div>
      ) : null}
      {phase2 && (
        <div style={{position: 'absolute', ...pad(v), top: v ? '22%' : '26%'}}>
          <Big at={L4.start} kicker="High ticket, low volume" hero={<>You don’t need hundreds of patients. <span style={{color: K.accent}}>You need a handful.</span></>} heroSize={v ? 104 : 100} />
        </div>
      )}
    </AbsoluteFill>
  );
};

/* PATIENTS — already on your schedule ----------------------------------------------------------- */
export const Patients: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2] = lines;
  const tiles = [
    {s: 'Weight loss & GLP-1', n: 'Most common starting point', at: L1.start, hi: true},
    {s: 'Med spas', n: '', at: phraseAt(L2, 'Med spas')},
    {s: 'Hormone clinics', n: '', at: phraseAt(L2, 'hormone')},
    {s: 'Primary care', n: '', at: phraseAt(L2, 'primary')},
  ];
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', ...pad(v), top: v ? '5%' : '7%'}}>
        <Big at={L0.start} hero="Your first patients are often already on your schedule." heroSize={v ? 92 : 80} />
      </div>
      <div style={{position: 'absolute', ...pad(v), top: v ? '30%' : '36%', display: 'grid', gridTemplateColumns: v ? '1fr' : '1.5fr 1fr 1fr 1fr', gap: px(22)}}>
        {tiles.map((x) => {
          const a = tl(t, x.at - 0.1, x.at + 0.45, 0, 1, expoOut);
          return (
            <div key={x.s} style={{opacity: a, transform: `translateY(${(1 - a) * px(18)}px)`, background: x.hi ? K.charcoal : K.white, border: `${px(2)}px solid ${x.hi ? K.charcoal : K.line}`,
              borderRadius: px(24), padding: px(v ? 26 : 32)}}>
              <div style={{fontFamily: FONT.display, fontWeight: 650, fontSize: px(x.hi ? 64 : 56), lineHeight: 1.08, color: x.hi ? K.white : K.charcoal}}>{x.s}</div>
              {x.n && <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(42), color: '#F6B48C', marginTop: px(12)}}>{x.n}</div>}
            </div>
          );
        })}
        <div style={{gridColumn: '1 / -1', marginTop: px(8)}}>
          <T in={L1.start + 1.5} size={40} weight={450} color={K.mute}>Body contouring is not a substitute for medical weight management.</T>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* BOX — everything around the device ----------------------------------------------------------- */
const BOXP = [
  {icon: 'cap', title: 'Clinical training', detail: '~40 hours of coursework · live cases in Scottsdale · proctored first cases in your office'},
  {icon: 'phone', title: 'Front-desk training', detail: 'Answer the phone, book the consult'},
  {icon: 'mega', title: '90-day launch marketing', detail: 'Included · starts when your system is funded'},
  {icon: 'people', title: 'Recruiting help', detail: 'Operator or medical director, if you need one'},
];
export const Box: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, ...rest] = lines;
  const items = BOXP.map((b, i) => ({...b, at: rest[i].start}));
  const idx = [...items].map((b) => t >= b.at - 0.05).lastIndexOf(true);
  const cur = idx >= 0 ? items[idx] : null;
  const f = cur ? tl(t, cur.at - 0.05, cur.at + 0.45, 0, 1, expoOut) : 0;
  const big = idx === -1;
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', ...pad(v), top: v ? '6%' : '8%', display: 'flex', flexDirection: big || v ? 'column' : 'row', gap: px(big ? 50 : 28),
        alignItems: big || v ? 'flex-start' : 'center', justifyContent: 'space-between'}}>
        <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(big ? (v ? 116 : 124) : 64), letterSpacing: '-0.03em', lineHeight: 1, color: K.charcoal,
          opacity: tl(t, 0.05, 0.6, 0, 1, expoOut)}}>Business in a box</div>
        <div style={{display: 'flex', gap: px(v ? 24 : 30)}}>
          {items.map((b, i) => {
            const on = i === idx, done = i < idx; const s = px(big ? (v ? 160 : 150) : (v ? 92 : 84));
            return (
              <div key={b.icon} style={{width: s + px(36), height: s + px(36), borderRadius: px(24), display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: on ? K.accent : K.white, border: `${px(2)}px solid ${on ? K.accent : K.line}`}}>
                <Icon name={b.icon} at={0.4 + i * 0.25} size={s} color={on ? K.white : done ? K.slate : K.charcoal} />
              </div>
            );
          })}
        </div>
      </div>
      {big && (
        <div style={{position: 'absolute', ...pad(v), top: v ? '40%' : '58%'}}>
          <T in={L0.start + 0.3} size={64} weight={600} color={K.slate}>Everything around the device.</T>
        </div>
      )}
      {cur && (
        <div key={cur.icon} style={{position: 'absolute', ...pad(v), top: v ? '31%' : '34%', opacity: f, transform: `translateY(${(1 - f) * px(30)}px)`, display: 'flex',
          flexDirection: v ? 'column' : 'row', gap: px(v ? 40 : 70), alignItems: v ? 'flex-start' : 'center'}}>
          <div style={{width: px(v ? 300 : 320), height: px(v ? 300 : 320), borderRadius: px(40), background: K.white, border: `${px(2)}px solid ${K.line}`, flexShrink: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 ${px(18)}px ${px(48)}px rgba(34,37,42,0.10)`}}>
            <Icon name={cur.icon} at={cur.at} size={px(v ? 210 : 220)} color={K.accent} draw={0.8} />
          </div>
          <div>
            <div style={{fontFamily: FONT.display, fontWeight: 650, fontSize: px(v ? 100 : 104), letterSpacing: '-0.03em', lineHeight: 1.02, color: K.charcoal}}>{cur.title}</div>
            <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(54), lineHeight: 1.2, color: K.slate, marginTop: px(26), textWrap: 'balance' as any}}>{cur.detail}</div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* QA — the questions every practice asks ----------------------------------------------------------- */
export const Qa: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, ...rest] = lines;
  const idx = rest.map((l) => t >= l.start - 0.1).lastIndexOf(true);
  const titleBig = idx === -1;
  return (
    <AbsoluteFill style={{background: titleBig ? K.charcoal : K.paper}}>
      {titleBig ? (
        <div style={{position: 'absolute', ...pad(v), top: v ? '26%' : '30%'}}>
          <Big at={L0.start} dark kicker="Before you ask" hero="The questions every practice asks." heroSize={v ? 112 : 112} />
        </div>
      ) : (
        <>
          <div style={{position: 'absolute', ...pad(v), top: v ? '5%' : '6%', display: 'flex', gap: px(14)}}>
            {QA.map((_, i) => <div key={i} style={{width: px(64), height: px(10), borderRadius: px(5), background: i <= idx ? K.accent : K.line}} />)}
          </div>
          {(() => {
            const l = rest[idx]; const qa = QA[idx];
            const a = tl(t, l.start - 0.1, l.start + 0.4, 0, 1, expoOut);
            const b = tl(t, l.start + 0.9, l.start + 1.4, 0, 1, expoOut);
            return (
              <div key={idx} style={{position: 'absolute', ...pad(v), top: v ? '11%' : '14%'}}>
                <div style={{opacity: a, transform: `translateY(${(1 - a) * px(20)}px)`, fontFamily: FONT.display, fontWeight: 700, fontSize: px(v ? 108 : 112),
                  letterSpacing: '-0.03em', lineHeight: 1.02, color: K.charcoal}}>{qa.q}</div>
                <div style={{height: px(v ? 50 : 40)}} />
                <div style={{opacity: b, transform: `translateY(${(1 - b) * px(20)}px)`, background: K.white, border: `${px(2)}px solid ${K.line}`, borderLeft: `${px(12)}px solid ${K.accent}`,
                  borderRadius: px(22), padding: px(v ? 34 : 40), fontFamily: FONT.display, fontWeight: 550, fontSize: px(v ? 62 : 60), lineHeight: 1.2, color: K.charcoal,
                  textWrap: 'balance' as any}}>{qa.a}</div>
              </div>
            );
          })()}
        </>
      )}
    </AbsoluteFill>
  );
};

/* TIMELINE — from yes to first patients ------------------------------------------------------------ */
export const Timeline: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const L = lines[0];
  const steps = ['Financing approved', 'Launch marketing starts', 'Training & live cases', 'Proctored first cases', 'First patients'];
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', ...pad(v), top: v ? '5%' : '8%'}}>
        <Title at={0.1}>From yes to first patients</Title>
        <div style={{height: px(14)}} />
        <T in={phraseAt(L, 'about five')} size={64} weight={700} color={K.accent}>About 5 weeks, typically</T>
      </div>
      <div style={{position: 'absolute', ...pad(v), top: v ? '27%' : '44%', display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(v ? 14 : 18)}}>
        {steps.map((s, i) => {
          const at = L.start + 0.3 + i * ((L.end - L.start - 0.6) / steps.length);
          const a = tl(t, at - 0.1, at + 0.4, 0, 1, expoOut); const last = i === steps.length - 1;
          return (
            <div key={s} style={{flex: 1, opacity: 0.12 + 0.88 * a, background: last ? K.charcoal : K.white, border: `${px(2)}px solid ${last ? K.charcoal : K.line}`,
              borderRadius: px(22), padding: px(v ? 22 : 28), display: 'flex', flexDirection: v ? 'row' : 'column', gap: px(v ? 28 : 14), alignItems: v ? 'center' : 'flex-start'}}>
              <div style={{fontFamily: FONT.display, fontWeight: 700, fontSize: px(v ? 64 : 72), color: last ? K.white : K.accent, lineHeight: 1}}>{i + 1}</div>
              <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(v ? 54 : 46), lineHeight: 1.12, color: last ? K.white : K.charcoal}}>{s}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', ...pad(v), bottom: v ? '22%' : '9%'}}>
        <T in={L.start + 2} size={40} weight={450} color={K.mute}>Depends on financing approval and training availability. Typical, not guaranteed.</T>
      </div>
    </AbsoluteFill>
  );
};

/* PROOF — references ------------------------------------------------------------------------------ */
export const Proof: React.FC<SceneProps> = ({lines, dur}) => {
  const {px, v} = usePx();
  const L = lines[0];
  return (
    <AbsoluteFill>
      <Plate shot="device" dur={dur} from={1.04} to={1.1} ox={v ? 58 : 66} oy={50} />
      <Wash dir={v ? 'top' : 'left'} strength={0.96} reach={v ? 56 : 62} />
      <div style={{position: 'absolute', ...pad(v), top: v ? '8%' : '18%', width: v ? '86%' : '54%'}}>
        <Big at={L.start} kicker="Don’t take our word for it" hero={<>Talk to owners who’ve run the program <span style={{color: K.accent}}>for years.</span></>} heroSize={v ? 100 : 92} />
        <div style={{height: px(30)}} />
        <T in={phraseAt(L, 'connect')} size={48} weight={500} color={K.slate}>Reference calls arranged on request.</T>
      </div>
    </AbsoluteFill>
  );
};

/* CLOSE --------------------------------------------------------------------------------------------- */
export const Close: React.FC<SceneProps> = ({lines, dur}) => (
  <EndCard dur={dur} headline="Let’s get started." support="Today: your practice, then your case volume, staffing and launch plan."
    inAt={lines[0].start} supportAt={lines[1].start} supportFirst />
);

export const PRE_SCENES = {hello: Hello, problem: Problem, who: Who, what: What, motion: Motion, own: Own, math: MathScene, patients: Patients, box: Box,
  qa: Qa, timeline: Timeline, proof: Proof, close: Close};
