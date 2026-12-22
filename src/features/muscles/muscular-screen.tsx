import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useCallback, useEffect, useState } from 'react';
import { AppState, View } from 'react-native';
import { Redirect, router, useFocusEffect } from 'expo-router';
import { elbowStudy } from '@/content/muscle-study';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Type } from '@/shared/ui';
import { elbowFrame, maxElbowAngle, type ElbowFrame } from './elbow-motion';

export function MuscularScreen() {
  const { target: initialTarget, mode: initialMode } = useAtlasTarget('/muscular');
  const { preferences, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [simulation, setSimulation] = useState(initialMode === 'simulation');
  const [selected, setSelected] = useState<string | undefined>(initialTarget);
  const [angle, setAngle] = useState(0);
  const [direction, setDirection] = useState<ElbowFrame['direction']>('flexion');
  const [playing, setPlaying] = useState(false);
  const frame = elbowFrame(angle, direction);

  useFocusEffect(useCallback(() => () => setPlaying(false), []));
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setAngle(value => elbowFrame(value + (direction === 'flexion' ? 3 : -3), direction).angle), 45);
    const listener = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { clearInterval(timer); listener.remove(); };
  }, [playing, direction]);
  useEffect(() => {
    if ((angle === 0 && direction === 'extension') || (angle === maxElbowAngle && direction === 'flexion')) setPlaying(false);
  }, [angle, direction]);

  if (!__DEV__) return <Redirect href="/" />;

  function move(next: ElbowFrame['direction']) {
    setDirection(next);
    setPlaying(true);
  }

  function step(delta: number) {
    const next = delta > 0 ? 'flexion' : 'extension';
    setPlaying(false);
    setDirection(next);
    setAngle(value => elbowFrame(value + delta, next).angle);
  }

  return <Page fixed={!simulation} footer={<Button secondary label={t.back} onPress={() => router.back()} />}>
    <Header title={es ? 'Sistema muscular 3D' : '3D muscular system'}
      subtitle={es ? 'Grupos musculares y movimiento del codo' : 'Muscle groups and elbow movement'} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label="Atlas" secondary={simulation} onPress={() => { setPlaying(false); setSimulation(false); }} />
      <Button label={es ? 'Movimiento del codo' : 'Elbow movement'} secondary={!simulation} testID="muscular-elbow"
        onPress={() => setSimulation(true)} />
    </View>
    <HeartViewer fill={!simulation} onSelect={simulation ? undefined : setSelected} key={simulation ? 'elbow' : 'atlas'} muscular={simulation ? 'elbow' : 'atlas'}
      target={simulation ? undefined : selected} elbow={simulation ? frame : undefined} />
    {simulation ? <Card>
      <Type variant="heading" testID="elbow-angle">{es ? 'Flexión del codo' : 'Elbow flexion'} · {frame.angle}°</Type>
      <Type>{elbowStudy[locale][direction]}</Type>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button testID="elbow-flex" label={es ? 'Flexionar' : 'Flex'} disabled={angle === maxElbowAngle} onPress={() => move('flexion')} />
        <Button testID="elbow-extend" label={es ? 'Extender' : 'Extend'} disabled={angle === 0} onPress={() => move('extension')} />
        <Button secondary testID="elbow-pause" label={es ? 'Pausar' : 'Pause'} disabled={!playing} onPress={() => setPlaying(false)} />
        <Button secondary label={es ? 'Reducir 15°' : 'Decrease 15°'} disabled={angle === 0} onPress={() => step(-15)} />
        <Button secondary label={es ? 'Aumentar 15°' : 'Increase 15°'} disabled={angle === maxElbowAngle} onPress={() => step(15)} />
      </View>
      <Type variant="small" tone="muted">{elbowStudy[locale].note}</Type>
    </Card> : null}
    <Type variant="small" tone="muted">Z-Anatomy · CC BY-SA 4.0 · BodyParts3D, DBCLS · CC BY-SA 2.1 Japan · 3D Anatomy</Type>
  </Page>;
}
