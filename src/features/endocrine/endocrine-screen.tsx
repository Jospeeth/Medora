import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useCallback, useEffect, useState } from 'react';
import { AppState, View } from 'react-native';
import { Redirect, router, useFocusEffect } from 'expo-router';
import { axisStructures } from '@/content/endocrine-axis';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Type } from '@/shared/ui';
import { lastStep, thyroidFeedback, tickMs, type Perturbation } from './feedback';

const scenarios = ['low', 'baseline', 'high'] as const;
const labels = {
  es: ['Baja', 'Basal', 'Alta'],
  en: ['Low', 'Baseline', 'High']
};

export function EndocrineScreen() {
  const { target: initialTarget, mode: initialMode } = useAtlasTarget('/endocrine');
  const { preferences, t, colors } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [selected, setSelected] = useState<(typeof axisStructures)[number]['id']>(axisStructures.find(item => item.id === initialTarget)?.id ?? 'thyroid');
  const [scenario, setScenario] = useState<Perturbation>('baseline');
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [simulation, setSimulation] = useState(initialMode === 'simulation');
  const readings = thyroidFeedback(scenario, step);
  useFocusEffect(useCallback(() => () => setPlaying(false), []));
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep(value => Math.min(lastStep, value + 1)), tickMs);
    const listener = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { clearInterval(timer); listener.remove(); };
  }, [playing]);
  useEffect(() => { if (step === lastStep) setPlaying(false); }, [step]);

  if (!__DEV__) return <Redirect href="/" />;

  return <Page fixed={!simulation} footer={<Button secondary label={t.back} onPress={() => router.back()} />}>
    <Header title={es ? 'Eje tiroideo 3D' : '3D thyroid axis'}
      subtitle={es ? 'Hipotálamo, hipófisis y tiroides' : 'Hypothalamus, pituitary and thyroid'} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={es ? 'Anatomía' : 'Anatomy'} secondary={simulation}
        onPress={() => { setPlaying(false); setSimulation(false); }} testID="axis-anatomy" />
      <Button label={es ? 'Simular' : 'Simulate'} secondary={!simulation}
        onPress={() => setSimulation(true)} testID="axis-simulation" />
    </View>
    <HeartViewer fill={!simulation} onSelect={id => { const item = axisStructures.find(structure => structure.id === id); if (item) setSelected(item.id); }} endocrine target={selected} />
    <Type variant="small" tone="muted">{es ? 'Disposición aproximada de mallas de dos atlas.' : 'Approximate placement of meshes from two atlases.'}</Type>

    {simulation && <Card>
      <Type variant="heading">{es ? 'Retroalimentación hormonal' : 'Hormonal feedback'}</Type>
      <Type>{es ? 'Nivel inicial de hormona tiroidea' : 'Initial thyroid hormone level'}</Type>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {scenarios.map((value, index) => <Button key={value} label={labels[locale][index]} secondary={scenario !== value}
          testID={`axis-${value}`} onPress={() => { setPlaying(false); setStep(0); setScenario(value); }} />)}
      </View>
      {Object.values(readings).map((value, index) => {
        const label = axisStructures[index].hormone;
        const percent = Math.round(value * 100);
        return <View key={label} style={{ gap: 4 }}>
          <Type testID={`axis-reading-${index}`}>{label} · {percent}%</Type>
          <View style={{ height: 6, backgroundColor: colors.line, borderRadius: 3 }}>
            <View style={{ height: 6, backgroundColor: colors.primary, borderRadius: 3, width: `${Math.min(100, percent / 2)}%` }} />
          </View>
        </View>;
      })}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button testID="axis-play" label={playing ? (es ? 'Pausar' : 'Pause') : (es ? 'Reproducir' : 'Play')}
          onPress={() => { if (step === lastStep) setStep(0); setPlaying(!playing); }} />
        <Button secondary testID="axis-step" label={es ? 'Avanzar' : 'Step'} disabled={step === lastStep}
          onPress={() => { setPlaying(false); setStep(value => Math.min(lastStep, value + 10)); }} />
      </View>
      <Type variant="small" tone="muted">{es ? '100% representa el nivel basal. Curvas y tiempos ilustrativos. T₃ y T₄ se agrupan en una sola señal.'
        : '100% represents baseline. Values and timing are illustrative. T₃ and T₄ are grouped into one signal.'}</Type>
    </Card>}
    <Type variant="small" tone="muted">BodyParts3D · © The Database Center for Life Science · CC BY 4.0</Type>
    <Type variant="small" tone="muted">Marianna Jakab, Ron Kikinis · SPL Head and Neck Atlas · 3D Slicer License, Part B · Medora adaptation</Type>
  </Page>;
}
