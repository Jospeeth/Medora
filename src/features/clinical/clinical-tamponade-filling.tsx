import { useState } from 'react';
import { useStudy } from '@/core/study-store';
import { cardiacCycle, defaults } from '@/features/cardiac/cycle';
import { Card, Row, Type } from '@/shared/ui';
import { EjectionCurve } from './clinical-ejection';

const reference = cardiacCycle(defaults.rate, defaults.fillingVolume);
const restricted = cardiacCycle(defaults.rate, 95);

export function RestrictedFillingCurve() {
  return <EjectionCurve cycle={restricted} time={0} />;
}

export function ClinicalTamponadeFilling() {
  const es = useStudy().preferences.locale === 'es';
  const [less, setLess] = useState(false);
  const [time, setTime] = useState(0);
  const cycle = less ? restricted : reference;
  const cursor = cycle.at(time);

  return <Card>
    <Type variant="heading">{es ? 'Compara el llenado ventricular' : 'Compare ventricular filling'}</Type>
    <Row title={es ? 'Llenado de referencia' : 'Reference filling'} selected={!less}
      onPress={() => setLess(false)} testID="clinical-tamponade-reference" />
    <Row title={es ? 'Llenado reducido' : 'Reduced filling'} selected={less}
      onPress={() => setLess(true)} testID="clinical-tamponade-restricted" />
    <EjectionCurve cycle={cycle} time={cursor.time} seek={setTime} />
    <Type accessibilityLiveRegion="polite" testID="clinical-tamponade-volume">
      {es ? 'Volumen en el cursor' : 'Volume at cursor'} · {Math.round(cursor.volume)} mL
    </Type>
    <Row title={es ? 'Fin de la diástole' : 'End of diastole'} selected={time === 0}
      onPress={() => setTime(0)} testID="clinical-tamponade-ed" />
    <Row title={es ? 'Fin de la sístole' : 'End of systole'} selected={time === cycle.systole}
      onPress={() => setTime(cycle.systole)} testID="clinical-tamponade-es" />
    <Type testID="clinical-tamponade-stroke">{es ? 'Volumen sistólico' : 'Stroke volume'} · {cycle.edv} − {cycle.esv} = {cycle.strokeVolume} mL</Type>
    <Type variant="small" tone="muted">{es
      ? 'Modelo didáctico. Mantiene fija la frecuencia y el volumen telesistólico para aislar el efecto del llenado. Los valores no son mediciones de la paciente.'
      : 'Teaching model. Heart rate and end-systolic volume are fixed to isolate the effect of filling. The values are not patient measurements.'}</Type>
  </Card>;
}
