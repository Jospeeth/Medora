import { useState } from 'react';
import { calciumBeatMs, calciumQtPoints, calciumQtWindows } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';

type Scenario = keyof typeof calciumQtPoints;

export function CalciumQtTrace({ scenario = 'prolonged', highlighted = false }: {
  scenario?: Scenario; highlighted?: boolean;
}) {
  const es = useStudy().preferences.locale === 'es';
  const label = scenario === 'prolonged'
    ? (es ? 'ECG esquemático. Tramo largo entre el final del QRS y el inicio de T.'
      : 'Schematic ECG. Long segment between the end of QRS and the start of T.')
    : (es ? 'ECG esquemático de referencia a 60 latidos por minuto.'
      : 'Schematic reference ECG at 60 beats per minute.');
  return <EcgTrace points={calciumQtPoints[scenario]} duration={calciumBeatMs} divisions={25}
    mark={highlighted ? calciumQtWindows[scenario] : undefined} label={label} />;
}

export function ClinicalCalciumQt() {
  const es = useStudy().preferences.locale === 'es';
  const [scenario, setScenario] = useState<Scenario>('reference');
  const { start, end } = calciumQtWindows[scenario];
  return <Card>
    <Type variant="heading">{es ? 'Compara el intervalo QT' : 'Compare the QT interval'}</Type>
    <Row title={es ? 'Trazado de referencia' : 'Reference strip'} selected={scenario === 'reference'}
      onPress={() => setScenario('reference')} testID="clinical-calcium-reference" />
    <Row title={es ? 'Trazado del caso' : 'Case strip'} selected={scenario === 'prolonged'}
      onPress={() => setScenario('prolonged')} testID="clinical-calcium-case" />
    <CalciumQtTrace scenario={scenario} highlighted />
    <Type accessibilityLiveRegion="polite" testID="clinical-calcium-readout">
      {es ? 'Duración del QT' : 'QT duration'} · {end - start} ms
    </Type>
    <Type variant="small" tone="muted">{es
      ? 'Mide del inicio del QRS al final de T. Ambos trazados sintéticos usan 60 latidos/min.'
      : 'Measure from QRS onset to the end of T. Both synthetic strips use 60 beats/min.'}</Type>
  </Card>;
}
