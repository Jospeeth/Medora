import { useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, Linking, ScrollView, View } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { selectionAsync, notificationAsync, NotificationFeedbackType } from 'expo-haptics';
import { structures as bones } from '@/content/skeleton';
import { findLesson, optionsForQuestion, type Lesson } from '@/content/lessons';
import { aminoAcids } from '@/content/amino-acids';
import { ecgMarks } from '@/content/ecg';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { MoleculePlate } from '@/features/molecular/molecule-plate';
import { HeartViewer } from './heart/heart-viewer';
import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Icon, Meter, Page, Row, Type, vertical } from '@/shared/ui';
import { space } from '@/shared/theme';
import { SkeletonPlate } from './skeleton-plate';

export function SourcesScreen() {
  const lesson = findLesson(useLocalSearchParams<{ lesson?: string }>().lesson);
  const { t, preferences } = useStudy();
  return <Page sheet>
    <Header title={t.sources} subtitle={t.contentStatus} />
    <Row title={t.reference} onPress={() => void Linking.openURL(lesson.reference).catch(() => undefined)} />
    {lesson.structures.map(structure => <Row key={structure.id} title={structure.copy[preferences.locale].name}
      subtitle={t.reference} onPress={() => void Linking.openURL(structure.reference).catch(() => undefined)} />)}
    <Row title={lesson.viewer === 'skeleton' ? t.front : lesson.title[preferences.locale]} subtitle={lesson.attribution} onPress={() => void Linking.openURL(lesson.illustration).catch(() => undefined)} />
  </Page>;
}

export function StructureScreen() {
  const { id, lesson: lessonId } = useLocalSearchParams<{ id: string; lesson?: string }>();
  const lesson = findLesson(lessonId);
  const { t, preferences } = useStudy();
  const [advanced, setAdvanced] = useState(false);
  const structure = lesson.structures.find(item => item.id === id);
  if (!structure) return <Page sheet><Header title={t.structures} /><Button label={t.back} onPress={() => router.back()} /></Page>;
  const copy = structure.copy[preferences.locale];
  return <Page sheet>
    <Header overline={structure.latin} title={copy.name} />
    <View style={vertical}>
      <Row title={t.simple} selected={!advanced} onPress={() => setAdvanced(false)} testID="detail-simple" />
      <Row title={t.advanced} selected={advanced} onPress={() => setAdvanced(true)} testID="detail-advanced" />
    </View>
    <Card><Type>{advanced ? copy.advanced : copy.simple}</Type></Card>
    <Button label={t.practiceStart} onPress={() => router.replace({ pathname: '/session', params: { mode: 'practice', lesson: lesson.id } })} />
  </Page>;
}

export function SessionScreen() {
  const { mode, lesson: lessonId } = useLocalSearchParams<{ mode?: string; lesson?: string }>();
  const { ready } = useStudy();
  const lesson = findLesson(lessonId);
  if (!ready) return null;
  if (lesson.viewer === 'clinical') return <Redirect href={{ pathname: '/clinical', params: { lesson: lesson.id } }} />;
  return <StudySession key={`${lesson.id}/${mode ?? 'lesson'}`} lesson={lesson} isPractice={mode === 'practice'} />;
}

