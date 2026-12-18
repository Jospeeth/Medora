import { useState } from 'react';
import { irregularPoints, irregularRPeaks, irregularRR, irregularStripMs } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';

export function ClinicalEcg() {
  const { preferences } = useStudy();
  const [segment, setSegment] = useState<number>();
  const es = preferences.locale === 'es';
  const mark = segment === undefined ? undefined : { start: irregularRPeaks[segment], end: irregularRPeaks[segment + 1] };
  return <Card>
    <Type variant="heading">{es ? 'Derivación II · Trazado sintético' : 'Lead II · Synthetic trace'}</Type>
    <EcgTrace points={irregularPoints} duration={irregularStripMs} mark={mark}
      label={es ? 'Fragmento esquemático de ECG con cinco complejos QRS' : 'Schematic ECG excerpt with five QRS complexes'} />
    <Type tone="muted">{es ? 'Selecciona dos picos consecutivos para medir su separación.' : 'Select two consecutive peaks to measure their spacing.'}</Type>
    {irregularRR.map((duration, index) => <Row key={index} title={`R${index + 1}–R${index + 2}`}
      subtitle={segment === index ? `${duration} ms` : undefined}
      selected={segment === index} onPress={() => setSegment(index)} testID={`clinical-rr-${index}`} />)}
    {segment !== undefined && <Type accessibilityLiveRegion="polite" testID="clinical-rr-value">
      {`R${segment + 1}–R${segment + 2} · ${irregularRR[segment]} ms`}
    </Type>}
  </Card>;
}
