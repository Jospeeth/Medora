import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Pressable, View } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { impulsePhases } from '@/content/nervous-phases';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Row, Type } from '@/shared/ui';
import { impulseAt, impulseDuration, impulseStarts } from './impulse';
import { ImpulseDiagram } from './impulse-diagram';

const actions = {
  en: { title: '3D nervous system', subtitle: 'Brain, spinal cord and nerve signaling', process: 'Nerve impulse', anatomy: 'Anatomy',
    play: 'Play', pause: 'Pause', restart: 'Restart', structures: 'Central nervous system',
    trajectory: 'Nerve impulse simulation position', stages: 'Stages of neural transmission', next: 'Next stage',
    myelin: 'Myelinated axon', noMyelin: 'Unmyelinated axon',
    note: 'Simplified teaching model. Timing, voltage and distances are illustrative. The voltage trace represents one site on the axon.' },
  es: { title: 'Sistema nervioso 3D', subtitle: 'Encéfalo, médula espinal y señalización nerviosa', process: 'Impulso nervioso', anatomy: 'Anatomía',
    play: 'Reproducir', pause: 'Pausar', restart: 'Reiniciar', structures: 'Sistema nervioso central',
    trajectory: 'Posición en la simulación del impulso', stages: 'Etapas de la transmisión nerviosa', next: 'Siguiente etapa',
    myelin: 'Axón con mielina', noMyelin: 'Axón sin mielina',
    note: 'Modelo didáctico simplificado. El tiempo, el voltaje y las distancias son ilustrativos. La curva muestra el potencial en un punto del axón.' }
};

export function NervousScreen() {
  const { target: initialTarget, mode: initialMode } = useAtlasTarget('/nervous');
  const { colors, preferences, t } = useStudy();
  const locale = preferences.locale;
  const labels = actions[locale];
  const [simulation, setSimulation] = useState(initialMode === 'simulation');
  const [myelinated, setMyelinated] = useState(true);
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(initialTarget);
  const trackWidth = useRef(0);
  const frame = impulseAt(position, myelinated);
  const [phase, detail] = impulsePhases[frame.phase][locale];

  useFocusEffect(useCallback(() => () => setPlaying(false), []));
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    const timer = setInterval(() => {
      const now = performance.now();
      const step = Math.min(now - last, 100) / (impulseDuration * 1000);
      last = now;
      setPosition(value => Math.min(1, value + step));
    }, 40);
    const app = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { clearInterval(timer); app.remove(); };
  }, [playing]);

  useEffect(() => { if (position === 1) setPlaying(false); }, [position]);

  function seek(value: number) {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(1, value)));
  }

  return <Page fixed={!simulation} footer={<Button label={t.back} secondary onPress={() => router.back()} testID="nervous-back" />}>
    <Header title={labels.title} subtitle={labels.subtitle} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={labels.process} secondary={!simulation}
        onPress={() => setSimulation(true)} testID="nervous-process" />
      <Button label={labels.anatomy} secondary={simulation}
        onPress={() => { setPlaying(false); setSimulation(false); }} testID="nervous-anatomy" />
    </View>
    {simulation ? <>
      <Card>
        <Type variant="heading" testID="nervous-phase" accessibilityLiveRegion={playing ? 'none' : 'polite'}>{phase}</Type>
        <ImpulseDiagram frame={frame} time={position} myelinated={myelinated} />
        <Type>{detail}</Type>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button label={labels.myelin} secondary={!myelinated} onPress={() => setMyelinated(true)} testID="nervous-myelin" />
          <Button label={labels.noMyelin} secondary={myelinated} onPress={() => setMyelinated(false)} testID="nervous-no-myelin" />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button label={playing ? labels.pause : labels.play} onPress={() => {
            if (position === 1) setPosition(0);
            setPlaying(!playing);
          }} testID="nervous-play" />
          <Button secondary label={labels.restart} onPress={() => seek(0)} testID="nervous-restart" />
          <Button secondary label={labels.next} disabled={frame.phase === impulsePhases.length - 1}
            onPress={() => seek(impulseStarts[frame.phase + 1])} testID="nervous-next" />
        </View>
        <Pressable accessibilityRole="adjustable" accessibilityLabel={labels.trajectory}
          accessibilityValue={{ min: 0, max: 100, now: Math.round(position * 100) }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={event => seek(position + (event.nativeEvent.actionName === 'increment' ? .05 : -.05))}
          onLayout={event => { trackWidth.current = event.nativeEvent.layout.width; }}
          onPress={event => { if (trackWidth.current) seek(event.nativeEvent.locationX / trackWidth.current); }}
          style={{ minHeight: 44, justifyContent: 'center' }} testID="nervous-track">
          <View pointerEvents="none" style={{ height: 6, borderRadius: 3, backgroundColor: colors.line }}>
            <View style={{ height: 6, borderRadius: 3, width: `${100 * position}%`, backgroundColor: colors.primary }} />
          </View>
        </Pressable>
      </Card>
      <Card>
        <Type variant="heading">{labels.stages}</Type>
        {impulsePhases.map((item, index) => <Row key={item.id} title={item[locale][0]} selected={frame.phase === index}
          onPress={() => seek(impulseStarts[index])} testID={`nervous-stage-${item.id}`} />)}
      </Card>
      <Type variant="small" tone="muted">{labels.note}</Type>
    </> : <>
      <HeartViewer fill onSelect={setSelected} nervous target={selected} />

    </>}
    <Type variant="small" tone="muted">BodyParts3D · © The Database Center for Life Science · Human Reference Atlas (HuBMAP) · CC BY 4.0</Type>
  </Page>;
}
