import {Easing, interpolate} from 'remotion';
export const expoOut = Easing.bezier(0.16, 1, 0.3, 1);
export const glide = Easing.bezier(0.65, 0, 0.35, 1);
export const softIn = Easing.bezier(0.4, 0, 0.9, 0.5);
export const quintOut = Easing.bezier(0.22, 1, 0.36, 1);
/** interpolate in seconds with clamping and easing */
export const tl = (t: number, a: number, b: number, from = 0, to = 1, ease = glide) =>
  interpolate(t, [a, b], [from, to], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
/** piecewise keyframes in seconds */
export const kf = (t: number, times: number[], vals: number[], ease = glide) =>
  interpolate(t, times, vals, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/** deterministic hash noise */
export const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
