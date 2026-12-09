import type {Shot} from '../../lib/Edit';

/** The Accident, master (96.8 s). Facts: docs/03_FACTS_AND_CLAIMS.md F1–F12. */
export const master: Shot[] = [
  {scene: 'road', dur: 9}, {scene: 'embankment', dur: 8}, {scene: 'tray', dur: 8}, {scene: 'before', dur: 10},
  {scene: 'question', dur: 8}, {scene: 'iterations', dur: 11}, {scene: 'signal', dur: 5}, {scene: 'motion', dur: 9},
  {scene: 'necessity', dur: 8}, {scene: 'deviceNow', dur: 10}, {scene: 'exists', dur: 3.8}, {scene: 'end', dur: 7},
];

/** 30 s social cut (30.0 s): crash, injury, the idea, the motion, the line, the brand. */
export const cut30: Shot[] = [
  {scene: 'road', dur: 8.8},
  {scene: 'embankment', in: 3.4, dur: 4.0},
  {scene: 'signal', in: 1.6, dur: 3.4},
  {scene: 'motion', in: 0.4, dur: 4.2},
  {scene: 'necessity', in: 0.6, dur: 3.6},
  {scene: 'exists', dur: 3.0},
  {scene: 'end', dur: 3.0},
];
