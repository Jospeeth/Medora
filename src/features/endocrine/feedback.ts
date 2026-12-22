export type Perturbation = 'low' | 'baseline' | 'high';

export const lastStep = 140;
export const tickMs = 100;

// Unitless, qualitative feedback. Different response rates show the downstream delay.
export function thyroidFeedback(perturbation: Perturbation, step: number) {
  let trh = 1;
  let tsh = 1;
  let thyroid = { low: .52, baseline: 1, high: 1.48 }[perturbation];
  const ticks = Math.min(lastStep, Math.max(0, Math.floor(step)));

  for (let tick = 0; tick < ticks; tick++) {
    const inhibition = 1 / (1 + .85 * (thyroid - 1));
    const nextTrh = trh + .09 * (inhibition - trh);
    const nextTsh = tsh + .055 * (trh * inhibition - tsh);
    thyroid += .045 * (tsh - thyroid);
    trh = nextTrh;
    tsh = nextTsh;
  }
  return { trh, tsh, thyroid };
}
