import {withMeasured} from '../timing.ts';
import type {Beat} from '../timing.ts';
import {MEASURED} from './measured.ts';
/**
 * Film 2 (V3): The Accident. The origin account is the company's own (MIKE deck notes and slides 42-44; V7.2;
 * STORY transcript; told by Mike on every webinar). It is not independently verified, so the narration attributes it.
 * No name or date is given (none exists in any source). See docs/v2/01_SOURCE_LEDGER.md.
 */
const SCRIPT: Beat[] = [
  {id: 'crash', scene: 'crash', lead: 0.6, min: 9.4, lines: [
    {text: 'According to the company’s account, a dermatologist was badly hurt in a car accident on the Autobahn.'},
  ]},
  {id: 'grip', scene: 'grip', min: 7.0, lines: [
    // decks: "can barely move his hand the 2-4 inches"; "facing the loss of his practice"
    {text: 'Afterward, he could barely make the back-and-forth stroke liposuction depends on.', say: 'Afterward, he could barely make the back and forth stroke that liposuction depends on.'},
    {text: 'He was facing the loss of his practice.', hold: 0.6},
  ]},
  {id: 'question', scene: 'question', lead: 0.5, min: 7.0, tail: 1.0, lines: [
    {text: 'So he asked engineers: could a machine do what his hand used to do?', onScreen: true},
  ]},
  {id: 'design', scene: 'design', min: 18.0, tail: 1.4, lines: [
    // MIKE: "I can't move my hand two to four inches the way traditional lipo requires."
    {text: 'By hand, the cannula travels back and forth, two to four inches a stroke.', hold: 1.0},
    // MFAQ #10: nearly 200 iterations
    {text: 'The engineers went through close to two hundred designs.', hold: 0.6},
    // STORY / MIKE / MFAQ #1 (vibration-assisted handpiece). Schematic only: PENDING Mike.
    {text: 'The result: a handpiece that adds its own small, fast motion at the cannula tip.', hold: 1.0},
    {text: 'That idea became FunSculpting.', say: 'That idea became Fun Sculpting.'},
  ]},
  {id: 'close', scene: 'close', tail: 2.4, lines: [
    {text: 'See the device, and walk through how the service would fit your practice.', hold: 0.5, onScreen: true},
    {text: 'Book a Practice Growth Call.', onScreen: true},
  ]},
];
export const BEATS: Beat[] = withMeasured(SCRIPT, MEASURED);