function StudySession({ lesson, isPractice }: { lesson: Lesson; isPractice: boolean }) {
  const { questions } = lesson;
  const { t, colors, preferences, checkpoints, saveCheckpoint, complete } = useStudy();
  const initial = isPractice ? null : checkpoints[lesson.id];
  const [featured, setFeatured] = useState<string>();
  const [id] = useState(() => initial?.id ?? `session-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const [step, setStep] = useState(initial?.step ?? (isPractice ? 1 : 0));
  const [answers, setAnswers] = useState<string[]>(initial?.answers ?? []);
  const [selection, setSelection] = useState<string | null>(null);
  const [showClue, setShowClue] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const saving = useRef(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const locale = preferences.locale;
  const done = step > questions.length;
  const question = step > 0 ? questions[step - 1] : undefined;
  const answer = answers[step - 1];
  const ecgMark = lesson.viewer === 'ecg' ? ecgMarks.find(mark => mark.id === question?.id) : undefined;
  const molecule = lesson.viewer === 'molecule' ? aminoAcids.find(acid => acid.id === question?.id) : undefined;
  const correct = question?.id === answer;
  const score = answers.filter((value, index) => value === questions[index]?.id).length;

  async function update(move: () => Promise<void>) {
    if (saving.current) return;
    saving.current = true;
    setBusy(true);
    setFailed(false);
    try { await move(); }
    catch { setFailed(true); }
    finally { setBusy(false); saving.current = false; }
  }

  function submit() {
    if (!selection || !question) return;
    const submitted = [...answers, selection];
    const feedback = selection === question.id ? t.correct : t.incorrect;
    void update(async () => {
      if (!isPractice) await saveCheckpoint(lesson, { id, step, answers: submitted });
      setAnswers(submitted);
      void selectionAsync().catch(() => undefined);
      AccessibilityInfo.announceForAccessibility(feedback);
      requestAnimationFrame(() => scroll.current?.scrollToEnd({ animated: false }));
    });
  }

  function advance() {
    const next = step + 1;
    void update(async () => {
      if (next > questions.length) {
        await complete(lesson, id, isPractice ? 'practice' : 'lesson', score, answers);
        void notificationAsync(NotificationFeedbackType.Success).catch(() => undefined);
      } else if (!isPractice) {
        await saveCheckpoint(lesson, { id, step: next, answers });
      }
      setSelection(null);
      setShowClue(false);
      setStep(next);
    });
  }

  return <Page key={step} compact={Boolean(question)} scrollRef={scroll} footer={<>
    {failed && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
    {done ? <Button label={t.returnToday} onPress={() => router.dismissTo('/today')} testID="session-today" />
      : question && !answer ? <Button label={t.check} onPress={submit} disabled={!selection || busy} testID="session-check" />
      : <Button label={step === questions.length ? t.finish : t.next} onPress={advance} disabled={busy} testID="session-next" />}
    {!done && <Button label={t.back} secondary onPress={() => router.back()} disabled={busy} />}
  </>}>
    {done ? <>
      <Icon name="checkmark.seal.fill" color={colors.teal} size={54} />
      <Header title={t.complete} subtitle={lesson.title[locale]} />
      <Card><Type variant="title">{score} / {questions.length}</Type><Type tone="muted">{t.score}</Type></Card>
    </> : <>
      <Meter value={step / questions.length} label={`${step} / ${questions.length}`} />
      {!question ? <>
        <Header overline={t.study.toUpperCase()} title={lesson.title[locale]} subtitle={lesson.objective[locale]} />
        {lesson.viewer === 'heart' ? <>
          <HeartViewer target={featured} />
          <View style={vertical}>
            {lesson.structures.map(structure => <Row key={structure.id} title={structure.copy[locale].name}
              selected={featured === structure.id} testID={`feature-${structure.id}`} onPress={() => setFeatured(structure.id)} />)}
          </View>
          {featured && <Card>
            <Type>{lesson.structures.find(structure => structure.id === featured)?.copy[locale].simple}</Type>
            <Button label={t.advanced} secondary onPress={() => router.push({ pathname: '/structure', params: { id: featured, lesson: lesson.id } })} />
          </Card>}
        </> : lesson.viewer === 'molecule' ? <Button secondary label="Molecular Lab" onPress={() => router.push('/molecular')} />
          : lesson.viewer === 'ecg' ? <Button secondary label={locale === 'es' ? 'ECG interactivo' : 'Interactive ECG'} onPress={() => router.push('/ecg')} />
          : <SkeletonPlate compact onSelect={structure => router.push({ pathname: '/structure', params: { id: structure.id, lesson: lesson.id } })} />}
        <Card><Type>{lesson.intro[locale]}</Type></Card>
        <Button label={t.sources} secondary onPress={() => router.push({ pathname: '/sources', params: { lesson: lesson.id } })} />
      </> : <>
        <Header compact overline={`${t.identify.toUpperCase()}   ${step} / ${questions.length}`} title={molecule ? t.aminoAcidPrompt : ecgMark ? (locale === 'es' ? 'Identifica la región resaltada' : 'Identify the highlighted region') : t.label} />
        {lesson.viewer === 'heart' && <HeartViewer compact target={question.id} />}
        {lesson.viewer === 'skeleton' && <SkeletonPlate compact target={bones.find(bone => bone.id === question.id)} />}
        {molecule && <MoleculePlate molecule={molecule} quiz />}
        {ecgMark && <EcgTrace mark={ecgMark} />}
        <Button label={t.accessibleClue} secondary onPress={() => setShowClue(value => !value)} testID="question-clue" />
        {showClue && <Type tone="muted">{question.copy[locale].clue}</Type>}
        <View style={vertical}>
          {optionsForQuestion(lesson, question.id).map(structure => <Row key={structure.id} title={structure.copy[locale].name}
            selected={(answer ?? selection) === structure.id} onPress={() => { if (!answer) setSelection(structure.id); }}
            disabled={Boolean(answer)} testID={`answer-${structure.id}`} />)}
        </View>
        {answer && <Card style={{ backgroundColor: correct ? colors.successSurface : colors.errorSurface }}>
          <Type variant="heading" tone={correct ? 'success' : 'error'}>{correct ? t.correct : t.incorrect} · {question.copy[locale].name}</Type>
          <Type>{question.copy[locale].simple}</Type>
        </Card>}
      </>}
    </>}
  </Page>;
}
