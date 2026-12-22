import type { Cycle } from './cycle';

export const valveIds = ['tricuspid', 'mitral', 'pulmonary', 'aortic'] as const;
export type Valve = (typeof valveIds)[number];
type Point = readonly [number, number, number];

// Landmarks registered to the bundled model. These are teaching paths, not a fluid simulation.
const paths: Record<Valve, readonly Point[]> = {
  tricuspid: [[-.013, 1.248, .123], [-.006, 1.226, .133], [.002, 1.216, .135], [.019, 1.201, .147], [.032, 1.191, .152]],
  mitral: [[.030, 1.249, .098], [.029, 1.230, .108], [.034, 1.217, .112], [.046, 1.207, .129], [.055, 1.196, .137]],
  pulmonary: [[.033, 1.193, .155], [.026, 1.225, .155], [.028, 1.252, .145], [.027, 1.275, .145], [.034, 1.283, .121]],
  aortic: [[.054, 1.195, .132], [.039, 1.219, .124], [.019, 1.244, .122], [.011, 1.266, .122], [.015, 1.294, .114]]
};

export const valveAnchors: Record<Valve, { center: Point; direction: Point; radius: number }> = {
  tricuspid: { center: paths.tricuspid[2], direction: [.48, -.68, .26], radius: .020 },
  mitral: { center: paths.mitral[2], direction: [.42, -.71, .37], radius: .020 },
  pulmonary: { center: paths.pulmonary[2], direction: [0, 1, -.12], radius: .014 },
  aortic: { center: paths.aortic[2], direction: [-.23, 1, 0], radius: .013 }
};

export function heartFlow(cycle: Cycle, seconds: number) {
  const state = cycle.at(seconds);
  const inlet = state.mitralOpen;
  const outlet = state.aorticOpen;
  const opening = inlet ? cycle.events[3] : outlet ? cycle.events[1] : state.time;
  const closing = inlet ? cycle.duration : outlet ? cycle.events[2] : state.time;
  const progress = opening < closing ? (state.time - opening) / (closing - opening) : 0;
  const openness = opening < closing ? Math.min(1, progress * 11 + .04, (1 - progress) * 10 + .04) : 0;
  return {
    ...state, progress, openness,
    valves: { tricuspid: inlet, mitral: inlet, pulmonary: outlet, aortic: outlet } as Record<Valve, boolean>
  };
}

export type HeartFrame = ReturnType<typeof heartFlow>;

export function flowPoints(valve: Valve, progress: number) {
  const path = paths[valve];
  const output = new Float32Array(18);
  for (let i = 0; i < 6; i++) {
    const head = Math.min(1, Math.max(0, progress * 1.55 - i * .10));
    const distance = head * (path.length - 1);
    const segment = Math.min(path.length - 2, Math.floor(distance));
    const a = path[segment], b = path[segment + 1], fraction = distance - segment;
    for (let axis = 0; axis < 3; axis++) output[i * 3 + axis] = a[axis] + (b[axis] - a[axis]) * fraction;
  }
  return output;
}
