export const maxElbowAngle = 105;
export type ElbowFrame = { angle: number; direction: 'flexion' | 'extension' };

export function elbowFrame(degrees: number, direction: ElbowFrame['direction']): ElbowFrame {
  return { angle: Math.max(0, Math.min(maxElbowAngle, degrees)), direction };
}

export function elbowMeshMotion(id: string, frame: ElbowFrame): [number, number, number] {
  const radians = -frame.angle * Math.PI / 180;
  if (id === 'radius' || id === 'ulna') return [radians, 1, 0];
  if (id === 'biceps' || id === 'brachialis' || id === 'triceps') {
    const active = (id === 'triceps') === (frame.direction === 'extension');
    return [radians, 2, active ? .18 : 0];
  }
  return [0, 0, 0];
}
