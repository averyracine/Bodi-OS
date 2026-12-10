import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {expoOut, glide, tl} from '../lib/ease';
import {TextCtx, useLayer} from '../lib/Type';

/**
 * V2 design system: bright clinical neutrals, charcoal, one restrained accent.
 * Type is medium weight and high contrast. Sizes are specified in px at a 1080-px short side
 * (72 headline / 48 key copy + captions / 36 qualifications) and scale with the frame.
 */
export const K = {
  paper: '#F5F3EF', white: '#FFFFFF', mist: '#E7E4DF', line: '#D3CFC8',
  charcoal: '#22252A', slate: '#4A4F57', mute: '#6B7079',
  accent: '#E2601E', accentSoft: '#F6D9C6', good: '#2F6B4F', loss: '#A23B2A',
};
export const FONT = {
  display: '"InterDisplay", "Inter Display", Inter, sans-serif',
  mono: '"JBMono", "JetBrains Mono", monospace',
};
/** px at 1080 short side → px in this frame */
export const usePx = () => {
  const {width, height} = useVideoConfig();
  const s = Math.min(width, height) / 1080;
  return {px: (n: number) => n * s, v: height > width, w: width, h: height};
};
export const SIZE = {headline: 72, key: 48, caption: 48, qual: 36, label: 30};

export const useSec = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };

/* ---------------------------------------------------------------------------------------------
 * Script timing. Narration drives the cut: every line gets a duration from its word count at the
 * target read rate, plus pauses for punctuation. Scenes, captions, SRT and the VO stem all use it.
 * ------------------------------------------------------------------------------------------- */
export * from './timing';
import type {TimedLine} from './timing';

/* ---------------------------------------------------------------------------------------------
 * Captions: the spoken line, two lines max, 48 px medium on a charcoal plate. Kept above player
 * controls (16:9) and above the feed UI and left of the action rail (9:16). Text layer only.
 * ------------------------------------------------------------------------------------------- */
export const Captions: React.FC<{lines: TimedLine[]; y16?: number; y9?: number}> = ({lines, y16 = 87, y9 = 74}) => {
  const t = useSec(); const {px, v} = usePx();
  const layer = useLayer();
  if (layer === 'picture') return null;
  // a line that is already set as on-screen type (onScreen) is not doubled as a caption; the SRT still carries it
  const cur = lines.find((l) => !l.onScreen && t >= l.start - 0.05 && t < l.end + 0.25);
  if (!cur) return null;
  const a = tl(t, cur.start - 0.05, cur.start + 0.12, 0, 1);
  return (
    <TextCtx.Provider value={{show: true, layer}}>
      <div style={{position: 'absolute', left: '50%', top: `${v ? y9 : y16}%`, transform: 'translate(-50%,-100%)', width: v ? '84%' : '70%',
        display: 'flex', justifyContent: 'center', visibility: 'visible', opacity: a}}>
        <div style={{background: 'rgba(28,30,34,0.86)', color: K.white, fontFamily: FONT.display, fontWeight: 500,
          fontSize: px(SIZE.caption), lineHeight: 1.22, letterSpacing: '-0.005em', padding: `${px(12)}px ${px(26)}px ${px(14)}px`,
          borderRadius: px(10), textAlign: 'center', textWrap: 'balance' as any, maxWidth: '100%'}}>{cur.text}</div>
      </div>
    </TextCtx.Provider>
  );
};

/* ---------------------------------------------------------------------------------------------
 * On-screen type (text layer unless `legal`): Headline 72, Key 48, Qual 36. Medium weight.
 * ------------------------------------------------------------------------------------------- */
type TProps = {in: number; out?: number; children: React.ReactNode; color?: string; align?: 'left' | 'center' | 'right'; legal?: boolean;
  size?: number; weight?: number; style?: React.CSSProperties; rise?: boolean};
const useVisible = (legal?: boolean) => {
  const layer = useLayer();
  // V2 layers: 'picture' (clean master) carries all on-screen type; 'text' carries captions only.
  return {layer, visible: layer !== 'text'};
};
export const T: React.FC<TProps> = (p) => {
  const t = useSec(); const {px} = usePx(); const {layer, visible} = useVisible(p.legal);
  if (!visible) return null;
  const a = tl(t, p.in, p.in + 0.6, 0, 1, expoOut);
  const ex = p.out === undefined ? 1 : 1 - tl(t, p.out, p.out + 0.4, 0, 1, glide);
  if (a <= 0 || ex <= 0) return null;
  const el = (
    <div style={{fontFamily: FONT.display, fontWeight: p.weight ?? 500, fontSize: px(p.size ?? SIZE.key), color: p.color ?? K.charcoal,
      lineHeight: 1.1, letterSpacing: '-0.018em', textAlign: p.align ?? 'left', opacity: a * ex, textWrap: 'balance' as any,
      transform: p.rise === false ? undefined : `translateY(${(1 - a) * px(18)}px)`, ...p.style}}>{p.children}</div>
  );
  return el;
};
export const Headline: React.FC<TProps> = (p) => <T size={SIZE.headline} {...p} />;
export const Key: React.FC<TProps> = (p) => <T size={SIZE.key} {...p} />;
export const Qual: React.FC<TProps> = (p) => <T size={SIZE.qual} weight={450} color={p.color ?? K.slate} {...p} />;

/** Dramatization mark (picture layer: stays on clean masters). */
export const DramaMark: React.FC<{on?: boolean; dark?: boolean; label?: string}> = ({on = true, dark = true, label = 'Dramatization'}) => {
  const {px} = usePx(); const layer = useLayer();
  if (!on || layer === 'text') return null;
  return (
    <div style={{position: 'absolute', left: px(40), top: px(36), fontFamily: FONT.display, fontWeight: 500, fontSize: px(30),
      color: dark ? 'rgba(255,255,255,0.92)' : K.charcoal, background: dark ? 'rgba(20,22,26,0.62)' : 'rgba(255,255,255,0.8)',
      padding: `${px(6)}px ${px(16)}px`, borderRadius: px(6), letterSpacing: '0.01em'}}>{label}</div>
  );
};

export const Fill: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg = K.paper, children}) => (
  <AbsoluteFill style={{background: bg}}>{children}</AbsoluteFill>
);
