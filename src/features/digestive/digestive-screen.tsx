import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useEffect, useRef, useState } from 'react';
import { AppState, Pressable, View } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { useCallback } from 'react';
import anatomy from '@/content/digestive-model.json';
import { digestivePhases } from '@/content/digestive-transit';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Row, Type } from '@/shared/ui';
import { transitAt, transitDuration, transitPhaseStarts } from './transit';

const actions = {
  en: { title: '3D digestive system', subtitle: 'From the esophagus to the rectum', transit: 'Transit', anatomy: 'Anatomy',
    play: 'Play', pause: 'Pause', restart: 'Restart', structures: 'Digestive structures',
    trajectory: 'Digestive transit position', stages: 'Transit stages',
    legend: 'The gold marker follows the digestive contents. The narrowing behind it shows a propulsive contraction.',
    note: 'Teaching simulation with approximate paths and compressed time. The animation shows propulsion and summarizes other movements in the stage notes.' },
  es: { title: 'Sistema digestivo 3D', subtitle: 'Del esófago al recto', transit: 'Tránsito', anatomy: 'Anatomía',
    play: 'Reproducir', pause: 'Pausar', restart: 'Reiniciar', structures: 'Estructuras digestivas',
    trajectory: 'Posición del tránsito digestivo', stages: 'Etapas del tránsito',
    legend: 'El punto dorado sigue el contenido digestivo. El estrechamiento detrás del punto muestra una contracción propulsiva.',
    note: 'Simulación didáctica con trayectorias aproximadas y tiempo comprimido. La animación muestra la propulsión y las notas de cada etapa resumen otros movimientos.' }
};

export function DigestiveScreen() {
  const { target: initialTarget, mode: initialMode } = useAtlasTarget('/digestive');
  const { colors, preferences, t } = useStudy();
  const locale = preferences.locale;
  const labels = actions[locale];
  const [simulation, setSimulation] = useState(initialMode === 'simulation' || (initialMode !== 'atlas' && !initialTarget));
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(initialTarget);
  const trackWidth = useRef(0);
  const frame = transitAt(position);
  const [phase, detail] = digestivePhases[frame.phase][locale];
  const structure = anatomy.find(item => item.id === frame.id);

  useFocusEffect(useCallback(() => () => setPlaying(false), []));
  useEffect(() => {
    if (!playing) return;
    let last: number | undefined;
    let animation: number;
    function advance(now: number) {
      const elapsed = last === undefined ? 0 : Math.min(now - last, 100);
      last = now;
      if (elapsed > 0) {
        const step = elapsed / (transitDuration * 1000);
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

  return <Page fixed={!simulation} footer={<Button label={t.back} secondary onPress={() => router.back()} testID="digestive-back" />}>
    <Header title={labels.title} subtitle={labels.subtitle} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={labels.transit} secondary={!simulation}
        onPress={() => setSimulation(true)} testID="digestive-transit" />
      <Button label={labels.anatomy} secondary={simulation}
        onPress={() => { setPlaying(false); setSimulation(false); }} testID="digestive-anatomy" />
    </View>
    <HeartViewer fill={!simulation} onSelect={simulation ? undefined : setSelected} key={simulation ? 'transit' : 'anatomy'} digestive target={simulation ? undefined : selected}
      transit={simulation ? frame : undefined} />
    {simulation ? <>
      <Card>
        <Type variant="heading" testID="digestive-phase" accessibilityLiveRegion={playing ? 'none' : 'polite'}>{phase}</Type>
        <Type variant="small" tone="muted" testID="digestive-current">{structure?.[locale]}</Type>
        <Type>{detail}</Type>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button label={playing ? labels.pause : labels.play} onPress={() => {
            if (position === 1) setPosition(0);
            setPlaying(!playing);
          }} testID="digestive-play" />
          <Button secondary label={labels.restart} onPress={() => seek(0)} testID="digestive-restart" />
        </View>
        <Pressable accessibilityRole="adjustable" accessibilityLabel={labels.trajectory}
          accessibilityValue={{ min: 0, max: 100, now: Math.round(position * 100) }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={event => seek(position + (event.nativeEvent.actionName === 'increment' ? .05 : -.05))}
          onLayout={event => { trackWidth.current = event.nativeEvent.layout.width; }}
          onPress={event => { if (trackWidth.current) seek(event.nativeEvent.locationX / trackWidth.current); }}
          style={{ minHeight: 44, justifyContent: 'center' }} testID="digestive-track">
          <View pointerEvents="none" style={{ height: 6, borderRadius: 3, backgroundColor: colors.line }}>
            <View style={{ height: 6, borderRadius: 3, width: `${100 * position}%`, backgroundColor: colors.primary }} />
          </View>
        </Pressable>
        <Type variant="small" tone="muted">{labels.legend}</Type>
      </Card>
      <Card>
        <Type variant="heading">{labels.stages}</Type>
        {digestivePhases.map((item, index) => <Row key={item.id} title={item[locale][0]} selected={frame.phase === index}
          onPress={() => seek(transitPhaseStarts[index])} testID={`digestive-stage-${item.id}`} />)}
      </Card>
      <Type variant="small" tone="muted">{labels.note}</Type>
    </> : null}
    <Type variant="small" tone="muted">BodyParts3D · © The Database Center for Life Science · CC BY 4.0</Type>
  </Page>;
}
