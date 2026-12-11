import type {Shot} from '../../lib/Edit';

/** Master, 76 s. Matches timeline/not-another-machine.json. */
export const master: Shot[] = [
  {scene: 'lightOn', dur: 4}, {scene: 'schedule', dur: 5}, {scene: 'overhead', dur: 5}, {scene: 'lateNight', dur: 6},
  {scene: 'covered', dur: 4}, {scene: 'ignition', dur: 3}, {scene: 'reveal', dur: 8}, {scene: 'amplitude', dur: 6},
  {scene: 'system', dur: 15}, {scene: 'economics', dur: 8}, {scene: 'revisited', dur: 6}, {scene: 'endCard', dur: 6},
];

/** Hook variants: each replaces the first shot of the 30 s cut. */
export const hooks: Record<string, Shot> = {
  A: {scene: 'lightOn', dur: 3.7, props: {cut: true}},                                   // "A machine doesn't build a business."
  B: {scene: 'schedule', in: 0.6, dur: 3.7, props: {cut: true}},                          // "Empty rooms still cost money."
  C: {scene: 'hookRoom', dur: 3.7},                                   // "Every practice has a room like this."
  D: {scene: 'hookPrice', dur: 3.7},                                  // "$12,000" (illustrative) "From a room you already have."
};

/** 30 s ad cut (30.0 s). */
export const cut30 = (hook = 'A'): Shot[] => [
  hooks[hook],
  {scene: 'covered', dur: 3.9, props: {cut: true}},
  {scene: 'ignition', in: 0.6, dur: 2.4},
  {scene: 'reveal', in: 0.8, dur: 5.0},
  {scene: 'system', dur: 5.0, props: {mode: 'fast'}},
  {scene: 'economics', in: 1.1, dur: 4.2},
  {scene: 'revisited', in: 3.1, dur: 2.8},
  {scene: 'endCard', dur: 3.0},
];

/** 15 s ad cut (15.0 s). */
export const cut15: Shot[] = [
  {scene: 'lightOn', dur: 3.6, props: {cut: true}},
  {scene: 'ignition', in: 1.0, dur: 1.6},
  {scene: 'reveal', in: 1.6, dur: 3.0},
  {scene: 'system', dur: 2.8, props: {mode: 'flash'}},
  {scene: 'revisited', in: 3.1, dur: 1.9},
  {scene: 'endCard', in: 0.2, dur: 2.1},
];
