import {withMeasured} from '../timing.ts';
import type {Beat} from '../timing.ts';
import {MEASURED} from './measured.ts';
/**
 * PRE: the pre-meeting film ("watch this before we talk"), narrated by Avery Racine (VP Growth).
 * Built from the research sweep of Dec 2026: provider webinars and 1:1 sales calls (Fireflies), the emailed decks
 * (Executive Visual, 8×8 Room overview, V9.4), the Master FAQ 2026 and funsculpting.com (/practice-owners/ is the
 * wording baseline: it is the company's own most carefully hedged public copy). Sources per line in
 * docs/v2/05_PRE_SCRIPT.md. Order follows a device-sales first meeting: problem → who → what → why it's different →
 * the model → the math → where patients come from → what we do for you → objections → timeline → proof → agenda.
 */

export const ECON = {price: 6500, disposables: 250, payment: 4400};
export const PRE_ROWS = [1, 2, 4].map((n) => ({cases: n, remains: n * (ECON.price - ECON.disposables) - ECON.payment}));

export const QA = [
  {q: 'Who can perform it?', a: 'Trained NPs, PAs, MDs and DOs. Scope of practice varies by state; we check yours.'},
  {q: 'Do I need a surgery center?', a: 'No. A treatment room, a trained provider and local anesthesia. Facility rules vary by state.'},
  {q: 'Will patients come?', a: 'We won’t quote a lead number. We launch your marketing and start with the patients you already have.'},
  {q: 'Can you guarantee results?', a: 'No. Results vary by patient. On the call we’ll show real cases.'},
  {q: 'How do I pay for it?', a: 'Equipment financing, or an optional investor structure.'},
] as const;

