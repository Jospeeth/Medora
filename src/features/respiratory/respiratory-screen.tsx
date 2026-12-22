import { useAtlasTarget } from '@/features/anatomy/use-atlas-target';
import { useEffect, useRef, useState } from 'react';
import { AppState, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Header, Page, Type } from '@/shared/ui';
import { breathAt, inspirationEnd, maximumRate, minimumRate } from './breath';

const descriptions = {
  'end-expiration': { es: ['Fin de la espiración', 'El diafragma está relajado y los pulmones conservan aire.'],
    en: ['End of expiration', 'The diaphragm is relaxed and the lungs retain air.'] },
  inspiration: { es: ['Inspiración', 'El diafragma se contrae y desciende. Los pulmones se expanden y entra aire.'],
    en: ['Inspiration', 'The diaphragm contracts and descends. The lungs expand and air enters.'] },
  'end-inspiration': { es: ['Fin de la inspiración', 'El diafragma está en su posición más baja y la expansión es máxima para este ciclo.'],
    en: ['End of inspiration', 'The diaphragm is at its lowest position and the lungs reach peak expansion for this cycle.'] },
  expiration: { es: ['Espiración', 'El diafragma se relaja y asciende. El retroceso elástico reduce el volumen pulmonar y sale aire.'],
    en: ['Expiration', 'The diaphragm relaxes and rises. Elastic recoil reduces lung volume and air leaves.'] }
};

export function RespiratoryScreen() {
  const { target: initialTarget } = useAtlasTarget('/lungs');
  const { colors, preferences, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [simulation, setSimulation] = useState(!initialTarget);
  const [position, setPosition] = useState(0);
  const [rate, setRate] = useState(12);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(initialTarget);
  const trackWidth = useRef(0);
  const frame = breathAt(position);
  const [phase, detail] = descriptions[frame.phase][locale];
  const volume = new Intl.NumberFormat(locale, { style: 'percent' }).format(frame.relativeVolume);

  useEffect(() => {
    if (!playing) return;
    let last: number | undefined;
    let animation: number;
    function step(now: number) {
      const elapsed = last === undefined ? 0 : Math.min(now - last, 100);
      last = now;
      if (elapsed > 0) setPosition(value => (value + elapsed * rate / 60_000) % 1);
      animation = requestAnimationFrame(step);
    }
    animation = requestAnimationFrame(step);
    const app = AppState.addEventListener('change', state => { if (state !== 'active') setPlaying(false); });
    return () => { cancelAnimationFrame(animation); app.remove(); };
  }, [playing, rate]);

  function seek(value: number) {
    setPlaying(false);
    setPosition(Math.max(0, Math.min(1, value)));
  }

  function switchMode(next: boolean) {
    setSimulation(next);
    setPlaying(false);
    setSelected(undefined);
  }

  return <Page fixed={!simulation} footer={<Button label={t.back} secondary onPress={() => router.back()} testID="lungs-back" />}>
    <Header title={es ? 'Pulmones 3D' : '3D lungs'}
      subtitle={es ? 'Cinco lóbulos, vía aérea y diafragma' : 'Five lobes, airway and diaphragm'} />
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button label={es ? 'Respiración' : 'Breathing'} secondary={!simulation} onPress={() => switchMode(true)} testID="lungs-simulation" />
      <Button label={es ? 'Anatomía' : 'Anatomy'} secondary={simulation} onPress={() => switchMode(false)} testID="lungs-anatomy" />
    </View>
    <HeartViewer fill={!simulation} onSelect={simulation ? undefined : setSelected} key={simulation ? 'breathing' : 'anatomy'} target={selected} breath={simulation ? frame.expansion : 0} />
    {simulation ? <>
      <Card>
        <Type variant="heading" testID="lungs-phase" accessibilityLiveRegion={playing ? 'none' : 'polite'}>{phase}</Type>
        <Type>{detail}</Type>
        <Type testID="lungs-volume">{es ? 'Volumen relativo' : 'Relative volume'} · {volume}</Type>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button label={playing ? (es ? 'Pausar' : 'Pause') : (es ? 'Reproducir' : 'Play')}
            onPress={() => setPlaying(value => !value)} testID="lungs-play" />
          <Button secondary label={es ? 'Inspirar' : 'Inhale'} onPress={() => seek(inspirationEnd)} testID="lungs-inhale" />
          <Button secondary label={es ? 'Espirar' : 'Exhale'} onPress={() => seek(1)} testID="lungs-exhale" />
        </View>
        <Pressable accessibilityRole="adjustable" accessibilityLabel={es ? 'Posición del ciclo respiratorio' : 'Breathing cycle position'}
          accessibilityValue={{ min: 0, max: 100, now: Math.round(position * 100) }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={event => seek(position + (event.nativeEvent.actionName === 'increment' ? .05 : -.05))}
          onLayout={event => { trackWidth.current = event.nativeEvent.layout.width; }}
          onPress={event => { if (trackWidth.current) seek(event.nativeEvent.locationX / trackWidth.current); }}
          style={{ minHeight: 44, justifyContent: 'center' }} testID="lungs-track">
          <View pointerEvents="none" style={{ height: 6, borderRadius: 3, backgroundColor: colors.line }}>
            <View style={{ height: 6, borderRadius: 3, width: `${100 * position}%`, backgroundColor: colors.primary }} />
          </View>
        </Pressable>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <Type testID="lungs-rate">{rate} {es ? 'respiraciones/min' : 'breaths/min'}</Type>
          <Button secondary label="−" accessibilityLabel={es ? 'Reducir frecuencia respiratoria' : 'Decrease breathing rate'}
            onPress={() => setRate(value => Math.max(minimumRate, value - 2))} disabled={rate === minimumRate} testID="lungs-rate-down" />
          <Button secondary label="+" accessibilityLabel={es ? 'Aumentar frecuencia respiratoria' : 'Increase breathing rate'}
            onPress={() => setRate(value => Math.min(maximumRate, value + 2))} disabled={rate === maximumRate} testID="lungs-rate-up" />
        </View>
      </Card>
      <Type variant="small" tone="muted">{es
        ? 'Modelo didáctico de ventilación tranquila. La expansión y el descenso del diafragma son aproximados. El volumen es relativo al final de la espiración.'
        : 'Teaching model of quiet ventilation. Expansion and diaphragm descent are approximate. Volume is relative to end expiration.'}</Type>
    </> : null}
    <Type variant="small" tone="muted">Z-Anatomy · CC BY-SA 4.0 · BodyParts3D, DBCLS · CC BY-SA 2.1 Japan</Type>
  </Page>;
}
