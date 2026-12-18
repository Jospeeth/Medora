import { useEffect, useMemo, useState } from 'react';
import { Linking, View } from 'react-native';
import { router } from 'expo-router';
import { useStudy } from '@/core/study-store';
import { cardiacSources, phaseContent } from '@/content/cardiac-cycle';
import { Button, Card, Header, Page, Row, Type, vertical } from '@/shared/ui';
import { cardiacCycle, defaults, limits, phaseIds } from './cycle';
import { CyclePlot } from './cycle-plot';

const copy = {
  en: {
    title: 'Cardiac cycle', subtitle: 'Explore a single beat of the left heart.',
    rate: 'Heart rate', edv: 'End-diastolic volume', stroke: 'Stroke volume', period: 'Beat duration',
    pressure: 'Pressure', ventricular: 'Left ventricle', aortic: 'Aorta', volume: 'Left ventricular volume',
    play: 'Play in slow motion', pause: 'Pause', reset: 'Reset', timeline: 'Time within the beat',
    previous: 'Previous phase', next: 'Next phase', phases: 'Valve events and filling', mitral: 'Mitral valve',
    aorticValve: 'Aortic valve', open: 'open', closed: 'closed',
    note: 'Educational model. Changing heart rate mainly changes diastolic time. End-diastolic volume changes stroke volume while end-systolic volume stays at 50 mL. Pressure curves are schematic and independent of the volume control.',
    lower: 'Decrease', raise: 'Increase',
  },
  es: {
    title: 'Ciclo cardíaco', subtitle: 'Explora un latido del corazón izquierdo.',
    rate: 'Frecuencia cardíaca', edv: 'Volumen telediastólico', stroke: 'Volumen sistólico', period: 'Duración del latido',
    pressure: 'Presión', ventricular: 'Ventrículo izquierdo', aortic: 'Aorta', volume: 'Volumen del ventrículo izquierdo',
    play: 'Reproducir en cámara lenta', pause: 'Pausar', reset: 'Restablecer', timeline: 'Tiempo dentro del latido',
    previous: 'Fase anterior', next: 'Fase siguiente', phases: 'Eventos valvulares y llenado', mitral: 'Válvula mitral',
    aorticValve: 'Válvula aórtica', open: 'abierta', closed: 'cerrada',
    note: 'Modelo educativo. La frecuencia modifica principalmente el tiempo diastólico. El volumen telediastólico cambia el volumen sistólico y el volumen telesistólico permanece en 50 mL. Las curvas de presión son esquemáticas e independientes del control de volumen.',
    lower: 'Disminuir', raise: 'Aumentar',
  }
};

