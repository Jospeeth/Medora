import { useState } from 'react';
import { ecgMarks, peakedTPoints, peakedTWindow, stripMs } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';

export function PeakedTTrace({ selection }: { selection?: 'qrs' | 't' }) {
  const es = useStudy().preferences.locale === 'es';
  const mark = selection === 't' ? peakedTWindow : selection === 'qrs' ? ecgMarks[2] : undefined;
  return <EcgTrace points={peakedTPoints} duration={stripMs} mark={mark}
    label={es ? 'Trazado esquemático de dos latidos. La deflexión posterior al QRS es alta y estrecha.'
      : 'Schematic two-beat strip. The deflection after the QRS is tall and narrow.'} />;
}

export function ClinicalPeakedT() {
  const es = useStudy().preferences.locale === 'es';
  const [selection, setSelection] = useState<'qrs' | 't'>('qrs');
  return <Card>
    <Type variant="heading">{es ? 'Compara el QRS y la onda T' : 'Compare QRS and T wave'}</Type>
    <PeakedTTrace selection={selection} />
    <Row title={es ? 'Complejo QRS' : 'QRS complex'} selected={selection === 'qrs'}
      onPress={() => setSelection('qrs')} testID="clinical-renal-qrs" />
    <Row title={es ? 'Onda T' : 'T wave'} selected={selection === 't'}
      onPress={() => setSelection('t')} testID="clinical-renal-t" />
    <Type accessibilityLiveRegion="polite" testID="clinical-renal-ecg-readout">{selection === 'qrs'
      ? (es ? 'El complejo estrecho representa la despolarización ventricular.' : 'The narrow complex represents ventricular depolarization.')
      : (es ? 'La onda picuda después del ST representa la repolarización ventricular.' : 'The peaked wave after the ST segment represents ventricular repolarization.')}</Type>
  </Card>;
}
