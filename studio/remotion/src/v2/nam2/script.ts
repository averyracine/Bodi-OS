import {withMeasured} from '../timing.ts';
import type {Beat} from '../timing.ts';
import {MEASURED} from './measured.ts';
/**
 * Film 1 (V3): Not Another Machine. Pre-call film for physicians and practice owners.
 * Order follows the company's webinar (Fireflies: Physician Intro 11-13, Provider Webinars 12-07/12-09; V7.2 deck),
 * with the V7.2 / Master FAQ wording where the live calls overstate. Every factual line is sourced in
 * docs/v2/01_SOURCE_LEDGER.md; lines marked PENDING need Mike's sign-off.
 */

/** Illustrative economics (brief + MFAQ #57/#58; $4,400 conflicts with $5,400 in INV #46: PENDING Mike). */
export const ECON = {price: 6500, disposables: 250, payment: 4400};
export const econRows = [0, 1, 2].map((n) => ({cases: n, revenue: n * ECON.price, supplies: n * ECON.disposables,
  remains: n * (ECON.price - ECON.disposables) - ECON.payment}));

/** Business in a box: what FunSculpting supplies, one at a time. icon keys are drawn in scenes.tsx. */
export const BOX = [
  {id: 'training', icon: 'cap', title: 'Provider training', detail: 'Coursework, live cases, then proctored cases in your office', src: 'MFAQ #22'},
  {id: 'desk', icon: 'phone', title: 'Front-desk training', detail: 'How to answer the phone and run the consult', src: 'V7.2 (PENDING)'},
  {id: 'forms', icon: 'doc', title: 'Consent forms', detail: 'Pre- and post-op materials, ready to use', src: 'V7.2 (PENDING)'},
  {id: 'launch', icon: 'mega', title: 'Launch marketing', detail: 'A campaign for your launch. Ad budget set on your call.', src: 'MFAQ #73; V7.2 (PENDING)'},
] as const;

const SCRIPT: Beat[] = [
  {id: 'open', scene: 'open', lead: 0.2, lines: [
    {text: 'An empty treatment room still costs money.', hold: 0.45, onScreen: true},
    {text: 'Before you buy another device, ask what it takes to build a service around it.', hold: 0.4},
  ]},
  {id: 'room', scene: 'room', lines: [
    // webinar: "You don't need a surgery center… an 8 by 8 treatment room" (MFAQ Q53-54: requirements vary by state)
    {text: 'No surgery center needed. It fits a treatment room you already have.', onScreen: true},
  ]},
  {id: 'reveal', scene: 'reveal', lines: [
    // PENDING Mike: MFAQ #1/#3/#6 ("minimally invasive body contouring performed under local tumescent anesthesia"; patient awake)
    {text: 'This is FunSculpting: minimally invasive body contouring, done awake, under local anesthesia.',
      say: 'This is Fun Sculpting. Minimally invasive body contouring, done awake, under local anesthesia.'},
  ]},
  {id: 'diff', scene: 'diff', lines: [
    // MFAQ #1 (vibration-assisted handpiece; physically removes fat), #9 (no RF, laser or ultrasound energy)
    {text: 'No heat. No freezing. A vibration-assisted cannula physically removes the fat.', say: 'No heat. No freezing. A vibration assisted cannula physically removes the fat.', onScreen: true},
  ]},
  {id: 'fees', scene: 'fees', lines: [
    // MFAQ #52 (no per-use fee), #58 (about $250 disposables per standard case)
    {text: 'There’s no per-use fee. Disposables run about $250 a case.', say: 'There’s no per use fee. Disposables run about two hundred fifty dollars a case.', onScreen: true},
  ]},
  {id: 'box', scene: 'box', lines: [
    {text: 'And it comes as a business in a box:', hold: 0.25},
    {text: 'training for your provider, through proctored cases in your office;', hold: 0.3},
    {text: 'front-desk phone and consult training;', say: 'front desk phone and consult training;', hold: 0.3},
    {text: 'consent forms, and launch marketing.', hold: 0.45},
    // webinar 12-07: "You went to med school to be a medical doctor, not a marketing guru."
    {text: 'You went to medical school to practice medicine, not marketing.', hold: 0.5, onScreen: true},
  ]},
  {id: 'training', scene: 'training', lines: [
    // MFAQ #22: 40 h didactic → 10 procedural videos → 2 supervised live cases → 4 proctored cases at the practice
    {text: 'Training goes step by step: forty hours of coursework, ten procedure videos, two supervised live cases,', hold: 0.2},
    {text: 'then four proctored cases in your own office.', hold: 0.4},
  ]},
  {id: 'patients', scene: 'patients', lines: [
    // V9 / NCP: GLP-1 and hormone patients already in the database; MFAQ #36 caveat shown on screen
    {text: 'Your first patients may already be in your chart, like GLP-1 patients left with stubborn areas.',
      say: 'Your first patients may already be in your chart. Like G L P one patients, left with stubborn areas.', hold: 1.6},
  ]},
  {id: 'econ', scene: 'econ', lead: 0.4, tail: 0.8, lines: [
    {text: 'One illustrative month, at $6,500 a case, with disposables and a $4,400 equipment payment.',
      say: 'One illustrative month, at sixty five hundred dollars a case, with disposables and a forty four hundred dollar equipment payment.', hold: 0.5},
    {text: 'Zero cases: minus $4,400. One: $1,850. Two: $8,100.',
      say: 'Zero cases: minus forty four hundred. One: eighteen fifty. Two: eighty one hundred.', hold: 0.5},
    {text: 'Before labor and overhead. Pricing, volume and terms vary, and your call models break-even with your actual costs.',
      say: 'Before labor and overhead. Pricing, volume and terms vary, and your call models break even with your actual costs.', onScreen: true},
  ]},
  {id: 'close', scene: 'close', tail: 2.0, lines: [
    {text: 'Book a Practice Growth Call.', hold: 0.3, onScreen: true},
    {text: 'We’ll model the case volume, staffing, and launch plan for your practice.', onScreen: true},
  ]},
];
export const BEATS: Beat[] = withMeasured(SCRIPT, MEASURED);
