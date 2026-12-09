import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig, getStaticFiles} from 'remotion';
import {Layer, TextCtx} from './Type';
import {Grain, Vignette, Letterbox} from './Finish';

/** One edit event: play `scene` starting at its local second `in` for `dur` seconds. */
export type Shot = {scene: string; in?: number; dur: number; props?: Record<string, unknown>};
export type EditProps = {
  shots: Shot[]; film: string; showText?: boolean; layer?: Layer; audio?: string; grain?: number;
  letterbox?: (t: number) => number | null; // returns open 0..1, or null for none
};

export const editDuration = (shots: Shot[]) => shots.reduce((a, s) => a + s.dur, 0);

/** Renders an EDL. Each shot is its own Sequence; `in` is applied by offsetting an inner Sequence. */
/** Scene registries by film id (props must be serialisable, so components are looked up here). */
export const REGISTRY: Record<string, Record<string, React.FC<any>>> = {};

export const Edit: React.FC<EditProps> = ({shots, film, showText = true, layer: layerProp, audio, grain = 0.05}) => {
  const layer: Layer = layerProp ?? (showText ? 'all' : 'picture');
  const registry = REGISTRY[film];
  const {fps} = useVideoConfig();
  let at = 0;
  const hasAudio = audio && getStaticFiles().some((f) => f.name === audio);
  return (
    <TextCtx.Provider value={{show: layer !== 'picture', layer}}>
      <AbsoluteFill style={layer === 'text' ? {visibility: 'hidden'} : {background: '#000'}}>
        {shots.map((s, i) => {
          const from = Math.round(at * fps); const d = Math.round(s.dur * fps); at += s.dur;
          const Comp = registry[s.scene];
          if (!Comp) throw new Error('Unknown scene ' + s.scene);
          return (
            <Sequence key={i} from={from} durationInFrames={d} name={s.scene} premountFor={0}>
              <Sequence from={-Math.round((s.in ?? 0) * fps)} layout="none">
                <Comp {...(s.props ?? {})} />
              </Sequence>
            </Sequence>
          );
        })}
        {layer !== 'text' && <><Vignette strength={0.42} /><Grain opacity={grain} /></>}
        {hasAudio && layer !== 'text' && <Audio src={staticFile(audio!)} />}
      </AbsoluteFill>
    </TextCtx.Provider>
  );
};
