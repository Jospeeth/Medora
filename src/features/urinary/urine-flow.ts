type Point = [number, number, number];
type Marker = { id: string; point: Point; kind: 'filtrate' | 'urine' };

function landmarks(...points: Point[]): Point[] {
  return points.map(([x, depth, height]) => [x / 1000, height / 1000, -depth / 1000]);
}

function path(points: Point[]) {
  let length = 0;
  const distances = points.map((point, index) => {
    if (index > 0) {
      const from = points[index - 1];
      length += Math.hypot(point[0] - from[0], point[1] - from[1], point[2] - from[2]);
    }
    return length;
  });
  return (progress: number): Point => {
    const goal = progress * length;
    const index = distances.findIndex(distance => distance > goal);
    if (index === -1) return points[points.length - 1];
    const a = points[index - 1], b = points[index];
    const t = (goal - distances[index - 1]) / (distances[index] - distances[index - 1]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  };
}

// Macroscopic landmarks are registered to BodyParts3D. Intrarenal marks during
// filtration and tubular processing are regional pointers to the separate schematic.
const kidneys = [
  { id: 'right-kidney', ureter: 'right-ureter',
    cortex: landmarks([-77,-88,1038])[0],
    tubule: path(landmarks([-77,-88,1038], [-70,-92,1022], [-59,-92,1015])),
    collecting: path(landmarks([-59,-92,1015], [-57,-93,997], [-52,-95,985], [-31,-103,968])),
    transport: path(landmarks([-31,-103,968], [-32,-106,953], [-33,-113,929], [-33,-115,911], [-34,-105,896],
      [-36,-76,876], [-39,-63,849], [-36,-66,831], [-18,-73,816], [-12,-82,814])) },
  { id: 'left-kidney', ureter: 'left-ureter',
    cortex: landmarks([76,-77,1056])[0],
    tubule: path(landmarks([76,-77,1056], [70,-82,1034], [62,-83,1019])),
    collecting: path(landmarks([62,-83,1019], [62,-84,1011], [55,-89,1000], [30,-103,985])),
    transport: path(landmarks([30,-103,985], [29,-110,963], [30,-115,937], [29,-117,922], [30,-114,909],
      [32,-103,892], [33,-87,878], [36,-71,864], [39,-64,849], [37,-65,832], [27,-74,821], [15,-82,814])) }
];

const bladderRoutes = [path(landmarks([-12,-82,814], [-9,-96,808], [-1,-91,798])),
  path(landmarks([15,-82,814], [9,-98,808], [-1,-91,798]))];
const outlet = path(landmarks([-1,-91,798], [-1,-82,788], [-1,-96,776], [-1,-132,770], [-1,-166,767],
  [-1,-177,745], [-1,-181,728], [-1,-184,710]));

export const urinePhaseStarts = [0, .20, .38, .52, .76, .88] as const;
export const urineDuration = 30;

export function urineAt(position: number) {
  const time = Math.min(1, Math.max(0, position));
  const phase = urinePhaseStarts.findLastIndex(start => start <= time);
  const end = urinePhaseStarts[phase + 1] ?? 1;
  const progress = (time - urinePhaseStarts[phase]) / (end - urinePhaseStarts[phase]);
  const markers: Marker[] = [];
  const translucent: string[] = [];
  for (const [index, kidney] of kidneys.entries()) {
    if (phase <= 2) translucent.push(kidney.id);
    if (phase === 0) {
      markers.push({ id: kidney.id, point: kidney.cortex, kind: 'filtrate' });
    } else if (phase === 1) {
      markers.push({ id: kidney.id, point: kidney.tubule(progress), kind: 'filtrate' });
    } else if (phase === 2 || phase === 3) {
      const point = phase === 2 ? kidney.collecting(progress) : kidney.transport(progress);
      markers.push({ id: kidney.ureter, point, kind: 'urine' });
    } else if (phase === 4) {
      markers.push({ id: 'bladder', point: bladderRoutes[index](Math.min(1, progress * 2)), kind: 'urine' });
    }
  }
  if (phase >= 4) translucent.push('bladder');
  if (phase === 5) markers.push({ id: 'urethra', point: outlet(progress), kind: 'urine' });
  return { phase, progress, markers, translucent };
}
export type UrineFrame = ReturnType<typeof urineAt>;
