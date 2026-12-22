import smallBowel from '../../content/digestive-intestine-paths.json' with { type: 'json' };

type Point = [number, number, number];
type Section = { id: string; phase: number; duration: number; radius: number; points: Point[] };

function landmarks(...world: Point[]): Point[] {
  return world.map(([x, depth, height]) => [x / 1000, height / 1000, -depth / 1000]);
}

// Millimetre landmarks registered to BodyParts3D 4.0. Durations are presentation seconds.
const segments: Section[] = [
  { id: 'esophagus', phase: 0, duration: 4, radius: .017, points: landmarks(
    [-1,-94,1389], [0,-84,1334], [1,-72,1286], [-2,-71,1239], [2,-75,1212], [2,-80,1190], [5,-91,1162], [17,-117,1120]) },
  { id: 'stomach', phase: 1, duration: 6, radius: .035, points: landmarks(
    [17,-117,1120], [49,-127,1120], [77,-135,1116], [72,-143,1088], [44,-158,1078], [13,-174,1055], [-11,-160,1057], [-29,-147,1061]) },
  { id: 'duodenum', phase: 2, duration: 3, radius: .020, points: landmarks(
    [-29,-147,1061], [-38,-135,1063], [-54,-118,1044], [-59,-117,1027], [-29,-130,995], [-10,-139,1015], [15,-139,1026], [36,-137,1013]) },
  { id: 'jejunum', phase: 2, duration: 8, radius: .015, points: [
    ...landmarks([36,-137,1013]), ...smallBowel.jejunum.map(([x,y,z]): Point => [x,y,z]), ...landmarks([-57,-150,942])] },
  { id: 'ileum', phase: 2, duration: 8, radius: .015, points: [
    ...landmarks([-57,-150,942]), ...smallBowel.ileum.map(([x,y,z]): Point => [x,y,z]), ...landmarks([-72,-125,886])] },
  { id: 'cecum', phase: 3, duration: 2, radius: .022, points: landmarks(
    [-72,-125,886], [-80,-125,888], [-97,-118,898]) },
  { id: 'ascending-colon', phase: 3, duration: 3, radius: .030, points: landmarks(
    [-97,-118,898], [-98,-116,925], [-96,-115,952], [-92,-115,983], [-89,-116,1013], [-82,-127,1035], [-78,-147,1033]) },
  { id: 'transverse-colon', phase: 3, duration: 3, radius: .028, points: landmarks(
    [-78,-147,1033], [-52,-156,1027], [-23,-172,1018], [-6,-176,1014], [21,-174,1018], [38,-164,1021], [68,-141,1037], [86,-125,1040]) },
  { id: 'descending-colon', phase: 3, duration: 4, radius: .025, points: landmarks(
    [86,-125,1040], [84,-116,1026], [87,-115,999], [92,-107,967], [94,-107,937], [98,-110,909], [89,-115,893],
    [61,-104,876], [49,-104,863], [35,-99,848], [20,-90,834], [4,-72,837], [4,-55,848]) },
  { id: 'rectum', phase: 4, duration: 3, radius: .025, points: landmarks(
    [4,-55,848], [1,-47,835], [2,-35,816]) }
];

const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
let elapsed = 0;
const route = segments.map(segment => {
  const start = elapsed;
  elapsed += segment.duration;
  let total = 0;
  const lengths = segment.points.map((point, index) => {
    if (index > 0) total += distance(point, segment.points[index - 1]);
    return total;
  });
  return { ...segment, start, end: elapsed, total, lengths };
});

export const transitDuration = elapsed;
export const transitPhaseStarts = route.filter((segment, index) => index === 0 || route[index - 1].phase !== segment.phase)
  .map(segment => segment.start / transitDuration);

function pointAt(segment: (typeof route)[number], position: number): Point {
  const index = segment.lengths.findIndex(length => length > position);
  if (index < 0) return segment.points[segment.points.length - 1];
  const from = segment.points[index - 1];
  const to = segment.points[index];
  const t = (position - segment.lengths[index - 1]) / (segment.lengths[index] - segment.lengths[index - 1]);
  return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t];
}

export function transitAt(position: number) {
  const time = Math.min(1, Math.max(0, position)) * transitDuration;
  const segment = route.find(item => time < item.end - 1e-8) ?? route[route.length - 1];
  const fraction = Math.max(0, (time - segment.start) / segment.duration);
  const progress = segment.phase === 3 ? (1 - Math.cos(Math.PI * fraction)) / 2 : fraction;
  const length = progress * segment.total;
  const behind = Math.max(0, length - segment.radius * .85);
  const strength = segment.phase === 4 ? 0 : Math.min(1, length / segment.radius) * Math.min(1, (segment.total - length) / segment.radius);
  return { id: segment.id, phase: segment.phase, bolus: pointAt(segment, length),
    contraction: pointAt(segment, behind), radius: segment.radius, strength };
}
export type TransitFrame = ReturnType<typeof transitAt>;