function Parameter({ id, label, value, unit, range, onChange }: {
  id: string; label: string; value: number; unit: string; range: readonly [number, number]; onChange: (value: number) => void;
}) {
  const { preferences } = useStudy();
  const s = copy[preferences.locale];
  return <View style={{ gap: 8 }}>
    <Type variant="heading">{label}</Type>
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
      <View accessible accessibilityRole="adjustable" accessibilityLabel={label}
        accessibilityValue={{ min: range[0], max: range[1], now: value, text: `${value} ${unit}` }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={event => onChange(value + (event.nativeEvent.actionName === 'increment' ? 5 : -5))}>
        <Type variant="title" testID={`cycle-${id}-value`}>{value} {unit}</Type>
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button secondary label="−" accessibilityLabel={`${s.lower} ${label}`} disabled={value <= range[0]}
          testID={`cycle-${id}-minus`} onPress={() => onChange(value - 5)} />
        <Button secondary label="+" accessibilityLabel={`${s.raise} ${label}`} disabled={value >= range[1]}
          testID={`cycle-${id}-plus`} onPress={() => onChange(value + 5)} />
      </View>
    </View>
  </View>;
}

export function CardiacScreen() {
  const { t, colors, preferences } = useStudy();
  const locale = preferences.locale;
  const s = copy[locale];
  const [rate, setRate] = useState(defaults.rate);
  const [edv, setEdv] = useState(defaults.fillingVolume);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const cycle = useMemo(() => cardiacCycle(rate, edv), [rate, edv]);
  const state = cycle.at(position * cycle.duration);
  const phase = phaseIds.indexOf(state.phase);
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const timeText = `${number.format(state.time)} / ${number.format(cycle.duration)} s`;
  const pressureTraces = useMemo(() => [
    { points: cycle.ventricular, color: colors.primary },
    { points: cycle.aortic, color: colors.teal, dashed: true }
  ], [cycle, colors.primary, colors.teal]);
  const volumeTraces = useMemo(() => [{ points: cycle.volume, color: colors.primary }], [cycle, colors.primary]);

  useEffect(() => {
    if (!playing) return;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      const delta = Math.min(now - last, 100) / (3000 * cycle.duration);
      last = now;
      setPosition(current => (current + delta) % 1);
    }, 50);
    return () => clearInterval(timer);
  }, [playing, cycle.duration]);

  function seek(time: number) {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(1, time / cycle.duration)));
  }

  function jump(index: number) {
    seek(cycle.events[index] + (index === 0 ? 0 : 0.00001));
  }

  return <Page footer={<Button secondary label={t.back} onPress={() => router.back()} testID="cycle-back" />}>
    <Header title={s.title} subtitle={s.subtitle} />
    <Card>
      <Parameter id="rate" label={s.rate} range={limits.rate} value={rate} unit={locale === 'es' ? 'lpm' : 'bpm'}
        onChange={value => setRate(Math.max(limits.rate[0], Math.min(limits.rate[1], value)))} />
      <Parameter id="volume" label={s.edv} range={limits.fillingVolume} value={edv} unit="mL"
        onChange={value => setEdv(Math.max(limits.fillingVolume[0], Math.min(limits.fillingVolume[1], value)))} />
      <Type variant="small" tone="muted" testID="cycle-summary">
        {s.period} · {number.format(cycle.duration)} s    {s.stroke} · {cycle.strokeVolume} mL
      </Type>
    </Card>
    <Card>
      <CyclePlot cycle={cycle} time={state.time} name={s.pressure} unit="mmHg" ticks={[140, 100, 60, 20, 0]}
        traces={pressureTraces} seek={seek} testID="cycle-pressure" />
      <Type variant="small" tone="muted">
        <Type variant="small" tone="primary">━</Type> {s.ventricular}    <Type variant="small" tone="teal">┄</Type> {s.aortic}
      </Type>
      <CyclePlot cycle={cycle} time={state.time} name={s.volume} unit="mL" ticks={[160, 120, 80, 40, 0]}
        traces={volumeTraces} seek={seek} testID="cycle-volume-plot" />
      <View accessible accessibilityRole="adjustable" accessibilityLabel={s.timeline}
        accessibilityValue={{ min: 0, max: 100, now: Math.round(position * 100), text: timeText }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={event => seek(state.time + cycle.duration * (event.nativeEvent.actionName === 'increment' ? 0.05 : -0.05))}>
        <Type variant="small" tone="muted">{s.timeline} · {timeText}</Type>
        <Type variant="small" tone="muted">{s.ventricular} {Math.round(state.ventricular)} mmHg · {s.aortic} {Math.round(state.aortic)} mmHg · {Math.round(state.volume)} mL</Type>
      </View>
      <Button label={playing ? s.pause : s.play} icon={playing ? 'pause.fill' : 'play.fill'}
        onPress={() => setPlaying(value => !value)} testID="cycle-play" />
    </Card>
    <Card>
      <Type variant="eyebrow" tone="primary">{phaseContent[locale][state.phase][1]}</Type>
      <Type variant="heading" accessibilityRole="header" testID="cycle-current-phase">{phaseContent[locale][state.phase][0]}</Type>
      <Type>{phaseContent[locale][state.phase][2]}</Type>
      <Type variant="small" tone="muted">{s.mitral} {state.mitralOpen ? s.open : s.closed} · {s.aorticValve} {state.aorticOpen ? s.open : s.closed}</Type>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Button secondary label={s.previous} disabled={phase === 0} onPress={() => jump(phase - 1)} />
        <Button secondary label={s.next} disabled={phase === phaseIds.length - 1} onPress={() => jump(phase + 1)} />
      </View>
    </Card>
    <View style={vertical}>
      <Type variant="heading" accessibilityRole="header">{s.phases}</Type>
      {phaseIds.map((id, index) => <Row key={id} title={phaseContent[locale][id][1]}
        subtitle={`${number.format(cycle.events[index])} s · ${phaseContent[locale][id][0]}`}
        selected={id === state.phase} onPress={() => jump(index)} testID={`cycle-phase-${id}`} />)}
    </View>
    <Button secondary label={s.reset} testID="cycle-reset" onPress={() => { seek(0); setRate(defaults.rate); setEdv(defaults.fillingVolume); }} />
    <Type variant="small" tone="muted">{s.note}</Type>
    <Type variant="small" tone="muted">{t.contentStatus}</Type>
    <Row title={t.sources} subtitle="OpenStax" onPress={() => void Linking.openURL(cardiacSources.phases).catch(() => undefined)} />
    <Row title="Advances in Physiology Education" onPress={() => void Linking.openURL(cardiacSources.tracing).catch(() => undefined)} />
  </Page>;
}
