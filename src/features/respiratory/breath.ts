export const inspirationEnd = 0.4;
export const minimumRate = 8;
export const maximumRate = 24;

export function breathAt(position: number, depth = 1) {
  const time = Math.max(0, Math.min(1, position));
  const inhaling = time < inspirationEnd;
  const phasePosition = inhaling ? time / inspirationEnd : (time - inspirationEnd) / (1 - inspirationEnd);
  const eased = (1 - Math.cos(phasePosition * Math.PI)) / 2;
  const expansion = (inhaling ? eased : 1 - eased) * Math.max(0, Math.min(1, depth));
  return {
    expansion,
    phase: time === 0 || time === 1 ? 'end-expiration'
      : time === inspirationEnd ? 'end-inspiration' : inhaling ? 'inspiration' : 'expiration',
    // These are consistent teaching scales, not spirometry or a patient model.
    diaphragmDescent: expansion * 0.028,
    relativeVolume: 1 + expansion * 0.22
  } as const;
}
