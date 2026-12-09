import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';
import {expoOut, glide, tl} from './ease';
import {C, F} from './tokens';

/**
 * Text system. All timing is in seconds relative to the parent Sequence.
 * Each reveal style carries meaning (see Creative Bible). Pass showText=false in a film to make a textless master.
 */
/** Render layer. all: normal. picture: textless/clean (legal lines kept). text: type only, on transparent (for compositing). */
export type Layer = 'all' | 'picture' | 'text';
export const TextCtx = React.createContext<{show: boolean; layer?: Layer}>({show: true, layer: 'all'});
export const useLayer = (): Layer => React.useContext(TextCtx).layer ?? 'all';

/** Decides whether a piece of type renders on this layer. Legal copy (disclaimers, clearance, illustrative-pricing
 * labels) belongs to the picture so clean masters stay compliant; everything else belongs to the text layer. */
const withLayer = <P extends {legal?: boolean}>(C: React.FC<P>): React.FC<P> => (p) => {
  const ctx = React.useContext(TextCtx); const layer = ctx.layer ?? (ctx.show ? 'all' : 'picture');
  const visible = layer === 'all' || (layer === 'picture' ? !!p.legal : !p.legal);
  if (!visible) return null;
  const inner = <TextCtx.Provider value={{show: true, layer}}><C {...p} /></TextCtx.Provider>;
  return layer === 'text' ? <div style={{visibility: 'visible', display: 'contents'}}>{inner}</div> : inner;
};

type Base = {
  in: number; out?: number; size: number; color?: string; weight?: number;
  style?: React.CSSProperties; children?: React.ReactNode; align?: 'left' | 'center' | 'right'; legal?: boolean;
};

const useT = () => { const f = useCurrentFrame(); const {fps} = useVideoConfig(); return f / fps; };

const exitOf = (t: number, out?: number, dur = 0.5) => (out === undefined ? 1 : 1 - tl(t, out, out + dur, 0, 1, glide));

