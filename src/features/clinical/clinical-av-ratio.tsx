import { useState } from 'react';
import { avAtrialRate, avConducted, avNonconducted, avRatioPoints, avStripMs, avVentricularRate } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { cardiacCycle, defaults } from '@/features/cardiac/cycle';
import { CyclePlot } from '@/features/cardiac/cycle-plot';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';

export function AvRatioTrace({ conducted = false }: { conducted?: boolean }) {
  const { preferences } = useStudy();
  const es = preferences.locale === 'es';
  return <EcgTrace points={avRatioPoints} duration={avStripMs} mark={conducted ? avConducted : avNonconducted}
    label={es ? 'ECG esquemático con dos ondas P por cada QRS' : 'Schematic ECG with two P waves for each QRS'} />;
}

export function ClinicalAvRatio() {
  const { preferences } = useStudy();
  const es = preferences.locale === 'es';
  const [conducted, setConducted] = useState(true);
  return <Card>
    <Type variant="heading">{es ? 'Compara las ondas P' : 'Compare P waves'}</Type>
    <AvRatioTrace conducted={conducted} />
    <Row title={es ? 'Primera onda P' : 'First P wave'} selected={conducted}
      onPress={() => setConducted(true)} testID="clinical-av-first" />
    <Row title={es ? 'Segunda onda P' : 'Second P wave'} selected={!conducted}
      onPress={() => setConducted(false)} testID="clinical-av-second" />
    <Type accessibilityLiveRegion="polite" testID="clinical-av-readout">{conducted
      ? (es ? 'La primera onda P va seguida de un QRS.' : 'The first P wave is followed by a QRS.')
      : (es ? 'La segunda onda P queda sin QRS.' : 'The second P wave has no following QRS.')}</Type>
  </Card>;
}

const observed = cardiacCycle(avVentricularRate, defaults.fillingVolume);
const hypothetical = cardiacCycle(avAtrialRate, defaults.fillingVolume);

export function ClinicalAvOutput() {
  const { colors, preferences } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [fast, setFast] = useState(false);
  const [position, setPosition] = useState(0);
  const cycle = fast ? hypothetical : observed;
  const rate = fast ? avAtrialRate : avVentricularRate;
  const output = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(rate * cycle.strokeVolume / 1_000);
  const unit = es ? 'lpm' : 'bpm';
  return <Card>
    <Type variant="heading">{es ? 'Compara el gasto cardíaco' : 'Compare cardiac output'}</Type>
    <Row title={`${avVentricularRate} ${unit} · ${es ? 'Frecuencia ventricular del ECG' : 'ECG ventricular rate'}`} selected={!fast}
      onPress={() => setFast(false)} testID="clinical-av-output-observed" />
    <Row title={`${avAtrialRate} ${unit} · ${es ? 'Escenario hipotético' : 'Hypothetical setting'}`} selected={fast}
      onPress={() => setFast(true)} testID="clinical-av-output-hypothetical" />
    <Type accessibilityLiveRegion="polite" testID="clinical-av-output-readout">
      {`${cycle.strokeVolume} mL × ${rate} ${unit} = ${output} L/min`}
    </Type>
    <CyclePlot cycle={cycle} time={position * cycle.duration} name={es ? 'Volumen ventricular izquierdo' : 'Left ventricular volume'}
      unit="mL" ticks={[160, 120, 80, 40, 0]} traces={[{ points: cycle.volume, color: colors.primary }]}
      seek={value => setPosition(cycle.at(value).time / cycle.duration)} testID="clinical-av-output-plot" />
    <Row title={es ? 'Fin de la eyección' : 'End of ejection'} selected={Math.abs(position * cycle.duration - cycle.systole) < 0.0001}
      onPress={() => setPosition(cycle.systole / cycle.duration)} testID="clinical-av-end-ejection" />
    <Type variant="small" tone="muted">{es
      ? 'Modelo educativo con volumen sistólico fijo. El gasto calculado es esquemático.'
      : 'Educational model with fixed stroke volume. Calculated output is schematic.'}</Type>
  </Card>;
}
