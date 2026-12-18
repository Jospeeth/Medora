export const phaseIds = ['contraction', 'ejection', 'relaxation', 'filling', 'atrial'] as const;
export type Phase = (typeof phaseIds)[number];
export const defaults = { rate: 75, fillingVolume: 120 };
export const limits = { rate: [60, 120], fillingVolume: [95, 145] } as const;

type Point = readonly [seconds: number, value: number];

function interpolate(points: readonly Point[], time: number) {
  for (let index = 1; index < points.length; index++) {
    const [end, value] = points[index];
    if (time <= end) {
      const [start, previous] = points[index - 1];
      return previous + (value - previous) * Math.max(0, (time - start) / (end - start));
    }
  }
  return points[points.length - 1][1];
}

export function cardiacCycle(rate: number, fillingVolume: number, pressureProfile: 'reference' | 'outflow-obstruction' = 'reference', endSystolicVolume = 50) {
  const bpm = Math.max(limits.rate[0], Math.min(limits.rate[1], rate));
  const edv = Math.max(limits.fillingVolume[0], Math.min(limits.fillingVolume[1], fillingVolume));
  const esv = Math.max(0, Math.min(edv, endSystolicVolume));
  const duration = 60 / bpm;
  // Systole shortens modestly. Most of the shorter beat comes out of diastole.
  const systole = 0.3 * Math.sqrt(duration / 0.8);
  const ejection = systole * 0.17;
  const relaxation = systole;
  const filling = relaxation + 0.075;
  const atrial = duration - 0.09 * Math.sqrt(duration / 0.8);
  const peak = ejection + (relaxation - ejection) * 0.43;
  const events = [0, ejection, relaxation, filling, atrial] as const;
  // Isolate the systolic pressure load while holding timing and volume constant.
  const peakVentricularPressure = pressureProfile === 'outflow-obstruction' ? 172 : 122;
  const ventricular: Point[] = [[0, 10], [ejection * 0.45, 28], [ejection, 80], [peak, peakVentricularPressure],
    [relaxation, 100], [relaxation + 0.03, 42], [filling, 7],
    [filling + (atrial - filling) * 0.45, 4], [atrial, 6], [duration, 10]];
  const aortic: Point[] = [[0, 84], [ejection, 80], [peak, 119], [relaxation, 100],
    [relaxation + 0.009, 96], [relaxation + 0.025, 101], [atrial, 88], [duration, 84]];
  const volume: Point[] = [[0, edv], [ejection, edv],
    [ejection + (relaxation - ejection) * 0.38, esv + (edv - esv) * 0.42], [relaxation, esv],
    [filling, esv], [filling + (atrial - filling) * 0.48, Math.max(esv, edv - 18)], [atrial, Math.max(esv, edv - 12)], [duration, edv]];

  function at(seconds: number) {
    const time = Math.max(0, Math.min(duration, seconds));
    const index = events.findIndex((_, i) => time < (events[i + 1] ?? Infinity));
    const phase = phaseIds[index];
    return {
      time, phase, mitralOpen: phase === 'filling' || phase === 'atrial', aorticOpen: phase === 'ejection',
      ventricular: interpolate(ventricular, time), aortic: interpolate(aortic, time), volume: interpolate(volume, time)
    };
  }

  return { duration, systole, events, peakEjectionTime: peak, edv, esv, strokeVolume: edv - esv, ventricular, aortic, volume, at };
}

export type Cycle = ReturnType<typeof cardiacCycle>;
