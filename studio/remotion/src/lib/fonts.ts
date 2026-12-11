import {continueRender, delayRender, staticFile} from 'remotion';
const faces: [string, string, string, string][] = [
  ['InterDisplay', 'fonts/InterDisplay-Thin.otf', '100', 'normal'],
  ['InterDisplay', 'fonts/InterDisplay-ExtraLight.otf', '200', 'normal'],
  ['InterDisplay', 'fonts/InterDisplay-Light.otf', '300', 'normal'],
  ['InterDisplay', 'fonts/InterDisplay-Regular.otf', '400', 'normal'],
  ['InterDisplay', 'fonts/InterDisplay-Medium.otf', '500', 'normal'],
  ['InterDisplay', 'fonts/InterDisplay-SemiBold.otf', '600', 'normal'],
  ['InstrumentSerif', 'fonts/InstrumentSerif-Regular.woff2', '400', 'normal'],
  ['InstrumentSerif', 'fonts/InstrumentSerif-Italic.woff2', '400', 'italic'],
  ['JBMono', 'fonts/JetBrainsMono-Light.ttf', '300', 'normal'],
  ['JBMono', 'fonts/JetBrainsMono-Regular.ttf', '400', 'normal'],
  ['JBMono', 'fonts/JetBrainsMono-Medium.ttf', '500', 'normal'],
];
let loaded = false;
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const h = delayRender('fonts');
  Promise.all(faces.map(([fam, url, weight, style]) => {
    const ff = new FontFace(fam, `url(${staticFile(url)})`, {weight, style});
    return ff.load().then((f) => (document as any).fonts.add(f));
  })).then(() => continueRender(h)).catch((e) => { console.error(e); continueRender(h); });
};
