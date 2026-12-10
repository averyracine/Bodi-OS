import React from 'react';
import {AbsoluteFill} from 'remotion';
import {glide, expoOut, tl} from '../../lib/ease';
import {FONT, K, Headline, Key, Qual, usePx, useSec} from '../core';
import {Card, EndCard, Label, Logo, Plate, SceneProps, Wash, phraseAt} from '../kit';
import {BOX, ECON, econRows} from './script';

const money = (n: number) => (n < 0 ? '−' : '') + '$' + Math.abs(n).toLocaleString('en-US');

/* 0 · OPEN — the empty room and a schedule with a gap ------------------------------------------- */
const SLOTS: [string, string | null][] = [['9:00', 'Consult'], ['10:30', null], ['12:00', null], ['1:30', null], ['3:00', null], ['4:30', null]];
export const Open: React.FC<SceneProps> = ({lines, dur}) => {
  const t = useSec(); const {px, v} = usePx();
  const card = tl(t, 0.5, 1.3, 0, 1, expoOut);
  const fadeIn = tl(t, 0, 0.6, 0, 1);
  return (
    <AbsoluteFill style={{opacity: fadeIn}}>
      <Plate shot="empty" dur={dur} from={1.0} to={1.08} ox={40} oy={55} />
      <Wash dir={v ? 'top' : 'left'} strength={0.92} reach={v ? 62 : 58} />
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '6%' : '15%', width: v ? '86%' : '42%'}}>
        <Headline in={lines[0].start}>An empty treatment room still costs money.</Headline>
        <div style={{height: px(28)}} />
        <Qual in={lines[1].start + 0.6} color={K.slate}>Before you buy another device: what does it take to build a service around it?</Qual>
      </div>
      <Card a={card} style={v ? {left: '10%', top: '31%', width: '80%', padding: px(40)} : {left: '57%', top: '11%', width: '35%', padding: px(40)}}>
        <Label style={{marginBottom: px(22)}}>Treatment room 2 · Tuesday</Label>
        {SLOTS.map(([time, what], i) => {
          const on = tl(t, 1.0 + i * 0.22, 1.4 + i * 0.22, 0, 1);
          const pulse = what ? 0 : tl(t, 3.6 + i * 0.5, 4.0 + i * 0.5, 0, 1) * (1 - tl(t, 4.4 + i * 0.5, 5.4 + i * 0.5, 0, 0.6));
          return (
            <div key={time} style={{display: 'flex', alignItems: 'center', gap: px(22), marginTop: px(14), opacity: on}}>
              <div style={{fontFamily: FONT.mono, fontSize: px(v ? 36 : 32), color: K.mute, width: px(v ? 120 : 110), textAlign: 'right'}}>{time}</div>
              <div style={{flex: 1, height: px(66), borderRadius: px(10), display: 'flex', alignItems: 'center', paddingLeft: px(22),
                fontFamily: FONT.display, fontWeight: 500, fontSize: px(36),
                ...(what ? {background: K.charcoal, color: K.white} : {border: `${px(2)}px dashed ${K.line}`, color: K.mute,
                  background: `rgba(226,96,30,${0.1 * pulse})`})}}>{what ?? 'Open'}</div>
            </div>
          );
        })}
      </Card>
    </AbsoluteFill>
  );
};

/* 1 · REVEAL — the real device in the clinical room --------------------------------------------- */
export const Reveal: React.FC<SceneProps> = ({lines, dur}) => {
  const {px, v} = usePx();
  return (
    <AbsoluteFill>
      <Plate shot="device" dur={dur} from={1.0} to={1.07} ox={v ? 58 : 62} oy={v ? 45 : 55} />
      <Wash dir={v ? 'top' : 'left'} strength={0.9} reach={v ? 34 : 50} />
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '5%' : '16%', width: v ? '86%' : '40%'}}>
        <Logo width={px(v ? 430 : 400)} style={{opacity: 1}} />
        <div style={{height: px(26)}} />
        <Key in={lines[0].start + 1.2} weight={600}>Minimally invasive body contouring</Key>
        <div style={{height: px(16)}} />
        <Qual in={lines[0].start + 3.0}>In-office, under local anesthesia</Qual>
      </div>
      <div style={{position: 'absolute', right: v ? '5%' : '4%', top: v ? '24.5%' : '6%'}}>
        <Qual in={0.6} color={K.slate} style={{background: 'rgba(255,255,255,0.85)', padding: `${px(4)}px ${px(14)}px`, borderRadius: px(6)}}>Product photo, rendered room</Qual>
      </div>
    </AbsoluteFill>
  );
};

