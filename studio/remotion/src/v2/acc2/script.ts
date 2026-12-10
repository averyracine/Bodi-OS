import type {Beat} from '../timing.ts';
/**
 * Film 2 V2: The Accident. The origin account is the company's own (MIKE deck notes; STORY transcript),
 * not independently verified, so the narration attributes it. No names, dates or places are given.
 * See docs/v2/01_SOURCE_LEDGER.md.
 */
export const BEATS: Beat[] = [
  {id: 'road', scene: 'road', lead: 0.6, min: 6.0, lines: [
    {text: 'According to the company’s account, a car accident injured a dermatologist’s hand.'},
  ]},
  {id: 'grip', scene: 'grip', min: 6.0, lines: [
    {text: 'That injury made a movement he relied on in practice difficult.'},
  ]},
  {id: 'question', scene: 'question', lead: 0.8, min: 12.0, tail: 1.5, lines: [
    {text: 'Could a machine do what his hand used to do?', gap: 0.6, onScreen: true},
  ]},
  {id: 'design', scene: 'design', min: 20.0, tail: 1.6, lines: [
    // MIKE: "I can't move my hand two to four inches the way traditional lipo requires."
    {text: 'By hand, the cannula is driven back and forth, two to four inches a stroke.', hold: 1.6},
    // STORY / MIKE / MFAQ #1 (vibration-assisted handpiece). Schematic only: PENDING Mike.
    {text: 'The device’s handpiece adds its own small, fast motion at the cannula tip.', hold: 1.6},
    {text: 'That idea became FunSculpting.'},
  ]},
  {id: 'close', scene: 'close', tail: 2.6, lines: [
    {text: 'See the device, and walk through how the service would fit your practice.', hold: 0.5, onScreen: true},
    {text: 'Book a Practice Growth Call.', onScreen: true},
  ]},
];
