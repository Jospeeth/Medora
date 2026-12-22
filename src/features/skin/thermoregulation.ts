export type ThermalCondition = 'cold' | 'neutral' | 'heat';

// Qualitative indices, not physiological measurements.
export function skinResponse(condition: ThermalCondition, humid: boolean) {
  const bloodFlow = { cold: .25, neutral: .5, heat: .9 }[condition];
  const sweat = condition === 'heat' ? .85 : 0;
  return { bloodFlow, sweat, evaporation: sweat * (humid ? .35 : .9) };
}
