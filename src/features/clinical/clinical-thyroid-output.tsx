import { useState } from 'react';
import { useStudy } from '@/core/study-store';
import { cardiacCycle, defaults } from '@/features/cardiac/cycle';
import { Card, Row, Type } from '@/shared/ui';
import { EjectionCurve } from './clinical-ejection';

const reference = { rate: defaults.rate, cycle: cardiacCycle(defaults.rate, defaults.fillingVolume) };
const patient = { rate: 110, cycle: cardiacCycle(110, 135) };

export function ThyroidOutputCurve() {
  return <EjectionCurve cycle={patient.cycle} />;
}

export function ClinicalThyroidOutput() {
  const locale = useStudy().preferences.locale;
  const es = locale === 'es';
  const [showPatient, setShowPatient] = useState(false);
  const [position, setPosition] = useState(0);
  const { cycle, rate } = showPatient ? patient : reference;
  const cursor = cycle.at(position * cycle.duration);
  const output = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(rate * cycle.strokeVolume / 1_000);

  return <Card>
    <Type variant="heading">{es ? 'Compara el gasto cardíaco' : 'Compare cardiac output'}</Type>
    <Row title={es ? 'Referencia · 75 latidos/min' : 'Reference · 75 beats/min'} selected={!showPatient}
      onPress={() => { setShowPatient(false); setPosition(0); }} testID="clinical-thyroid-reference" />
    <Row title={es ? 'Paciente · 110 latidos/min' : 'Patient · 110 beats/min'} selected={showPatient}
      onPress={() => { setShowPatient(true); setPosition(0); }} testID="clinical-thyroid-patient" />
    <EjectionCurve cycle={cycle} time={cursor.time} seek={time => setPosition(time / cycle.duration)} />
    <Type testID="clinical-thyroid-volume" accessibilityLiveRegion="polite">
      {es ? 'Volumen en el cursor' : 'Volume at cursor'} · {Math.round(cursor.volume)} mL
    </Type>
    <Row title={es ? 'Inicio de la eyección' : 'Start of ejection'} selected={position === cycle.events[1] / cycle.duration}
      onPress={() => setPosition(cycle.events[1] / cycle.duration)} testID="clinical-thyroid-start" />
    <Row title={es ? 'Fin de la eyección' : 'End of ejection'} selected={position === cycle.systole / cycle.duration}
      onPress={() => setPosition(cycle.systole / cycle.duration)} testID="clinical-thyroid-end" />
    <Type testID="clinical-thyroid-output" accessibilityLiveRegion="polite">
      {rate} × {cycle.strokeVolume} = {output} L/min
    </Type>
    <Type variant="small" tone="muted">{es
      ? 'Modelo didáctico. Frecuencia por minuto × mL por latido, convertido a L/min. Los volúmenes son ilustrativos.'
      : 'Teaching model. Rate per minute × mL per beat, converted to L/min. Volumes are illustrative.'}</Type>
  </Card>;
}
