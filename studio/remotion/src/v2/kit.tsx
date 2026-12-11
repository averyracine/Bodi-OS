import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, getStaticFiles, staticFile, useVideoConfig} from 'remotion';
import {glide, tl} from '../lib/ease';
import {Layer, TextCtx} from '../lib/Type';
import {Captions, K, FONT, usePx, useSec} from './core';
import {Beat, TimedLine, timeline} from './timing';

/** Scene props: the beat's own lines in scene-local seconds, and its duration. */
export type SceneProps = {lines: TimedLine[]; dur: number; props?: Record<string, unknown>};

/** When a phrase inside a line is spoken (character-proportional estimate inside the line). */
export const phraseAt = (l: TimedLine | undefined, phrase: string, fallback = 0) => {
  if (!l) return fallback;
  const i = l.text.indexOf(phrase);
  return i < 0 ? l.start : l.start + (i / l.text.length) * (l.end - l.start);
};

/** A pre-rendered clinical-room plate with a slow push (Ken Burns). */
export const Plate: React.FC<{shot: 'empty' | 'device' | 'close'; dur: number; from?: number; to?: number; ox?: number; oy?: number; style?: React.CSSProperties}> =
  ({shot, dur, from = 1.0, to = 1.06, ox = 50, oy = 50, style}) => {
    const t = useSec(); const {v} = usePx();
    const s = from + (to - from) * tl(t, 0, dur, 0, 1, (x) => x);
    return (
      <AbsoluteFill style={{overflow: 'hidden', ...style}}>
        <Img src={staticFile(`v2/room_${shot}_${v ? '9x16' : '16x9'}.jpg`)}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s})`, transformOrigin: `${ox}% ${oy}%`}} />
      </AbsoluteFill>
    );
  };

/** Soft white wash for type over the bright room. dir: where the wash is densest. */
export const Wash: React.FC<{dir?: 'left' | 'top' | 'bottom' | 'right'; strength?: number; reach?: number}> = ({dir = 'left', strength = 0.9, reach = 55}) => {
  const ang = {left: '90deg', right: '270deg', top: '180deg', bottom: '0deg'}[dir];
  return <AbsoluteFill style={{background: `linear-gradient(${ang}, rgba(245,243,239,${strength}) 0%, rgba(245,243,239,${strength * 0.75}) ${reach * 0.55}%, rgba(245,243,239,0) ${reach}%)`}} />;
};

/** White card with hairline and a soft shadow. */
export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode; a?: number}> = ({style, children, a = 1}) => {
  const {px} = usePx();
  return (
    <div style={{position: 'absolute', background: K.white, borderRadius: px(18), border: `${px(1.5)}px solid ${K.line}`,
      boxShadow: `0 ${px(18)}px ${px(48)}px rgba(34,37,42,0.12)`, opacity: a, transform: `translateY(${(1 - a) * px(20)}px)`, ...style}}>
      {children}
    </div>
  );
};

/** Small uppercase-free label (medium weight, 30 px) used for card headers. */
export const Label: React.FC<{children: React.ReactNode; color?: string; style?: React.CSSProperties}> = ({children, color = K.mute, style}) => {
  const {px, v} = usePx();
  return <div style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(v ? 36 : 30), color, letterSpacing: '0.005em', ...style}}>{children}</div>;
};

export const Logo: React.FC<{width: number; style?: React.CSSProperties}> = ({width, style}) => (
  <Img src={staticFile('img/logo.png')} style={{width, ...style}} />
);

/** A fade helper in scene-local seconds. */
export const useFade = (a: number, b = a + 0.5) => { const t = useSec(); return tl(t, a, b, 0, 1, glide); };

/* ---------------------------------------------------------------------------------------------
 * Film wrapper: timeline -> one Sequence per beat, captions over the whole film, audio if present.
 * layer 'all' = captioned; 'picture' = clean (no captions); 'text' = captions only on alpha.
 * ------------------------------------------------------------------------------------------- */
export type V2FilmProps = {film: string; layer?: Layer; audio?: string};
export const V2_REGISTRY: Record<string, {beats: Beat[]; scenes: Record<string, React.FC<SceneProps>>}> = {};

export const V2Film: React.FC<V2FilmProps> = ({film, layer = 'all', audio}) => {
  const {fps} = useVideoConfig();
  const reg = V2_REGISTRY[film];
  const tlv = timeline(reg.beats);
  const hasAudio = audio && getStaticFiles().some((f) => f.name === audio);
  return (
    <TextCtx.Provider value={{show: true, layer}}>
      <AbsoluteFill style={layer === 'text' ? {} : {background: K.paper}}>
        {layer !== 'text' && tlv.beats.map((b) => {
          const Comp = reg.scenes[b.scene];
          if (!Comp) throw new Error('Unknown V2 scene ' + b.scene);
          const lines = tlv.lines.filter((l) => l.beat === b.id).map((l) => ({...l, start: l.start - b.start, end: l.end - b.start}));
          return (
            <Sequence key={b.id} from={Math.round(b.start * fps)} durationInFrames={Math.round(b.dur * fps)} name={b.id} premountFor={0}>
              <Comp lines={lines} dur={b.dur} props={b.props} />
            </Sequence>
          );
        })}
        <Captions lines={tlv.lines} />
        {hasAudio && layer !== 'text' && <Audio src={staticFile(audio!)} />}
        {hasAudio && SCRATCH_VOICE && layer !== 'text' && <ScratchTag />}
      </AbsoluteFill>
    </TextCtx.Provider>
  );
};
/** While the narration is a synthetic stand-in, every frame says so (picture layer, top right). */
export const SCRATCH_VOICE = true;
const ScratchTag: React.FC = () => {
  const {px} = usePx();
  return (
    <div style={{position: 'absolute', right: px(36), top: px(32), fontFamily: FONT.display, fontWeight: 600, fontSize: px(30), color: K.white,
      background: 'rgba(162,59,42,0.9)', padding: `${px(6)}px ${px(16)}px`, borderRadius: px(6)}}>Scratch AI voice · not final</div>
  );
};
export const v2Duration = (film: string) => timeline(V2_REGISTRY[film].beats).total;

/** Shared CTA end card over the room (both films). `lines`: [headline line, support line] as rendered text. */
export const EndCard: React.FC<{dur: number; headline: string; support: string; inAt: number; supportAt: number; supportFirst?: boolean}> =
  ({dur, headline, support, inAt, supportAt, supportFirst = false}) => {
    const t = useSec(); const {px, v, w} = usePx();
    const a = tl(t, inAt - 0.4, inAt + 0.3, 0, 1, glide);
    const b = tl(t, supportAt - 0.2, supportAt + 0.4, 0, 1, glide);
    const head = <div key="h" style={{fontFamily: FONT.display, fontWeight: 650, fontSize: px(v ? 96 : 88), color: K.charcoal, lineHeight: 1.06, letterSpacing: '-0.02em', textAlign: 'center', textWrap: 'balance' as any, opacity: supportFirst ? b : a}}>{headline}</div>;
    const sup = <div key="s" style={{fontFamily: FONT.display, fontWeight: 500, fontSize: px(56), color: K.slate, lineHeight: 1.18, letterSpacing: '-0.01em', textAlign: 'center', textWrap: 'balance' as any, opacity: supportFirst ? a : b, marginTop: px(supportFirst ? 0 : 30), marginBottom: px(supportFirst ? 30 : 0)}}>{support}</div>;
    return (
      <AbsoluteFill>
        <Plate shot="device" dur={dur} from={1.04} to={1.0} />
        <AbsoluteFill style={{background: `rgba(245,243,239,${0.2 + 0.72 * a})`}} />
        <div style={{position: 'absolute', left: '50%', top: v ? '20%' : '18%', transform: `translateX(-50%) translateY(${(1 - a) * px(16)}px)`,
          width: v ? '84%' : Math.min(w * 0.7, px(1400)), display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <Logo width={px(v ? 520 : 440)} style={{opacity: a, marginBottom: px(v ? 70 : 54)}} />
          {supportFirst ? [sup, head] : [head, sup]}
          <div style={{marginTop: px(40), height: px(6), width: px(120), background: K.accent, borderRadius: px(3), opacity: a}} />
        </div>
      </AbsoluteFill>
    );
  };
