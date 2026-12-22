import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AppState, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { phaseContent } from '@/content/cardiac-cycle';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Row, Type } from '@/shared/ui';
import { cardiacCycle, defaults, phaseIds } from './cycle';
import { CyclePlot } from './cycle-plot';
import { heartFlow, valveIds } from './heart-flow';

const valves = {
  tricuspid: { es: 'Tricúspide', en: 'Tricuspid' }, mitral: { es: 'Mitral', en: 'Mitral' },
  pulmonary: { es: 'Pulmonar', en: 'Pulmonary' }, aortic: { es: 'Aórtica', en: 'Aortic' }
};
const attribution = 'BodyParts3D, © The Database Center for Life Science · CC BY 4.0';

export function HeartLabScreen() {
  const { target: initialTarget } = useAtlasTarget('/heart-lab');
  const { colors, preferences, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [simulation, setSimulation] = useState(!initialTarget);
  const [rate, setRate] = useState(defaults.rate);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(initialTarget);
  const width = useRef(0);
  const cycle = useMemo(() => cardiacCycle(rate, defaults.fillingVolume), [rate]);
  const frame = heartFlow(cycle, position * cycle.duration);
  const phase = phaseIds.indexOf(frame.phase);
  const activeFlow = frame.valves.mitral ? (es ? 'Aurículas → ventrículos' : 'Atria → ventricles')
    : frame.valves.aortic ? (es ? 'Ventrículos → aorta y tronco pulmonar' : 'Ventricles → aorta and pulmonary trunk')
    : (es ? 'Sin flujo a través de las válvulas' : 'No flow across the valves');

  useEffect(() => {
    if (!playing) return;
    let last: number | undefined;
    let animation: number;
    function advance(now: number) {
      const elapsed = last === undefined ? 0 : Math.min(now - last, 100);
      last = now;
      if (elapsed > 0) {
        const step = elapsed / (4000 * cycle.duration);
        setPosition(value => (value + step) % 1);
      }
      animation = requestAnimationFrame(advance);
    }
    animation = requestAnimationFrame(advance);
    const subscription = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { cancelAnimationFrame(animation); subscription.remove(); };
  }, [playing, cycle.duration]);

  function seek(fraction: number) {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(1, fraction)));
  }
  function jump(index: number) {
    const start = cycle.events[index];
    const end = cycle.events[index + 1] ?? cycle.duration;
    seek((start + end) / (2 * cycle.duration));
  }

  return <Page fixed={!simulation} footer={<Button label={t.back} onPress={() => router.back()} secondary testID="heart-lab-back" />}>
    <Header title={es ? 'Corazón 3D' : '3D heart'} subtitle={es ? 'Anatomía, válvulas y flujo' : 'Anatomy, valves and flow'} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={es ? 'Ciclo cardíaco' : 'Cardiac cycle'} secondary={!simulation} testID="heart-lab-cycle"
        onPress={() => { setSimulation(true); setSelected(undefined); }} />
      <Button label={es ? 'Anatomía' : 'Anatomy'} secondary={simulation} testID="heart-lab-anatomy"
        onPress={() => { setSimulation(false); setPlaying(false); setSelected(undefined); }} />
    </View>
    <HeartViewer fill={!simulation} onSelect={simulation ? undefined : setSelected} key={simulation ? 'flow' : 'anatomy'} target={selected} complete frame={simulation ? frame : undefined} />
    {simulation ? <>
      <Card>
        <Type variant="heading" testID="heart-lab-phase" accessibilityLiveRegion={playing ? 'none' : 'polite'}>
          {phaseContent[locale][frame.phase][0]}
        </Type>
        <Type testID="heart-lab-flow">{activeFlow}</Type>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button label={playing ? (es ? 'Pausar' : 'Pause') : (es ? 'Reproducir' : 'Play')}
            onPress={() => setPlaying(value => !value)} testID="heart-lab-play" />
          <Button label={es ? 'Anterior' : 'Previous'} secondary onPress={() => jump((phase + 4) % 5)} testID="heart-lab-previous" />
          <Button label={es ? 'Siguiente' : 'Next'} secondary onPress={() => jump((phase + 1) % 5)} testID="heart-lab-next" />
        </View>
        <Pressable accessibilityRole="adjustable" accessibilityLabel={es ? 'Posición del latido' : 'Beat position'}
          accessibilityValue={{ min: 0, max: 100, now: Math.round(position * 100) }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={event => seek(position + (event.nativeEvent.actionName === 'increment' ? .05 : -.05))}
          onLayout={event => { width.current = event.nativeEvent.layout.width; }}
          onPress={event => { if (width.current) seek(event.nativeEvent.locationX / width.current); }}
          style={{ minHeight: 44, justifyContent: 'center' }} testID="heart-lab-seek">
          <View pointerEvents="none" style={{ height: 6, borderRadius: 3, backgroundColor: colors.line }}>
            <View style={{ height: 6, borderRadius: 3, width: `${100 * position}%`, backgroundColor: colors.primary }} />
          </View>
        </Pressable>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <Type testID="heart-lab-rate">{rate} {es ? 'latidos/min' : 'beats/min'}</Type>
          <Button secondary label="−" accessibilityLabel={es ? 'Reducir frecuencia' : 'Decrease rate'}
            onPress={() => setRate(value => Math.max(60, value - 5))} disabled={rate === 60} testID="heart-lab-rate-down" />
          <Button secondary label="+" accessibilityLabel={es ? 'Aumentar frecuencia' : 'Increase rate'}
            onPress={() => setRate(value => Math.min(120, value + 5))} disabled={rate === 120} testID="heart-lab-rate-up" />
        </View>
      </Card>
      <Card>
        <Type variant="heading">{es ? 'Estado de las válvulas' : 'Valve state'}</Type>
        {valveIds.map(id => <Type key={id} testID={`heart-lab-valve-${id}`}>
          {valves[id][locale]} · {frame.valves[id] ? (es ? 'Abierta' : 'Open') : (es ? 'Cerrada' : 'Closed')}
        </Type>)}
        <Type variant="small" tone="muted">{es
          ? 'Rojo: sangre más oxigenada. Azul: sangre menos oxigenada. La animación muestra el flujo que atraviesa las válvulas.'
          : 'Red: more oxygenated blood. Blue: less oxygenated blood. Animation shows flow across the valves.'}</Type>
      </Card>
      <Card>
        <CyclePlot cycle={cycle} time={frame.time} name={es ? 'Volumen del ventrículo izquierdo' : 'Left ventricular volume'}
          unit="mL" ticks={[160, 120, 80, 40, 0]} traces={[{ points: cycle.volume, color: colors.primary }]}
          seek={seconds => seek(seconds / cycle.duration)} testID="heart-lab-volume" />
        {phaseIds.map((id, index) => <Row key={id} title={phaseContent[locale][id][0]} selected={phase === index}
          onPress={() => jump(index)} testID={`heart-lab-phase-${id}`} />)}
      </Card>
      <Type variant="small" tone="muted">{es
        ? 'Simulación didáctica. Sincroniza las dos mitades del corazón y aproxima el movimiento de las valvas. Los puntos indican dirección de flujo.'
        : 'Teaching simulation. Both sides of the heart are synchronized and leaflet motion is approximate. Dots indicate flow direction.'}</Type>
    </> : null}
    <Type variant="small" tone="muted">{attribution}</Type>
  </Page>;
}
