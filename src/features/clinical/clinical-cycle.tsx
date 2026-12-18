import { useMemo, useState } from 'react';
import { cardiacCycle, defaults } from '@/features/cardiac/cycle';
import { CyclePlot } from '@/features/cardiac/cycle-plot';
import { useStudy } from '@/core/study-store';
import { Card, Row, Type } from '@/shared/ui';

const phases = [
  { id: 'contraction', es: 'Contracción', en: 'Contraction' },
  { id: 'ejection', es: 'Durante la eyección', en: 'During ejection' },
  { id: 'filling', es: 'Llenado', en: 'Filling' }
] as const;

export function ClinicalCycle() {
  const { colors, preferences } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [obstruction, setObstruction] = useState(false);
  const cycle = useMemo(() => cardiacCycle(defaults.rate, defaults.fillingVolume,
    obstruction ? 'outflow-obstruction' : 'reference'), [obstruction]);
  const landmarks = [0, cycle.peakEjectionTime, cycle.events[3]];
  const [time, setTime] = useState(cycle.peakEjectionTime);
  const state = cycle.at(time);
  const gap = Math.round(state.ventricular - state.aortic);
  const text = `${es ? 'VI' : 'LV'} ${Math.round(state.ventricular)} · Aorta ${Math.round(state.aortic)} mmHg`;

  return <Card>
    <Type variant="heading">{es ? 'Ciclo cardíaco · Comparar presiones' : 'Cardiac cycle · Compare pressures'}</Type>
    <Row title={es ? 'Modelo de referencia' : 'Reference model'} selected={!obstruction}
      onPress={() => setObstruction(false)} testID="clinical-cycle-reference" />
    <Row title={es ? 'Obstrucción de salida' : 'Outflow obstruction'} selected={obstruction}
      onPress={() => setObstruction(true)} testID="clinical-cycle-obstruction" />
    <CyclePlot cycle={cycle} time={state.time} name={es ? 'Presión' : 'Pressure'} unit="mmHg"
      ticks={[180, 140, 100, 60, 20, 0]} traces={[
        { points: cycle.ventricular, color: colors.primary },
        { points: cycle.aortic, color: colors.teal, dashed: true }
      ]} seek={value => setTime(cycle.at(value).time)} testID="clinical-cycle-pressure" />
    <Type variant="small" tone="muted">
      <Type tone="primary">━</Type> {es ? 'Ventrículo izquierdo' : 'Left ventricle'}    <Type tone="teal">┄</Type> Aorta
    </Type>
    <Type testID="clinical-cycle-readout" accessibilityLiveRegion="polite">
      {text}
      {state.aorticOpen && ` · ${es ? 'Diferencia' : 'Difference'} ${gap} mmHg`}
    </Type>
    {phases.map((phase, index) => <Row key={phase.id} title={phase[locale]}
      selected={time === landmarks[index]} onPress={() => setTime(landmarks[index])} testID={`clinical-cycle-${phase.id}`} />)}
    <Type variant="small" tone="muted">
      {es ? 'Simulación esquemática. Solo cambia la presión ventricular durante la eyección. La diferencia instantánea del gráfico es independiente del gradiente medio del Doppler ficticio.'
        : 'Schematic simulation. Only ventricular pressure during ejection changes. The instantaneous difference on the plot is separate from the fictional mean Doppler gradient.'}
    </Type>
  </Card>;
}
