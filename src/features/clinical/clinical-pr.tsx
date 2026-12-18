import { useState } from 'react';
import { longPrPoints, longPrWindows } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';

export function ClinicalPr() {
  const { preferences } = useStudy();
  const es = preferences.locale === 'es';
  const [selected, setSelected] = useState(0);
  const mark = longPrWindows[selected];

  return <Card>
    <Type variant="heading">{es ? 'Derivación II · Trazado sintético' : 'Lead II · Synthetic trace'}</Type>
    <EcgTrace points={longPrPoints} mark={mark} />
    {longPrWindows.map((window, index) => <Row key={window.start}
      title={`PR · ${es ? 'Latido' : 'Beat'} ${index + 1}`} selected={index === selected}
      onPress={() => setSelected(index)} testID={`clinical-pr-${index}`} />)}
    <Type accessibilityLiveRegion="polite" testID="clinical-pr-readout">
      {`PR · ${mark.start}–${mark.end} ms · ${es ? 'Duración' : 'Duration'} ${mark.end - mark.start} ms`}
    </Type>
  </Card>;
}
