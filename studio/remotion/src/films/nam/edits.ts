import {AmplitudeScene, Covered, Economics, EndCard, HookPrice, HookRoom, Ignition, LateNight, LightOn, Overhead, Reveal, Revisited, Schedule, SystemScene} from './Scenes';

export const registry = {lightOn: LightOn, schedule: Schedule, overhead: Overhead, lateNight: LateNight, covered: Covered, ignition: Ignition,
  reveal: Reveal, amplitude: AmplitudeScene, system: SystemScene, economics: Economics, revisited: Revisited, endCard: EndCard,
  hookRoom: HookRoom, hookPrice: HookPrice};

export {master, hooks, cut30, cut15} from './edl';
