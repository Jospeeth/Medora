import { useState } from 'react';
import { useStudy } from '@/core/study-store';
import { cardiacCycle, defaults } from '@/features/cardiac/cycle';
import { Card, Row, Type } from '@/shared/ui';
import { EjectionCurve } from './clinical-ejection';

const scenarios = [
  { id: 'reference', rate: defaults.rate, filling: defaults.fillingVolume, label: { es: 'Referencia', en: 'Reference' } },
  { id: 'loss', rate: defaults.rate, filling: 95, label: { es: 'Menor llenado', en: 'Reduced filling' } },
  { id: 'faster', rate: 100, filling: 95, label: { es: 'Menor llenado con taquicardia', en: 'Reduced filling with tachycardia' } }
].map(model => ({ ...model, cycle: cardiacCycle(model.rate, model.filling) }));

export function PelvicOutputCurve() {
  return <EjectionCurve cycle={scenarios[2].cycle} time={0} />;
}

export function ClinicalPelvicOutput() {
  const locale = useStudy().preferences.locale;
  const es = locale === 'es';
  const [selected, setSelected] = useState(scenarios[0]);
  const [time, setTime] = useState(0);
  const { cycle, rate } = selected;
  const output = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(rate * cycle.strokeVolume / 1_000);

  return <Card>
    <Type variant="heading">{es ? 'Compara frecuencia y gasto cardíaco' : 'Compare rate and cardiac output'}</Type>
    {scenarios.map(model => <Row key={model.id} title={model.label[locale]}
      subtitle={`${model.rate} ${es ? 'latidos/min' : 'beats/min'}`}
      selected={model.id === selected.id} onPress={() => { setSelected(model); setTime(0); }}
      testID={`clinical-pelvic-${model.id}`} />)}
    <EjectionCurve cycle={cycle} time={time} seek={value => setTime(cycle.at(value).time)} />
    <Type testID="clinical-pelvic-output" accessibilityLiveRegion="polite">{`${rate} × ${cycle.strokeVolume} = ${output} L/min`}</Type>
    <Type variant="small" tone="muted">{es
      ? 'Modelo didáctico. En los dos escenarios de menor llenado, el volumen sistólico se fija en 45 mL para comparar solo el efecto de la frecuencia.'
      : 'Teaching model. Both reduced-filling scenarios fix stroke volume at 45 mL to compare the effect of rate alone.'}</Type>
  </Card>;
}
