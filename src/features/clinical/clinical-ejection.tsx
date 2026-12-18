import { useState } from 'react';
import { useStudy } from '@/core/study-store';
import { cardiacCycle, defaults, type Cycle } from '@/features/cardiac/cycle';
import { CyclePlot } from '@/features/cardiac/cycle-plot';
import { Card, Row, Type } from '@/shared/ui';

const reference = cardiacCycle(defaults.rate, 140);
const reduced = cardiacCycle(defaults.rate, 140, 'reference', 90);

export function EjectionCurve({ cycle = reduced, time = cycle.systole, seek }: {
  cycle?: Cycle; time?: number; seek?: (seconds: number) => void;
}) {
  const { colors, preferences } = useStudy();
  return <CyclePlot cycle={cycle} time={time} name={preferences.locale === 'es' ? 'Volumen ventricular izquierdo' : 'Left ventricular volume'}
    unit="mL" ticks={[160, 120, 80, 40, 0]} traces={[{ points: cycle.volume, color: colors.primary }]}
    seek={seek} testID="ejection-volume-plot" />;
}

export function ClinicalEjection() {
  const { preferences } = useStudy();
  const es = preferences.locale === 'es';
  const [less, setLess] = useState(true);
  const [time, setTime] = useState(reduced.systole);
  const cycle = less ? reduced : reference;
  return <Card>
    <Type variant="heading">{es ? 'Compara la eyección ventricular' : 'Compare ventricular ejection'}</Type>
    <Row title={es ? 'Modelo de referencia' : 'Reference model'} selected={!less}
      onPress={() => setLess(false)} testID="clinical-ejection-reference" />
    <Row title={es ? 'Modelo con menor eyección' : 'Lower ejection model'} selected={less}
      onPress={() => setLess(true)} testID="clinical-ejection-reduced" />
    <EjectionCurve cycle={cycle} time={time} seek={value => setTime(cycle.at(value).time)} />
    <Type testID="clinical-ejection-volume" accessibilityLiveRegion="polite">
      {`${es ? 'Volumen en el cursor' : 'Volume at cursor'} · ${Math.round(cycle.at(time).volume)} mL`}
    </Type>
    <Row title={es ? 'Fin de la diástole' : 'End of diastole'} selected={time === 0}
      onPress={() => setTime(0)} testID="clinical-ejection-end-diastole" />
    <Row title={es ? 'Fin de la sístole' : 'End of systole'} selected={time === cycle.systole}
      onPress={() => setTime(cycle.systole)} testID="clinical-ejection-end-systole" />
    <Type variant="small" tone="muted">{es
      ? 'Curvas esquemáticas. La frecuencia y el volumen inicial se mantienen fijos.'
      : 'Schematic curves. Rate and starting volume are held constant.'}</Type>
  </Card>;
}
