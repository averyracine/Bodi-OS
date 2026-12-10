import type {Beat} from '../timing.ts';
/**
 * Film 1 V2: Not Another Machine. Pre-call film for physicians and practice owners.
 * Every factual line is sourced in docs/v2/01_SOURCE_LEDGER.md. Lines marked PENDING need Mike's sign-off.
 */

/** Illustrative economics (brief + MFAQ #57/#58; $4,400 conflicts with $5,400 in INV #46: PENDING Mike). */
export const ECON = {price: 6500, disposables: 250, payment: 4400};
export const econRows = [0, 1, 2].map((n) => ({cases: n, revenue: n * ECON.price, supplies: n * ECON.disposables,
  remains: n * (ECON.price - ECON.disposables) - ECON.payment}));

/** Business-in-a-box deliverables, one at a time. who: 'fs' = FunSculpting supplies, 'team' = your team handles. */
export const BOX = [
  {id: 'training', who: 'fs', title: 'Provider training', detail: 'Coursework, supervised cases, then proctored cases in your office', src: 'MFAQ #22'},
  {id: 'desk', who: 'fs', title: 'Front-desk training', detail: 'Phone and consult scripts', src: 'V7.2 (PENDING)'},
  {id: 'forms', who: 'fs', title: 'Consent forms', detail: 'Pre- and post-procedure', src: 'V7.2 (PENDING)'},
  {id: 'launch', who: 'fs', title: 'Launch marketing', detail: 'Campaign set up for your launch. Ad budget set on your call.', src: 'MFAQ #73; V7.2 (PENDING)'},
  {id: 'book', who: 'team', title: 'Book consults', detail: 'Your front desk, with the scripts', src: 'INV #49'},
  {id: 'outreach', who: 'team', title: 'Tell existing patients', detail: 'Start with the patients you already see', src: 'MFAQ #78; V9'},
] as const;

export const BEATS: Beat[] = [
  {id: 'open', scene: 'open', lead: 0.1, lines: [
    {text: 'An empty treatment room still costs money.', hold: 0.4, onScreen: true},
    {text: 'Before you buy another device, ask what it takes to build a service around it.'},
  ]},
  {id: 'reveal', scene: 'reveal', min: 7.0, lines: [
    // PENDING Mike: paraphrase of MFAQ #1/#3/#6 ("minimally invasive body contouring performed under local tumescent anesthesia")
    {text: 'This is FunSculpting: minimally invasive body contouring, done in-office, under local anesthesia.'},
  ]},
  {id: 'box', scene: 'box', lines: [
    {text: 'It comes with training for your provider.', hold: 0.45},
    {text: 'Front-desk phone scripts. Consent forms. Launch marketing.', hold: 0.5},
    {text: 'Your team books the consults and reaches existing patients,'},
    {text: 'like a weight-management patient left with a stubborn area.', hold: 0.5},
  ]},
  {id: 'econ', scene: 'econ', lead: 0.4, tail: 0.7, lines: [
    {text: 'An illustrative month: $6,500 a case, $250 in disposables, $4,400 for equipment.', hold: 0.45},
    {text: 'Zero cases: minus $4,400. One case: $1,850 remains. Two: $8,100.', hold: 0.5},
    {text: 'All before labor and other overhead.', hold: 0.4},
    {text: 'Pricing, volume and payment terms vary. On your call, we model break-even with your actual costs.'},
  ]},
  {id: 'close', scene: 'close', tail: 2.0, lines: [
    {text: 'Book a Practice Growth Call.', hold: 0.3, onScreen: true},
    {text: 'We’ll model the case volume, staffing, and launch plan for your practice.', onScreen: true},
  ]},
];
