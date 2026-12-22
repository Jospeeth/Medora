export type Vec3 = [number, number, number];
export type AtlasPose = { yaw: number; pitch: number; zoom: number };

export const rightFemur = 'FMA24474';
export const rightTibia = 'FMA24477';
export const rightFibula = 'FMA24480';
export const rightPatella = 'FMA24486';
export const kneeBones = [rightFemur, rightTibia, rightFibula, rightPatella];
export const maxKneeFlexion = 110;

export function kneeMotion(id: string, degrees: number): { angle: number; offset: Vec3 } {
  const fraction = Math.max(0, Math.min(maxKneeFlexion, degrees)) * Math.PI / 180;
  // Posterior rotation of the right shank around the approximate femoral condylar axis.
  if (id === rightTibia || id === rightFibula) return { angle: fraction, offset: [0, 0, 0] };
  // Approximate inferior glide and tilt along the anterior femoral groove.
  if (id === rightPatella) return {
    angle: fraction * 0.42,
    offset: [0, -0.008 * Math.sin(fraction / 2), -0.014 * (1 - Math.cos(fraction))]
  };
  return { angle: 0, offset: [0, 0, 0] };
}

