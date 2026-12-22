import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Pressable, View } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { urinaryPhases } from '@/content/urinary-phases';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Row, Type } from '@/shared/ui';
import { urineAt, urineDuration, urinePhaseStarts } from './urine-flow';
import { NephronDiagram } from './nephron-diagram';

const actions = {
  en: { title: '3D urinary system', subtitle: 'From filtration to voiding', process: 'Urine formation', anatomy: 'Anatomy',
    play: 'Play', pause: 'Pause', restart: 'Restart', structures: 'Urinary structures',
    trajectory: 'Urinary simulation position', stages: 'Stages of urine formation and transport',
    next: 'Next stage', legend: 'Blue marks filtrate. Gold marks urine.',
    note: 'Teaching simulation with approximate paths and compressed time. The magnified nephron diagram shows exchange between blood and tubular fluid.' },
  es: { title: 'Sistema urinario 3D', subtitle: 'De la filtración a la micción', process: 'Formación de orina', anatomy: 'Anatomía',
    play: 'Reproducir', pause: 'Pausar', restart: 'Reiniciar', structures: 'Estructuras urinarias',
    trajectory: 'Posición en la simulación urinaria', stages: 'Etapas de la formación y el recorrido de la orina',
    next: 'Siguiente etapa', legend: 'El azul indica filtrado. El dorado indica orina.',
    note: 'Simulación didáctica con trayectorias aproximadas y tiempo comprimido. El esquema ampliado de la nefrona muestra el intercambio entre la sangre y el líquido tubular.' }
};

export function UrinaryScreen() {
  const { target: initialTarget, mode: initialMode } = useAtlasTarget('/urinary');
  const { colors, preferences, t } = useStudy();
  const locale = preferences.locale;
  const labels = actions[locale];
  const [simulation, setSimulation] = useState(initialMode === 'simulation' || (initialMode !== 'atlas' && !initialTarget));
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(initialTarget);
  const trackWidth = useRef(0);
  const frame = urineAt(position);
  const [phase, detail] = urinaryPhases[frame.phase][locale];

  useFocusEffect(useCallback(() => () => setPlaying(false), []));
  useEffect(() => {
    if (!playing) return;
    let last: number | undefined;
    let animation: number;
    function advance(now: number) {
      const elapsed = last === undefined ? 0 : Math.min(now - last, 100);
      last = now;
      if (elapsed > 0) {
        const step = elapsed / (urineDuration * 1000);
        setPosition(value => Math.min(1, value + step));
      }
      animation = requestAnimationFrame(advance);
    }
    animation = requestAnimationFrame(advance);
    const app = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { cancelAnimationFrame(animation); app.remove(); };
  }, [playing]);

  useEffect(() => { if (position === 1) setPlaying(false); }, [position]);

  function seek(value: number) {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(1, value)));
  }

  return <Page fixed={!simulation} footer={<Button label={t.back} secondary onPress={() => router.back()} testID="urinary-back" />}>
    <Header title={labels.title} subtitle={labels.subtitle} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={labels.process} secondary={!simulation}
        onPress={() => setSimulation(true)} testID="urinary-process" />
      <Button label={labels.anatomy} secondary={simulation}
        onPress={() => { setPlaying(false); setSimulation(false); }} testID="urinary-anatomy" />
    </View>
    <HeartViewer fill={!simulation} onSelect={simulation ? undefined : setSelected} key={simulation ? 'process' : 'anatomy'} urinary target={simulation ? undefined : selected}
      urine={simulation ? frame : undefined} />
    {simulation ? <>
      <Card>
        <Type variant="heading" testID="urinary-phase" accessibilityLiveRegion={playing ? 'none' : 'polite'}>{phase}</Type>
        <Type>{detail}</Type>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button label={playing ? labels.pause : labels.play} onPress={() => {
            if (position === 1) setPosition(0);
            setPlaying(!playing);
          }} testID="urinary-play" />
          <Button secondary label={labels.restart} onPress={() => seek(0)} testID="urinary-restart" />
          <Button secondary label={labels.next} disabled={frame.phase === urinaryPhases.length - 1}
            onPress={() => seek(urinePhaseStarts[frame.phase + 1])} testID="urinary-next" />
        </View>
        <Pressable accessibilityRole="adjustable" accessibilityLabel={labels.trajectory}
          accessibilityValue={{ min: 0, max: 100, now: Math.round(position * 100) }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={event => seek(position + (event.nativeEvent.actionName === 'increment' ? .05 : -.05))}
          onLayout={event => { trackWidth.current = event.nativeEvent.layout.width; }}
          onPress={event => { if (trackWidth.current) seek(event.nativeEvent.locationX / trackWidth.current); }}
          style={{ minHeight: 44, justifyContent: 'center' }} testID="urinary-track">
          <View pointerEvents="none" style={{ height: 6, borderRadius: 3, backgroundColor: colors.line }}>
            <View style={{ height: 6, borderRadius: 3, width: `${100 * position}%`, backgroundColor: colors.primary }} />
          </View>
        </Pressable>
        <Type variant="small" tone="muted">{labels.legend}</Type>
        {frame.phase < 2 && <NephronDiagram tubular={frame.phase === 1} progress={frame.progress} />}
      </Card>
      <Card>
        <Type variant="heading">{labels.stages}</Type>
        {urinaryPhases.map((item, index) => <Row key={item.id} title={item[locale][0]} selected={frame.phase === index}
          onPress={() => seek(urinePhaseStarts[index])} testID={`urinary-stage-${item.id}`} />)}
      </Card>
      <Type variant="small" tone="muted">{labels.note}</Type>
    </> : null}
    <Type variant="small" tone="muted">BodyParts3D · © The Database Center for Life Science · CC BY 4.0</Type>
  </Page>;
}
