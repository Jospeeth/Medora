import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useCallback, useEffect, useState } from 'react';
import { AppState, View } from 'react-native';
import { Redirect, router, useFocusEffect } from 'expo-router';
import { lymphPhases } from '@/content/lymphatic-phases';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Row, Type } from '@/shared/ui';
import { lymphAt, lymphEnd, lymphStages } from './lymph-flow';

export function LymphaticScreen() {
  const { target: initialTarget, mode: initialMode } = useAtlasTarget('/lymphatic');
  const { preferences, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [simulation, setSimulation] = useState(initialMode === 'simulation' || (initialMode !== 'atlas' && !initialTarget));
  const [selected, setSelected] = useState<string | undefined>(initialTarget ?? 'inguinal');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { phase, point } = lymphAt(step);
  const [title, detail] = lymphPhases[phase][locale];

  useFocusEffect(useCallback(() => () => setPlaying(false), []));
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep(value => Math.min(lymphEnd, value + .034)), 40);
    const listener = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { clearInterval(timer); listener.remove(); };
  }, [playing]);
  useEffect(() => { if (step === lymphEnd) setPlaying(false); }, [step]);

  if (!__DEV__) return <Redirect href="/" />;

  return <Page fixed={!simulation} footer={<Button secondary label={t.back} onPress={() => router.back()} />}>
    <Header title={es ? 'Sistema linfático 3D' : '3D lymphatic system'}
      subtitle={es ? 'Drenaje linfático y órganos inmunitarios' : 'Lymph drainage and immune organs'} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={es ? 'Recorrido de la linfa' : 'Lymph pathway'} secondary={!simulation} onPress={() => setSimulation(true)} />
      <Button label={es ? 'Anatomía' : 'Anatomy'} secondary={simulation} testID="lymph-anatomy"
        onPress={() => { setPlaying(false); setSimulation(false); }} />
    </View>
    <HeartViewer fill={!simulation} onSelect={simulation ? undefined : setSelected} key={simulation ? 'flow' : 'atlas'} lymphatic target={simulation ? undefined : selected}
      lymphPoint={simulation ? point : undefined} />
    {simulation ? <>
      <Card>
        <Type variant="heading" testID="lymph-phase">{title}</Type>
        <Type>{detail}</Type>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button testID="lymph-play" label={playing ? (es ? 'Pausar' : 'Pause') : (es ? 'Reproducir' : 'Play')}
            onPress={() => { if (step === lymphEnd) setStep(0); setPlaying(!playing); }} />
          <Button testID="lymph-next" secondary disabled={phase === lymphPhases.length - 1} label={es ? 'Siguiente etapa' : 'Next stage'}
            onPress={() => { setPlaying(false); setStep(lymphStages[phase + 1]); }} />
        </View>
      </Card>
      <Type variant="small" tone="muted">{es
        ? 'El punto dorado sigue una vía esquemática desde la ingle izquierda hasta el ángulo venoso izquierdo. La línea representa los vasos linfáticos del trayecto y el tiempo está comprimido.'
        : 'The gold marker follows a schematic route from the left groin to the left venous angle. The line represents the lymphatic vessels along that route. Time is compressed.'}</Type>
      <Card>
        {lymphPhases.map((item, index) => <Row key={index} title={item[locale][0]} selected={phase === index}
          onPress={() => { setPlaying(false); setStep(lymphStages[index]); }} />)}
      </Card>
    </> : null}
    <Type variant="small" tone="muted">Z-Anatomy · CC BY-SA 4.0 · BodyParts3D, DBCLS · CC BY-SA 2.1 Japan · 3D Anatomy</Type>
  </Page>;
}
