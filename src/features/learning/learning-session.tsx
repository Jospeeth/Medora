import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Linking, View } from 'react-native';
import { router } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import type { Grade } from 'ts-fsrs';
import { useStudy } from '@/core/study-store';
import { loadReviewState, rateMemoryCard } from '@/features/memory/repository';
import { grades } from '@/features/memory/scheduler';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { SkeletonPlate } from '@/features/study/skeleton-plate';
import { Button, Card, Header, Page, Row, Type, vertical } from '@/shared/ui';
import { evaluate, reviewId, type Activity, type Attempt, type LearningLesson, type Response } from './engine';
import { PairActivity } from './pair-activity';

export function LearningSession({ lesson }: { lesson: LearningLesson }) {
  const { checkpoints, saveCheckpoint, preferences, t } = useStudy();
  const stored = checkpoints[lesson.id];
  const [index, setIndex] = useState(stored?.step ?? lesson.activities.findIndex(activity => activity.id === lesson.start));
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const locale = preferences.locale;
  const es = locale === 'es';
  const activity = lesson.activities[index];

  async function move(next?: string) {
    if (saving.current) return;
    saving.current = true;
    setBusy(true);
    setFailed(false);
    const step = next ? lesson.activities.findIndex(entry => entry.id === next) : lesson.activities.length;
    try {
      await saveCheckpoint(lesson, { id: lesson.id, step, answers: [] });
      setIndex(step);
    } catch {
      setFailed(true);
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }

  return <Page key={index} compact>
    <Header compact title={lesson.title[locale]} subtitle={lesson.simulated
      ? (es ? 'Caso simulado · piloto de desarrollo' : 'Simulated case · development pilot')
      : (es ? 'Piloto de desarrollo' : 'Development pilot')} />
    {activity ? <ActivityView activity={activity} lesson={lesson} busy={busy} advance={move} /> : <>
      <Card><Type variant="heading">{t.complete}</Type></Card>
      <Button label={es ? 'Repetir lección' : 'Restart lesson'} disabled={busy} onPress={() => void move(lesson.start)} />
    </>}
    {failed && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
    {lesson.attribution && <Type tone="muted">{lesson.attribution}</Type>}
    {lesson.sourceUrls.map(url => <Row key={url} title={url.split('/')[2]}
      subtitle={t.sources} onPress={() => void Linking.openURL(url).catch(() => undefined)} />)}
    <Button label={t.back} secondary onPress={() => router.back()} />
  </Page>;
}

function ActivityView({ activity, lesson, busy, advance }: {
  activity: Activity; lesson: LearningLesson; busy: boolean; advance: (next?: string) => Promise<void>;
}) {
  const { preferences, t } = useStudy();
  const locale = preferences.locale;
  const [response, setResponse] = useState<Response>('');
  const [result, setResult] = useState<Attempt>();
  if (activity.kind === 'flashcard') return <Flashcard activity={activity} lesson={lesson} busy={busy} advance={advance} />;
  const incorrect = locale === 'es' ? 'Revisa tu respuesta' : 'Review your answer';
  const selected = typeof response === 'string' ? response : undefined;
  const options = 'choices' in activity ? activity.choices : activity.kind === 'hotspot' ? activity.markers : [];
  const feedback = evaluate(activity, response);

  return <>
    {activity.context && <Card><Type>{activity.context[locale]}</Type></Card>}
    {activity.kind === 'decision' && <Card><Type>{activity.finding[locale]}</Type></Card>}
    {activity.kind === 'laboratory' && <Card>
      {activity.findings.map((row, index) => <Type key={index}>{row.label[locale]} · {row.value[locale]}</Type>)}
    </Card>}
    <Type variant="heading">{activity.prompt[locale]}</Type>
    {activity.kind === 'anatomy' && <HeartViewer compact target={activity.target} />}
    {activity.kind === 'anatomy' && activity.clue && <AnatomyClue text={activity.clue[locale]} />}
    {activity.kind === 'hotspot' && <SkeletonPlate compact markerIds={activity.markers.map(marker => marker.id)}
      selected={selected} disabled={Boolean(result)} onSelect={bone => setResponse(bone.id)} />}
    {'pairs' in activity && <PairActivity activity={activity} pairs={typeof response === 'string' ? {} : response}
      change={setResponse} disabled={Boolean(result)} locale={locale} />}
    {!!options.length && <View style={vertical}>
      {options.map(item => <Row key={item.id} title={item.label[locale]} selected={selected === item.id}
        disabled={Boolean(result)} onPress={() => setResponse(item.id)} />)}
    </View>}
    {result ? <>
      <Card><Type tone={result.correct ? 'success' : 'error'}>{result.correct ? t.correct : incorrect}</Type>
        <Type>{result.feedback[locale]}</Type></Card>
      <Button label={result.next ? t.next : t.finish} disabled={busy} onPress={() => void advance(result.next)} />
    </> : <Button label={t.check} disabled={!feedback} onPress={() => {
      if (!feedback) return;
      setResult(feedback);
      AccessibilityInfo.announceForAccessibility(feedback.correct ? t.correct : incorrect);
    }} />}
  </>;
}

function AnatomyClue({ text }: { text: string }) {
  const { t } = useStudy();
  const [open, setOpen] = useState(false);
  return <><Button secondary label={t.accessibleClue} onPress={() => setOpen(!open)} />{open && <Type>{text}</Type>}</>;
}

function Flashcard({ activity, lesson, advance, busy }: {
  activity: Extract<Activity, { kind: 'flashcard' }>; lesson: LearningLesson;
  advance: (next?: string) => Promise<void>; busy: boolean;
}) {
  const db = useSQLiteContext();
  const { t, preferences } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const labels = es ? ['Otra vez', 'Difícil', 'Bien', 'Fácil'] : ['Again', 'Hard', 'Good', 'Easy'];
  const id = reviewId(lesson, activity);
  const [schedule, setSchedule] = useState<{ revision: number; dueAt: number | null }>();
  const [revealed, setRevealed] = useState(false);
  const [rated, setRated] = useState(false);
  const [failed, setFailed] = useState(false);
  const [load, setLoad] = useState(0);
  const [working, setWorking] = useState(false);
  const saving = useRef(false);
  useEffect(() => {
    let active = true;
    void loadReviewState(db, id)
      .then(state => { if (active) setSchedule(state); })
      .catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [db, id, load]);

  async function rate(grade: Grade) {
    if (!schedule || rated || saving.current) return;
    saving.current = true;
    setWorking(true);
    setFailed(false);
    try {
      await rateMemoryCard(db, { card: { id }, revision: schedule.revision }, grade);
      setRated(true);
    } catch {
      setFailed(true);
    } finally {
      saving.current = false;
      setWorking(false);
    }
  }

  const due = schedule && (schedule.dueAt === null || schedule.dueAt <= Date.now());
  return <>
    <Type variant="heading">{activity.prompt[locale]}</Type>
    {revealed ? <Card><Type>{activity.back[locale]}</Type></Card>
      : <Button label={es ? 'Mostrar respuesta' : 'Reveal answer'} onPress={() => setRevealed(true)} />}
    {failed && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
    {failed && !schedule && <Button label={es ? 'Reintentar' : 'Retry'} onPress={() => { setFailed(false); setLoad(load + 1); }} />}
    {revealed && due && !rated && grades.map((grade, index) => <Row key={grade} title={labels[index]} disabled={working}
      onPress={() => void rate(grade)} />)}
    {schedule?.dueAt != null && !due && !rated && <Type tone="muted">{es ? 'Próxima revisión' : 'Next review'} · {
      new Date(schedule.dueAt).toLocaleString(es ? 'es' : 'en')
    }</Type>}
    {revealed && schedule && (rated || !due) && <Button label={activity.next ? t.next : t.finish}
      disabled={busy} onPress={() => void advance(activity.next)} />}
  </>;
}
