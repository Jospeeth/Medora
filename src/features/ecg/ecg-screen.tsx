import { useState } from 'react';
import { Linking, View } from 'react-native';
import { router } from 'expo-router';
import { ecgMarks, ecgReference, stripMs } from '@/content/ecg';
import { ecgLesson } from '@/content/lessons';
import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Page, Row, Type, vertical } from '@/shared/ui';
import { EcgTrace } from './ecg-trace';

const copy = {
  es: { title: 'ECG interactivo', intro: 'Derivación II esquemática · 75 lpm', activity: 'Interpretar trazado',
    cursor: 'Cursor', pre: 'Retroceder 40 ms', next: 'Avanzar 40 ms', paper: 'Escala equivalente a 25 mm/s y 10 mm/mV.',
    note: 'Trazado sintético para aprender a leer ondas e intervalos. Una sola derivación ofrece una vista limitada de la actividad eléctrica.' },
  en: { title: 'Interactive ECG', intro: 'Schematic lead II · 75 bpm', activity: 'Interpret the trace',
    cursor: 'Cursor', pre: 'Go back 40 ms', next: 'Go forward 40 ms', paper: 'Scale equivalent to 25 mm/s and 10 mm/mV.',
    note: 'Synthetic trace for learning waves and intervals. A single lead offers a limited view of electrical activity.' }
};

export function EcgScreen() {
  const { t, preferences, checkpoints } = useStudy();
  const locale = preferences.locale;
  const s = copy[locale];
  const [selected, setSelected] = useState(0);
  const [cursor, setCursor] = useState<number>(ecgMarks[0].start);
  const mark = ecgMarks[selected];
  const seek = (value: number) => setCursor(Math.max(0, Math.min(stripMs, value)));

  return <Page footer={<Button secondary label={t.back} onPress={() => router.back()} testID="ecg-back" />}>
    <Header title={s.title} subtitle={s.intro} />
    <View style={vertical}>
      <EcgTrace mark={mark} cursor={cursor} seek={seek} />
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <Button secondary label="−" accessibilityLabel={s.pre} onPress={() => seek(cursor - 40)} testID="ecg-cursor-minus" />
        <Type variant="heading" testID="ecg-cursor">{s.cursor} · {cursor} ms</Type>
        <Button secondary label="+" accessibilityLabel={s.next} onPress={() => seek(cursor + 40)} testID="ecg-cursor-plus" />
      </View>
    </View>
    <Card>
      <Type variant="heading" accessibilityRole="header" testID="ecg-annotation">{mark.label[locale]} · {mark.end - mark.start} ms</Type>
      <Type>{mark.explanation[locale]}</Type>
    </Card>
    <Button label={checkpoints[ecgLesson.id] ? t.resume : s.activity} icon="scope"
      onPress={() => router.push({ pathname: '/session', params: { lesson: ecgLesson.id } })} testID="ecg-start" />
    <View style={vertical}>
      {ecgMarks.map((item, index) => <Row key={item.id} title={item.label[locale]} subtitle={`${item.start}–${item.end} ms`}
        selected={selected === index} onPress={() => { setSelected(index); seek(item.start); }} testID={`show-${item.id}`} />)}
    </View>
    <Type variant="small" tone="muted">{s.paper} {s.note}</Type>
    <Type variant="small" tone="muted">{t.contentStatus}</Type>
    <Row title={t.sources} subtitle="NCBI Bookshelf" onPress={() => void Linking.openURL(ecgReference).catch(() => undefined)} />
  </Page>;
}
