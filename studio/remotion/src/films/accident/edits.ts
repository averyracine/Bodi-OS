import {AccidentEnd, Before, DeviceNow, Embankment, Exists, Iterations, Motion, Necessity, Question, Road, Signal, TrayScene} from './Scenes';

export const registry = {road: Road, embankment: Embankment, tray: TrayScene, before: Before, question: Question, iterations: Iterations,
  signal: Signal, motion: Motion, necessity: Necessity, deviceNow: DeviceNow, exists: Exists, end: AccidentEnd};
export {master, cut30} from './edl';