const SCRIPT: Beat[] = [
  {id: 'hello', scene: 'hello', lead: 0.5, lines: [
    {text: 'Hi, I’m Avery Racine with FunSculpting.', hold: 0.3},
    {text: 'Before we talk, here’s the short version of who we are and what we do, so our time together goes to your practice.', hold: 0.5},
  ]},
  {id: 'problem', scene: 'problem', lines: [
    // /practice-owners/: "Most practices already own a device that never got used. That is not a pricing problem — it is an implementation problem."
    {text: 'Most practices already own a device that never got used.', hold: 0.5, onScreen: true},
    {text: 'That’s rarely a pricing problem. It’s an implementation problem.', hold: 0.6, onScreen: true},
  ]},
  {id: 'who', scene: 'who', lines: [
    // site footer; stat strip "550+ systems placed · 9 medical specialties"
    {text: 'FunSculpting is distributed by Inspiring Physicians Worldwide.', hold: 0.3},
    {text: 'More than five hundred fifty systems are placed, across nine medical specialties.', hold: 0.5, onScreen: true},
  ]},
  {id: 'what', scene: 'what', lines: [
    // /practice-owners/ hero; MFAQ #1, #3, #6; "Roughly 90 minutes for a typical case"
    {text: 'It’s minimally invasive body contouring, in your own treatment room, under local tumescent anesthesia, with the patient awake.', hold: 0.4},
    {text: 'A typical abdomen-and-flanks case takes about ninety minutes, performed by a trained NP, PA, MD or DO.', hold: 0.5},
  ]},
  {id: 'motion', scene: 'motion', lines: [
    // deck slide 14 (public PDF): "Born from an injury… worked with engineers on a new one." "about 200 engineering iterations"
    {text: 'The technology started with a dermatologist who could no longer make the standard liposuction stroke.', hold: 0.3},
    {text: 'He worked with engineers on a new motion. After about two hundred iterations, the tip sweeps a volume instead of a line.', hold: 0.5},
    {text: 'No heat, no laser, no ultrasound: mechanical motion, infiltration and aspiration.', hold: 0.4, onScreen: true},
    {text: 'Most of the industry made the same motion faster. FunSculpting changed the motion itself.', hold: 0.6, onScreen: true},
  ]},
  {id: 'own', scene: 'own', lines: [
    // /practice-owners/ Equipment: "no activation cards, no applicators to buy, no per-use fee … Two-year technology warranty"; MFAQ #52, #58
    {text: 'You own the system. No activation cards, no applicators to buy, and no per-use fee.', hold: 0.4},
    {text: 'Disposables run about $250 a case, and the technology carries a two-year warranty.', say: 'Disposables run about two hundred fifty dollars a case, and the technology carries a two year warranty.', hold: 0.5},
  ]},
  {id: 'math', scene: 'math', lead: 0.4, lines: [
    // /practice-growth/ contribution table; "Covered, not profited" (/practice-owners/)
    {text: 'Here’s the math, as an illustration. A typical case is $6,500. An example equipment payment is about $4,400 a month.',
      say: 'Here’s the math, as an illustration. A typical case is sixty five hundred dollars. An example equipment payment is about forty four hundred a month.', hold: 0.4},
    {text: 'One case a month covers that payment: covered, not profited.', hold: 0.4},
    {text: 'Two cases leave about $8,100. Four, about $20,600.', say: 'Two cases leave about eighty one hundred. Four, about twenty thousand six hundred.', hold: 0.4},
    {text: 'That’s before labor, marketing, facility and other overhead, and your terms will vary.', hold: 0.4, onScreen: true},
    {text: 'High ticket, low volume. You don’t need hundreds of patients. You need a handful.', hold: 0.6, onScreen: true},
  ]},
  {id: 'patients', scene: 'patients', lines: [
    // /practice-owners/ "Your best prospect is already on Thursday's schedule"; GLP-1 "the most common entry point we see"; MFAQ #36 caveat
    {text: 'Your first patients are often already on your schedule.', hold: 0.3, onScreen: true},
    {text: 'Weight-loss and GLP-1 patients are the most common starting point: they’ve lost the weight, and stubborn areas remain.',
      say: 'Weight loss and G L P one patients are the most common starting point. They’ve lost the weight, and stubborn areas remain.', hold: 0.4},
    {text: 'Med spas, hormone clinics and primary care practices add it the same way.', hold: 0.5, onScreen: true},
  ]},
  {id: 'box', scene: 'box', lines: [
    // /practice-owners/ "The turnkey system, piece by piece"; MFAQ #22; site "$2,500/mo launch marketing included, first 90 days"
    {text: 'What makes it work is everything around the device. We call it a business in a box.', hold: 0.4, onScreen: true},
    {text: 'Clinical training: about forty hours of coursework, live cases at our Center of Excellence in Scottsdale, then proctored first cases in your own office.', hold: 0.4, onScreen: true},
    {text: 'Front-desk training, so your team knows how to answer the phone and book the consult.', say: 'Front desk training, so your team knows how to answer the phone and book the consult.', hold: 0.4, onScreen: true},
    {text: 'Ninety days of launch marketing, included, starting as soon as your system is funded.', hold: 0.4, onScreen: true},
    {text: 'And if you need an operator or a medical director, we help you recruit them.', hold: 0.6, onScreen: true},
  ]},
  {id: 'qa', scene: 'qa', lines: [
    {text: 'Here are the questions every practice asks.', hold: 0.4, onScreen: true},
    {text: 'Who performs it? Trained NPs, PAs, MDs and DOs. NPs and PAs are our largest group of operators. Scope of practice varies by state, and we’ll check yours.', hold: 0.5, onScreen: true},
    {text: 'Do you need a surgery center? No. You need a treatment room, a trained provider and local anesthesia. Facility rules vary by state.', hold: 0.5, onScreen: true},
    {text: 'Will patients come? We won’t quote you a lead number. We launch your marketing, and we start with the patients you already have.', hold: 0.5, onScreen: true},
    {text: 'Can we guarantee results? No. Results vary by patient, and on the call we’ll show you real cases.', hold: 0.5, onScreen: true},
    {text: 'How do you pay for it? Conventional equipment financing, or an optional investor structure. We’ll walk through both.', hold: 0.6, onScreen: true},
  ]},
  {id: 'timeline', scene: 'timeline', lines: [
    // /practice-growth/ "From yes to first patient in about five weeks"; "typical, not guaranteed"
    {text: 'From yes to first patients typically takes about five weeks, depending on financing and training availability.', hold: 0.6, onScreen: true},
  ]},
  {id: 'proof', scene: 'proof', lines: [
    // /practice-owners/ "Ask them, not us … we'll connect you with owners who've been running the program for years."
    {text: 'And don’t just take our word for it. We’ll connect you with practice owners who’ve been running the program for years.', hold: 0.6, onScreen: true},
  ]},
  {id: 'close', scene: 'close', tail: 2.4, lines: [
    {text: 'So here’s what we’ll do today: learn about your practice, then model your case volume, staffing and launch plan.', hold: 0.4},
    {text: 'Let’s get started.', onScreen: true},
  ]},
];
export const BEATS: Beat[] = withMeasured(SCRIPT, MEASURED);