/** Statement: each line rises from behind a mask. */
const MaskRiseInner: React.FC<Base & {lines?: React.ReactNode[]; stagger?: number; family?: string; tracking?: string; lineHeight?: number}> = (p) => {
  const {show} = React.useContext(TextCtx); const t = useT();
  if (!show) return null;
  const lines = p.lines ?? [p.children];
  const ex = exitOf(t, p.out, 0.55);
  if (ex <= 0) return null;
  return (
    <div style={{fontFamily: p.family ?? F.display, fontWeight: p.weight ?? 200, fontSize: p.size, color: p.color ?? C.bone,
      letterSpacing: p.tracking ?? '-0.025em', lineHeight: p.lineHeight ?? 1.08, textAlign: p.align ?? 'left', opacity: ex,
      transform: `translateY(${(1 - ex) * -p.size * 0.18}px)`, ...p.style}}>
      {lines.map((l, i) => {
        const a = tl(t, p.in + i * (p.stagger ?? 0.16), p.in + i * (p.stagger ?? 0.16) + 1.1, 0, 1, expoOut);
        return (
          <div key={i} style={{overflow: 'hidden', paddingBottom: p.size * 0.12, marginBottom: -p.size * 0.12}}>
            <div style={{transform: `translateY(${(1 - a) * 105}%)`, filter: `blur(${(1 - a) * 6}px)`}}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Name / brand: tracking tightens as it resolves from blur. */
const TrackInInner: React.FC<Base & {from?: number; to?: number}> = (p) => {
  const {show} = React.useContext(TextCtx); const t = useT();
  if (!show) return null;
  const a = tl(t, p.in, p.in + 1.8, 0, 1, expoOut);
  const ex = exitOf(t, p.out, 0.7);
  if (a <= 0 || ex <= 0) return null;
  const ls = (p.from ?? 0.35) + ((p.to ?? -0.02) - (p.from ?? 0.35)) * a;
  return (
    <div style={{fontFamily: F.display, fontWeight: p.weight ?? 200, fontSize: p.size, color: p.color ?? C.bone,
      letterSpacing: `${ls}em`, opacity: a * ex, filter: `blur(${(1 - a) * 10}px)`, textAlign: p.align ?? 'center',
      whiteSpace: 'nowrap', ...p.style}}>{p.children}</div>
  );
};

/** Conflict: no animation. Appears on the frame (sync to a sound), leaves on the frame. */
const HardCutInner: React.FC<Base & {family?: string}> = (p) => {
  const {show} = React.useContext(TextCtx); const t = useT();
  if (!show || t < p.in || (p.out !== undefined && t >= p.out)) return null;
  return (
    <div style={{fontFamily: p.family ?? F.display, fontWeight: p.weight ?? 300, fontSize: p.size, color: p.color ?? C.bone,
      letterSpacing: '-0.02em', lineHeight: 1.1, textAlign: p.align ?? 'left', ...p.style}}>{p.children}</div>
  );
};

/** Documentary narration card: slow dissolve with a small drift. */
const SerifLineInner: React.FC<Base & {italic?: boolean; drift?: number}> = (p) => {
  const {show} = React.useContext(TextCtx); const t = useT();
  if (!show) return null;
  const a = tl(t, p.in, p.in + 0.9, 0, 1, glide);
  const ex = exitOf(t, p.out, 0.8);
  if (a <= 0 || ex <= 0) return null;
  return (
    <div style={{fontFamily: F.serif, fontStyle: p.italic ? 'italic' : 'normal', fontWeight: 400, fontSize: p.size,
      color: p.color ?? C.bone, lineHeight: 1.18, letterSpacing: '-0.005em', textAlign: p.align ?? 'center',
      opacity: a * ex, transform: `translateY(${(1 - a) * (p.drift ?? 10)}px)`, filter: `blur(${(1 - a) * 3}px)`,
      textWrap: 'balance' as any, ...p.style}}>{p.children}</div>
  );
};

/** Technical label: mono caps, characters typeset left to right. */
const MonoLabelInner: React.FC<Base & {cps?: number; caret?: boolean}> = (p) => {
  const {show} = React.useContext(TextCtx); const t = useT();
  if (!show) return null;
  const text = String(p.children);
  const n = Math.floor(Math.max(0, t - p.in) * (p.cps ?? 38));
  const ex = exitOf(t, p.out, 0.4);
  if (n <= 0 || ex <= 0) return null;
  return (
    <div style={{fontFamily: F.mono, fontWeight: p.weight ?? 400, fontSize: p.size, color: p.color ?? C.bone,
      letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.78 * ex, whiteSpace: 'pre-wrap', lineHeight: 1.6, textAlign: p.align ?? 'left', ...p.style}}>
      {text.slice(0, n)}{p.caret && n < text.length ? '▍' : ''}
    </div>
  );
};

/** Positioning helper in % of frame. */
export const At: React.FC<{x: number; y: number; w?: number; anchor?: 'tl' | 'c' | 'bl' | 'tc' | 'bc'; children: React.ReactNode; style?: React.CSSProperties}> =
  ({x, y, w, anchor = 'tl', children, style}) => {
    const tr = {tl: 'translate(0,0)', c: 'translate(-50%,-50%)', bl: 'translate(0,-100%)', tc: 'translate(-50%,0)', bc: 'translate(-50%,-100%)'}[anchor];
    return <div style={{position: 'absolute', left: `${x}%`, top: `${y}%`, width: w ? `${w}%` : undefined, transform: tr, ...style}}>{children}</div>;
  };

export const MaskRise = withLayer(MaskRiseInner);
export const TrackIn = withLayer(TrackInInner);
export const HardCut = withLayer(HardCutInner);
export const SerifLine = withLayer(SerifLineInner);
export const MonoLabel = withLayer(MonoLabelInner);