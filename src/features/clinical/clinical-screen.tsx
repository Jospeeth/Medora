import { useRef, useState, type ComponentRef } from 'react';
import { AccessibilityInfo, Linking, ScrollView, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { findClinicalCase, clinicalScore, type ClinicalCase } from '@/content/clinical-case';
import { caseLessons, type Lesson } from '@/content/lessons';
import { ClinicalEvidence } from './clinical-evidence';
import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Meter, Page, Row, Type, vertical } from '@/shared/ui';

const labels = {
  es: { lab: 'Clinical Lab', fictional: 'Caso ficticio · práctica educativa', evidence: 'Datos del caso', rationale: 'Retroalimentación',
    strongest: 'Opción mejor sustentada', correct: 'Respuesta correcta', reconsider: 'Revisa tu decisión', review: 'Razonamiento final' },
  en: { lab: 'Clinical Lab', fictional: 'Fictional case · educational practice', evidence: 'Case findings', rationale: 'Feedback',
    strongest: 'Best-supported option', correct: 'Correct answer', reconsider: 'Reconsider your decision', review: 'Final reasoning' }
};

export function ClinicalScreen() {
  const { lesson } = useLocalSearchParams<{ lesson?: string }>();
  const { ready, preferences, checkpoints, t } = useStudy();
  if (!ready) return null;
  const item = findClinicalCase(lesson);
  const entry = caseLessons.find(value => value.id === item?.id);
  if (item && entry) return <ClinicalSession key={item.id} clinicalCase={item} caseLesson={entry} />;
  return <Page compact footer={<Button secondary label={t.back} onPress={() => router.back()} />}>
    <Header title="Clinical Lab" />
    <View>
      {caseLessons.map(value => <Row key={value.id} title={value.title[preferences.locale]}
        subtitle={checkpoints[value.id] ? t.resume : value.objective[preferences.locale]}
        onPress={() => router.push({ pathname: '/clinical', params: { lesson: value.id } })}
        testID={`open-${value.id}`} />)}
    </View>
  </Page>;
}

function ClinicalSession({ clinicalCase, caseLesson }: { clinicalCase: ClinicalCase; caseLesson: Lesson }) {
  const { preferences, checkpoints, saveCheckpoint, complete, t, colors } = useStudy();
  const locale = preferences.locale;
  const s = labels[locale];
  const stored = checkpoints[caseLesson.id];
  const [id] = useState(() => stored?.id ?? `clinical-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  const [step, setStep] = useState(stored?.step ?? 0);
  const [answers, setAnswers] = useState<string[]>(stored?.answers ?? []);
  const [selection, setSelection] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState(false);
  const [showPrior, setShowPrior] = useState(false);
  const saving = useRef(false);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const active = clinicalCase.stages[step];
  const chosen = active?.options.find(option => option.id === answers[step]);
  const correct = chosen?.id === active?.correct;
  const best = active?.options.find(option => option.id === active.correct);

  function update(work: () => Promise<void>) {
    if (saving.current) return;
    saving.current = true;
    setBusy(true);
    setFailure(false);
    void work().catch(() => setFailure(true)).finally(() => { saving.current = false; setBusy(false); });
  }

  function submit() {
    if (!selection || !active || chosen) return;
    const next = [...answers, selection];
    update(async () => {
      await saveCheckpoint(caseLesson, { id, step, answers: next });
      setAnswers(next);
      requestAnimationFrame(() => scroll.current?.scrollToEnd({ animated: false }));
      AccessibilityInfo.announceForAccessibility(selection === active.correct ? s.correct : s.reconsider);
    });
  }

  function advance() {
    if (!chosen) return;
    const next = step + 1;
    update(async () => {
      if (next === clinicalCase.stages.length) await complete(caseLesson, id, 'lesson', clinicalScore(answers, clinicalCase), answers);
      else await saveCheckpoint(caseLesson, { id, step: next, answers });
      setSelection(undefined);
      setStep(next);
    });
  }

  return <Page key={step} compact scrollRef={scroll} footer={<>
    {failure && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
    {active && (chosen
      ? <Button label={step + 1 === clinicalCase.stages.length ? t.finish : t.next} onPress={advance} disabled={busy} testID="clinical-next" />
      : <Button label={t.check} onPress={submit} disabled={!selection || busy} testID="clinical-check" />)}
    {!active && clinicalCase.reviewCards?.length ? <Button label={locale === 'es' ? 'Repasar tarjetas en Memory Lab' : 'Review cards in Memory Lab'}
      onPress={() => router.push({ pathname: '/memory', params: { lesson: caseLesson.id } })} testID="clinical-review-cards" /> : null}
    <Button secondary label={t.back} onPress={() => router.back()} disabled={busy} testID="clinical-back" />
  </>}>
    <Header compact overline={s.lab} title={active ? clinicalCase.title[locale] : t.complete} subtitle={s.fictional} />
    <Meter value={active ? (step + Number(Boolean(chosen))) / clinicalCase.stages.length : 1}
      label={`${Math.min(step + 1, clinicalCase.stages.length)} / ${clinicalCase.stages.length}`} />
    {active ? <>
      <View style={vertical}><Type variant="heading">{active.title[locale]}</Type><Type>{active.finding[locale]}</Type></View>
      {step > 0 && <Row title={s.evidence} selected={showPrior} onPress={() => setShowPrior(value => !value)} testID="clinical-prior" />}
      {step > 0 && showPrior && clinicalCase.stages.slice(0, step).map(stage => <Card key={stage.correct}>
        <Type variant="heading">{stage.title[locale]}</Type><Type>{stage.finding[locale]}</Type>
      </Card>)}
      <ClinicalEvidence interactive={active.interactive} />
      <Header compact title={active.question[locale]} />
      <View style={vertical}>{active.options.map(option => <Row key={option.id} title={option.label[locale]}
        selected={(chosen?.id ?? selection) === option.id} disabled={busy || Boolean(chosen)}
        onPress={() => setSelection(option.id)} testID={`clinical-answer-${option.id}`} />)}</View>
      {chosen && <Card style={{ backgroundColor: correct ? colors.successSurface : colors.errorSurface }}>
        <Type variant="heading" tone={correct ? 'success' : 'error'} testID="clinical-feedback">{s.rationale} · {correct ? s.correct : s.reconsider}</Type>
        <Type>{chosen.feedback[locale]}</Type>
        {!correct && best && <><Type variant="heading">{s.strongest} · {best.label[locale]}</Type><Type>{best.feedback[locale]}</Type></>}
      </Card>}
    </> : <>
      <Card><Type variant="title" testID="clinical-score">{clinicalScore(answers, clinicalCase)} / {clinicalCase.stages.length}</Type>
        <Type variant="heading">{s.review}</Type><Type>{clinicalCase.summary[locale]}</Type>
      </Card>
      {clinicalCase.sources.map(source => <Row key={source.url} title={source.title}
        onPress={() => void Linking.openURL(source.url).catch(() => undefined)} />)}
      <Type tone="muted" variant="small">{t.contentStatus}</Type>
    </>}
  </Page>;
}
