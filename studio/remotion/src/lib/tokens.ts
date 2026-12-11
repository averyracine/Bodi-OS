export const C = {
  ink: '#06080C', night: '#0B1220', steel: '#7D8A9C', bone: '#EEE9E2',
  ash: '#9A958F', ember: '#F26A21', gold: '#F7B32B', cold: '#A9C4E0',
};
export const F = {
  display: '"InterDisplay", "Inter Display", Inter, sans-serif',
  serif: '"InstrumentSerif", serif',
  mono: '"JBMono", "JetBrains Mono", monospace',
};
/** responsive helpers: unit = 1% of the short side, so type scales across 16:9 / 9:16 / 4K */
export const useLayout = (w: number, h: number) => {
  const u = Math.min(w, h) / 100;
  const vertical = h > w;
  return {u, vertical, w, h};
};
