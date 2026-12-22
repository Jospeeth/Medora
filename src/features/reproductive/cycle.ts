export const lastCycleDay = 28;
export const cycleStages = [1, 6, 14, 15] as const;
type Sample = readonly [day: number, level: number];

// Independent qualitative scales for each hormone, without concentration units.
export const cycleTraces = {
  estradiol: [[1,18],[5,23],[10,55],[13,88],[15,37],[21,61],[28,18]],
  lh: [[1,13],[10,15],[12,20],[13,83],[14,92],[15,26],[18,13],[28,13]],
  progesterone: [[1,12],[12,7],[15,16],[18,57],[22,86],[25,53],[28,12]],
  fsh: [[1,27],[5,33],[11,18],[14,48],[17,17],[24,13],[28,25]]
} as const;

export function cycleAt(value: number) {
  const day = Math.min(lastCycleDay, Math.max(1, value));
  const phase = cycleStages.findLastIndex(start => start <= day);
  const ovarian = phase < 2 ? 'follicular' : phase === 2 ? 'ovulation' : 'luteal';
  const uterine = phase === 0 ? 'menstrual' : phase < 3 ? 'proliferative' : 'secretory';
  function interpolate(trace: readonly Sample[]) {
    const index = trace.findIndex(([time]) => time >= day);
    if (index <= 0) return trace[0][1];
    const [start, from] = trace[index - 1], [end, to] = trace[index];
    return from + (to - from) * (day - start) / (end - start);
  }
  return { day, phase, ovarian, uterine, estradiol: interpolate(cycleTraces.estradiol),
    lh: interpolate(cycleTraces.lh), progesterone: interpolate(cycleTraces.progesterone), fsh: interpolate(cycleTraces.fsh) };
}
