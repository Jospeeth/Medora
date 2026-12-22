// This timeline expands millisecond events into a learnable sequence.
export const impulseStarts = [0, .13, .27, .43, .79] as const;
export const impulseDuration = 18;
export const trace = [[0, -70], [.08, -70], [.13, -55], [.27, 34], [.35, -58], [.39, -79], [.43, -70]] as const;
export const nodePositions = [0, .25, .5, .75, 1] as const;

export function impulseAt(position: number, myelinated: boolean) {
  const time = Math.max(0, Math.min(1, position));
  const phase = impulseStarts.findLastIndex(start => start <= time);
  const end = impulseStarts[phase + 1] ?? 1;
  const step = (time - impulseStarts[phase]) / (end - impulseStarts[phase]);
  const index = trace.findIndex(([start]) => start > time);
  let voltage: number = -70;
  if (index > 0) {
    const [a, from] = trace[index - 1];
    const [b, to] = trace[index];
    voltage = from + (to - from) * ((time - a) / (b - a));
  }
  const conduction = phase < 3 ? 0 : phase > 3 ? 1 : Math.min(1, step * (myelinated ? 1.33 : 1));
  const node = Math.min(nodePositions.length - 1, Math.floor(conduction * (nodePositions.length - 1) + 1e-8));
  return { phase, voltage, conduction, node, synapse: phase === 4 ? step : 0 };
}
export type ImpulseFrame = ReturnType<typeof impulseAt>;
