import { useState } from 'react';
import { fastSinusP, fastSinusPoints, fastSinusRate, fastSinusRPeaks, fastSinusRR, fastSinusStripMs } from '@/content/ecg';
import { useStudy } from '@/core/study-store';
import { cardiacCycle, defaults } from '@/features/cardiac/cycle';
import { CyclePlot } from '@/features/cardiac/cycle-plot';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { Card, Row, Type } from '@/shared/ui';

const rrWindows = fastSinusRPeaks.slice(1).map((end, index) => ({ start: fastSinusRPeaks[index], end }));
const fastCycle = cardiacCycle(fastSinusRate, defaults.fillingVolume);
const referenceCycle = cardiacCycle(defaults.rate, defaults.fillingVolume);

export function FastSinusTrace({ mark }: { mark?: { start: number; end: number } }) {
  const es = useStudy().preferences.locale === 'es';
  return <EcgTrace points={fastSinusPoints} duration={fastSinusStripMs} divisions={30} mark={mark}
      label={es ? 'ECG esquemático con complejos regulares' : 'Schematic ECG with regular complexes'} />;
}

export function ClinicalSinusEcg() {
  const { preferences } = useStudy();
  const es = preferences.locale === 'es';
  const [mark, setMark] = useState<'p' | number>('p');
  const region = mark === 'p' ? fastSinusP : rrWindows[mark];
  return <Card>
    <Type variant="heading">{es ? 'Derivación II · Trazado sintético' : 'Lead II · Synthetic trace'}</Type>
    <FastSinusTrace mark={region} />
    <Row title={es ? 'Onda P' : 'P wave'} selected={mark === 'p'} onPress={() => setMark('p')} testID="fast-pulse-mark-p" />
    {rrWindows.map((window, index) => <Row key={window.start} title={`R${index + 1}–R${index + 2}`}
      selected={mark === index} onPress={() => setMark(index)} testID={`fast-pulse-mark-rr-${index}`} />)}
    <Type testID="fast-pulse-ecg-readout" accessibilityLiveRegion="polite">
      {mark === 'p'
        ? (es ? 'Busca una onda P antes de cada QRS.' : 'Look for one P wave before each QRS.')
        : `R${mark + 1}–R${mark + 2} · ${fastSinusRR} ms · ${fastSinusRate} ${es ? 'lpm' : 'bpm'}`}
    </Type>
  </Card>;
}

export function ClinicalRateCycle() {
  const { colors, preferences } = useStudy();
  const es = preferences.locale === 'es';
  const unit = es ? 'lpm' : 'bpm';
  const [fast, setFast] = useState(true);
  const [position, setPosition] = useState(0);
  const cycle = fast ? fastCycle : referenceCycle;
  const time = position * cycle.duration;
  const diastole = Math.round((cycle.duration - cycle.systole) * 1000);
  return <Card>
    <Type variant="heading">{es ? 'Compara el tiempo diastólico' : 'Compare diastolic time'}</Type>
    <Row title={`${defaults.rate} ${unit} · ${es ? 'Referencia' : 'Reference'}`} selected={!fast} onPress={() => setFast(false)} testID="fast-pulse-cycle-reference" />
    <Row title={`${fastSinusRate} ${unit} · ECG`} selected={fast} onPress={() => setFast(true)} testID="fast-pulse-cycle-ecg" />
    <Type testID="fast-pulse-cycle-readout" accessibilityLiveRegion="polite">
      {`${es ? 'Latido' : 'Beat'}: ${Math.round(cycle.duration * 1000)} ms · ${es ? 'Diástole' : 'Diastole'}: ${diastole} ms`}
    </Type>
    <CyclePlot cycle={cycle} time={time} name={es ? 'Volumen ventricular izquierdo' : 'Left ventricular volume'}
      unit="mL" ticks={[160, 120, 80, 40, 0]} traces={[{ points: cycle.volume, color: colors.primary }]}
      seek={value => setPosition(cycle.at(value).time / cycle.duration)} testID="fast-pulse-cycle-plot" />
    <Row title={es ? 'Inicio de la diástole' : 'Start of diastole'} selected={Math.abs(time - cycle.systole) < 0.0001}
      onPress={() => setPosition(cycle.systole / cycle.duration)} testID="fast-pulse-cycle-diastole" />
    <Type variant="small" tone="muted">{es
      ? 'Modelo educativo. Los volúmenes se mantienen fijos para comparar solo la duración de las fases.'
      : 'Educational model. Volumes are held constant to compare phase duration alone.'}</Type>
  </Card>;
}
