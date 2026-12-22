import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useCallback, useEffect, useState } from 'react';
import { AppState, View } from 'react-native';
import { Redirect, router, useFocusEffect } from 'expo-router';
import anatomy from '@/content/reproductive-model.json';
import { cyclePhases } from '@/content/reproductive-cycle';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Type } from '@/shared/ui';
import { cycleAt, cycleStages, lastCycleDay } from './cycle';
import { CycleChart } from './cycle-chart';

type Mode = keyof typeof anatomy | 'cycle';

export function ReproductiveScreen() {
  const { target: initialTarget, mode: initialMode, male } = useAtlasTarget('/reproductive');
  const { preferences, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [mode, setMode] = useState<Mode>(initialMode === 'simulation' ? 'cycle' : male ? 'male' : 'female');
  const [selected, setSelected] = useState<string | undefined>(initialTarget);
  const [day, setDay] = useState(1);
  const [playing, setPlaying] = useState(false);
  const frame = cycleAt(day);
  const [ovarian, uterine, detail] = cyclePhases[frame.phase][locale];
  useFocusEffect(useCallback(() => () => setPlaying(false), []));
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setDay(value => Math.min(lastCycleDay, value + .1)), 65);
    const listener = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { clearInterval(timer); listener.remove(); };
  }, [playing]);
  useEffect(() => { if (day === lastCycleDay) setPlaying(false); }, [day]);

  if (!__DEV__) return <Redirect href="/" />;
  function show(value: Mode) {
    setPlaying(false);
    setSelected(undefined);
    setMode(value);
  }
  function seek(value: number) {
    setPlaying(false);
    setDay(cycleAt(value).day);
  }

  return <Page fixed={mode !== 'cycle'} footer={<Button secondary label={t.back} onPress={() => router.back()} />}>
    <Header title={es ? 'Sistema reproductor 3D' : '3D reproductive system'} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button testID="reproductive-female" label={es ? 'Femenino' : 'Female'} secondary={mode !== 'female'} onPress={() => show('female')} />
      <Button testID="reproductive-male" label={es ? 'Masculino' : 'Male'} secondary={mode !== 'male'} onPress={() => show('male')} />
      <Button testID="reproductive-cycle" label={es ? 'Ciclo menstrual' : 'Menstrual cycle'} secondary={mode !== 'cycle'} onPress={() => show('cycle')} />
    </View>
    {mode === 'cycle' ? <Card>
      <Type variant="heading" testID="cycle-day">{es ? 'Día' : 'Day'} {Math.floor(frame.day)} / {lastCycleDay}</Type>
      <Type testID="cycle-ovarian">{es ? 'Ciclo ovárico' : 'Ovarian cycle'} · {ovarian}</Type>
      <Type testID="cycle-uterine">{es ? 'Ciclo uterino' : 'Uterine cycle'} · {uterine}</Type>
      <CycleChart frame={frame} />
      <Type>{detail}</Type>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button testID="cycle-play" label={playing ? (es ? 'Pausar' : 'Pause') : (es ? 'Reproducir' : 'Play')}
          onPress={() => { if (day === lastCycleDay) setDay(1); setPlaying(!playing); }} />
        <Button secondary label={es ? 'Día anterior' : 'Previous day'} disabled={day === 1} onPress={() => seek(Math.floor(day) - 1)} />
        <Button secondary label={es ? 'Día siguiente' : 'Next day'} disabled={day === lastCycleDay} onPress={() => seek(Math.floor(day) + 1)} />
        <Button secondary testID="cycle-next-stage" label={es ? 'Siguiente fase' : 'Next phase'}
          onPress={() => seek(cycleStages[(frame.phase + 1) % cycleStages.length])} />
      </View>
      <Type variant="small" tone="muted">{es ? 'Ejemplo didáctico de 28 días. La duración real varía. Las curvas no predicen la fertilidad.'
        : 'A 28-day teaching example. Actual timing varies. The curves do not predict fertility.'}</Type>
    </Card> : <>
      <HeartViewer fill onSelect={setSelected} key={mode} reproductive={mode} target={selected} />

      <Type variant="small" tone="muted">{mode === 'female'
        ? 'Human Reference Atlas · Visible Human Female, NLM · CC BY 4.0'
        : 'Z-Anatomy · CC BY-SA 4.0 · BodyParts3D, DBCLS · CC BY-SA 2.1 Japan · 3D Anatomy'}</Type>
    </>}
  </Page>;
}