/* 2 · BUSINESS IN A BOX — one deliverable at a time; who supplies it vs. who runs it ---------------- */
export const Box: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2, L3] = lines;
  const when: Record<string, number> = {
    training: L0.start, desk: phraseAt(L1, 'Front-desk'), forms: phraseAt(L1, 'Consent'), launch: phraseAt(L1, 'Launch'),
    book: L2.start, outreach: phraseAt(L2, 'reaches'),
  };
  const items = BOX.map((b) => ({...b, at: when[b.id]}));
  const patientAt = L3.start - 0.1;
  const current = t >= patientAt ? 'patient' : [...items].reverse().find((b) => t >= b.at)?.id ?? null;
  const cur = items.find((b) => b.id === current);
  const since = current === 'patient' ? patientAt : cur?.at ?? 0;
  const f = tl(t, since, since + 0.45, 0, 1, expoOut);
  const fsCol = K.accent, teamCol = K.charcoal;
  const Who: React.FC<{who: string}> = ({who}) => (
    <div style={{display: 'flex', alignItems: 'center', gap: px(12)}}>
      <div style={{width: px(16), height: px(16), borderRadius: px(8), background: who === 'fs' ? fsCol : teamCol}} />
      <Label color={K.slate}>{who === 'fs' ? 'FunSculpting supplies' : 'Your team handles'}</Label>
    </div>
  );
  const col = (who: 'fs' | 'team') => (
    <div style={{flex: 1}}>
      <Who who={who} />
      {items.filter((b) => b.who === who).map((b) => {
        const a = tl(t, b.at, b.at + 0.4, 0, 1, expoOut); const active = b.id === current;
        return (
          <div key={b.id} style={{display: 'flex', alignItems: 'center', gap: px(14), marginTop: px(16), opacity: a, transform: `translateX(${(1 - a) * px(14)}px)`}}>
            <div style={{width: px(6), height: px(44), borderRadius: px(3), background: active ? (who === 'fs' ? fsCol : teamCol) : K.line}} />
            <div style={{fontFamily: FONT.display, fontWeight: active ? 600 : 500, fontSize: px(36), color: active ? K.charcoal : K.slate}}>{b.title}</div>
          </div>
        );
      })}
    </div>
  );
  const focus = current === 'patient' ? (
    <div style={{opacity: f, transform: `translateY(${(1 - f) * px(16)}px)`}}>
      <Who who="team" />
      <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(48), color: K.charcoal, marginTop: px(18), lineHeight: 1.12}}>Where first consults come from</div>
      {['Existing weight-management patient', 'Consult with your provider', 'Body contouring, if eligible'].map((s, i) => {
        const a = tl(t, patientAt + 0.3 + i * 0.9, patientAt + 0.8 + i * 0.9, 0, 1, expoOut);
        return (
          <div key={s} style={{opacity: a}}>
            {i > 0 && <div style={{marginLeft: px(22), height: px(26), width: px(3), background: K.line}} />}
            <div style={{display: 'flex', alignItems: 'center', gap: px(16), marginTop: px(i ? 0 : 22)}}>
              <div style={{width: px(46), height: px(46), borderRadius: px(23), border: `${px(3)}px solid ${i === 2 ? K.accent : K.charcoal}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.display, fontWeight: 600, fontSize: px(26), color: K.charcoal}}>{i + 1}</div>
              <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(36), color: K.charcoal}}>{s}</div>
            </div>
          </div>
        );
      })}
      <div style={{fontFamily: FONT.display, fontWeight: 450, fontSize: px(36), color: K.mute, marginTop: px(22), lineHeight: 1.2, opacity: tl(t, patientAt + 2.6, patientAt + 3.1)}}>
        Body contouring is not a substitute for medical weight management.
      </div>
    </div>
  ) : cur ? (
    <div key={cur.id} style={{opacity: f, transform: `translateY(${(1 - f) * px(16)}px)`}}>
      <Who who={cur.who} />
      <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(72), color: K.charcoal, marginTop: px(20), lineHeight: 1.04, letterSpacing: '-0.02em'}}>{cur.title}</div>
      <div style={{fontFamily: FONT.display, fontWeight: 450, fontSize: px(36), color: K.slate, marginTop: px(20), lineHeight: 1.25}}>{cur.detail}</div>
    </div>
  ) : null;
  const cardA = tl(t, L0.start - 0.2, L0.start + 0.4, 0, 1, expoOut);
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <div style={{position: 'absolute', left: v ? '7%' : '6%', top: v ? '5%' : '8%'}}>
        <Headline in={0.15} weight={600}>Business in a box</Headline>
      </div>
      <Card a={cardA} style={v ? {left: '7%', top: '12.5%', width: '86%', height: '29%', padding: px(44), boxSizing: 'border-box'}
        : {left: '6%', top: '23%', width: '47%', height: '47%', padding: px(48), boxSizing: 'border-box'}}>{focus}</Card>
      <div style={v ? {position: 'absolute', left: '7%', top: '45%', width: '86%', display: 'flex', gap: px(30)}
        : {position: 'absolute', left: '58%', top: '24%', width: '36%', display: 'flex', flexDirection: 'column', gap: px(40)}}>
        {col('fs')}{col('team')}
      </div>
    </AbsoluteFill>
  );
};

/* 3 · ECONOMICS — one illustrative month, everything visible together ------------------------------ */
export const Econ: React.FC<SceneProps> = ({lines}) => {
  const t = useSec(); const {px, v} = usePx();
  const [L0, L1, L2, L3] = lines;
  const inputs = [
    {label: 'Price per case', value: money(ECON.price), at: phraseAt(L0, '$6,500')},
    {label: 'Disposables per case', value: money(ECON.disposables), at: phraseAt(L0, '$250')},
    {label: 'Equipment payment, per month', value: money(ECON.payment), at: phraseAt(L0, '$4,400')},
  ];
  const colAt = [phraseAt(L1, 'Zero'), phraseAt(L1, 'One case'), phraseAt(L1, 'Two')];
  const labelHi = tl(t, L2.start - 0.1, L2.start + 0.3) * (1 - tl(t, L2.end + 0.4, L2.end + 1.0));
  const footA = tl(t, L3.start - 0.1, L3.start + 0.4);
  const cardA = tl(t, 0, 0.5, 0, 1, expoOut);
  const pad = px(v ? 40 : 40);
  const math = (n: number) => n === 0 ? `0 cases − ${money(ECON.payment)}` : `${n} × (${money(ECON.price)} − ${money(ECON.disposables)}) − ${money(ECON.payment)}`;
  return (
    <AbsoluteFill style={{background: K.paper}}>
      <Card a={cardA} style={v ? {left: '5%', top: '2.5%', width: '90%', height: '60%', padding: pad, boxSizing: 'border-box'}
        : {left: '5%', top: '4%', width: '90%', height: '69%', padding: pad, boxSizing: 'border-box'}}>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: px(12)}}>
          <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(v ? 60 : 56), color: K.charcoal, letterSpacing: '-0.02em'}}>One month of contouring</div>
          <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(30), color: K.accent, background: K.accentSoft, padding: `${px(6)}px ${px(16)}px`, borderRadius: px(8)}}>Illustrative example</div>
        </div>
        {/* inputs */}
        <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(v ? 6 : 24), marginTop: px(v ? 20 : 18)}}>
          {inputs.map((x) => {
            const a = tl(t, x.at - 0.1, x.at + 0.35, 0, 1, expoOut);
            return (
              <div key={x.label} style={{flex: 1, opacity: 0.25 + 0.75 * a, background: K.paper, borderRadius: px(12), padding: `${px(v ? 12 : 12)}px ${px(22)}px`,
                display: 'flex', flexDirection: v ? 'row' : 'column', justifyContent: 'space-between', alignItems: v ? 'center' : 'flex-start'}}>
                <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(v ? 36 : 32), color: K.slate}}>{x.label}</div>
                <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(48), color: K.charcoal, marginTop: px(v ? 0 : 6)}}>{a > 0.05 ? x.value : '—'}</div>
              </div>
            );
          })}
        </div>
        {/* results */}
        <div style={{display: 'flex', flexDirection: v ? 'column' : 'row', gap: px(v ? 6 : 24), marginTop: px(v ? 16 : 16)}}>
          {econRows.map((r, i) => {
            const a = tl(t, colAt[i] - 0.1, colAt[i] + 0.4, 0, 1, expoOut);
            const now = t >= colAt[i] && (i === 2 || t < colAt[i + 1]) && t < L1.end + 0.3;
            return (
              <div key={r.cases} style={{flex: 1, opacity: 0.2 + 0.8 * a, borderRadius: px(12), padding: `${px(v ? 10 : 14)}px ${px(22)}px`,
                border: `${px(2)}px solid ${now ? K.charcoal : K.line}`, display: 'flex', flexDirection: v ? 'row' : 'column',
                justifyContent: 'space-between', alignItems: v ? 'center' : 'flex-start'}}>
                <div>
                  <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(48), color: K.charcoal}}>{r.cases} {r.cases === 1 ? 'case' : 'cases'}</div>
                  <div style={{fontFamily: FONT.mono, fontSize: px(v ? 30 : 26), color: K.mute, marginTop: px(4)}}>{math(r.cases)}</div>
                </div>
                <div style={{textAlign: v ? 'right' : 'left', marginTop: px(v ? 0 : 6)}}>
                  <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(v ? 34 : 30), color: K.slate}}>Remains</div>
                  <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(72), letterSpacing: '-0.02em', lineHeight: 1,
                    color: r.remains < 0 ? K.loss : K.charcoal}}>{a > 0.05 ? money(r.remains) : '—'}</div>
                </div>
              </div>
            );
          })}
        </div>
        {/* the label stays with the numbers */}
        <div style={{display: 'flex', alignItems: 'center', gap: px(16), marginTop: px(v ? 16 : 16), opacity: tl(t, colAt[0] - 0.1, colAt[0] + 0.4)}}>
          <div style={{width: px(6), alignSelf: 'stretch', borderRadius: px(3), background: labelHi > 0.01 ? K.accent : K.line}} />
          <div style={{fontFamily: FONT.display, fontWeight: 600, fontSize: px(36), color: K.charcoal, background: `rgba(246,217,198,${labelHi})`, padding: `${px(4)}px ${px(8)}px`, borderRadius: px(6)}}>
            Before labor, marketing, facility and other overhead.
          </div>
        </div>
        <div style={{fontFamily: FONT.display, fontWeight: 450, fontSize: px(36), color: K.slate, marginTop: px(v ? 12 : 10), lineHeight: 1.2, opacity: 0.55 + 0.45 * footA}}>
          Pricing, volume and payment terms vary. Not a guarantee. <span style={{color: K.charcoal, fontWeight: 600, opacity: footA}}>Your call models break-even with your actual costs.</span>
        </div>
      </Card>
    </AbsoluteFill>
  );
};

/* 4 · CLOSE — back to the room; the end card shares the CTA with the narrator ---------------------- */
export const Close: React.FC<SceneProps> = ({lines, dur}) => (
  <EndCard dur={dur} headline="Book a Practice Growth Call" support="We’ll model the case volume, staffing, and launch plan for your practice."
    inAt={lines[0].start} supportAt={lines[1].start} />
);

export const NAM2_SCENES = {open: Open, reveal: Reveal, box: Box, econ: Econ, close: Close};
