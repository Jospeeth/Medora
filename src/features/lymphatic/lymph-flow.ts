type Point = [number, number, number];

// Atlas-registered teaching landmarks in source millimetres. The line represents
// a drainage pathway, not a segmented lumen or a measured flow velocity.
const route: Point[] = [
  [60,-47,813], [43,-49,851], [43,-20,937], [2,-22,1009], [0,-24,1090],
  [-4,-18,1168], [-7,-13,1200], [-8,-10,1250], [0,-10,1314], [10,-10,1372],
  [24,-13,1424], [31,-16,1423], [31,-16,1413]
].map(([x,y,z]) => [x / 1000, z / 1000, -y / 1000]);

export const lymphRoute = new Float32Array(route.flat());
export const lymphStages = [0, 2, 4, 5, 6, 12] as const;
export const lymphEnd = route.length - 1;

export function lymphAt(step: number) {
  const progress = Math.max(0, Math.min(lymphEnd, step));
  const index = Math.min(lymphEnd - 1, Math.floor(progress));
  const fraction = progress - index;
  const a = route[index], b = route[index + 1];
  return {
    phase: lymphStages.findLastIndex(start => start <= progress),
    point: a.map((value, axis) => value + (b[axis] - value) * fraction) as Point
  };
}
