/**
 * V2 script timing (no JSX: Node can import this directly to write SRTs and the audio EDL).
 * Narration drives the cut: every line gets a duration from its word count at the target read
 * rate (130-145 wpm per the brief; 140 used), plus pauses for punctuation. When the real voice is
 * recorded, replace the estimates with measured line times (see `measured` on Line).
 */
export const WPM = 140;
/** text: caption/SRT wording. say: how the narrator reads it (numbers spelled out, brand split) when it differs.
 *  measured: seconds of the recorded (or scratch) read, filled from <film>/measured.ts. */
export type Line = {text: string; say?: string; gap?: number; hold?: number; measured?: number; onScreen?: boolean};
export type Beat = {id: string; scene: string; lines: Line[]; lead?: number; tail?: number; min?: number; props?: Record<string, unknown>};
export type TimedLine = Line & {start: number; end: number; beat: string};
export type Timeline = {beats: (Beat & {start: number; dur: number})[]; lines: TimedLine[]; total: number};

export const lineSeconds = (text: string) => {
  const words = text.replace(/[–—-]/g, ' ').split(/\s+/).filter((w) => /[\w$]/.test(w)).length;
  const numbers = (text.match(/\$[\d,]+/g) ?? []).length; // spoken prices take longer than one word
  const commas = (text.match(/[,;:]/g) ?? []).length;
  const stops = (text.match(/[.?!]/g) ?? []).length;
  return (words + numbers * 1.6) / (WPM / 60) + commas * 0.16 + Math.max(0, stops - 1) * 0.3;
};

export const timeline = (beats: Beat[]): Timeline => {
  let t = 0; const out: Timeline = {beats: [], lines: [], total: 0};
  for (const b of beats) {
    const start = t; let c = start + (b.lead ?? 0.35);
    for (const l of b.lines) {
      c += l.gap ?? 0;
      const d = l.measured ?? lineSeconds(l.text);
      out.lines.push({...l, start: c, end: c + d, beat: b.id});
      c += d + (l.hold ?? 0.32);
    }
    const dur = Math.max(b.min ?? 0, c - start + (b.tail ?? 0.4));
    out.beats.push({...b, start, dur: Math.round(dur * 30) / 30});
    t = start + Math.round(dur * 30) / 30;
  }
  out.total = t; return out;
};


/** Apply measured line lengths (from a voice recording or the scratch voice) to a script. */
export const withMeasured = (beats: Beat[], measured: Record<string, number>): Beat[] =>
  beats.map((b) => ({...b, lines: b.lines.map((l) => (measured[l.text] ? {...l, measured: measured[l.text]} : l))}));
