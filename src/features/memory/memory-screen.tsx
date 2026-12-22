import { FastSinusTrace } from '@/features/clinical/clinical-rate';
import { InferiorStTrace } from '@/features/clinical/clinical-inferior-st';
import { PelvicOutputCurve } from '@/features/clinical/clinical-pelvic-output';
import { RestrictedFillingCurve } from '@/features/clinical/clinical-tamponade-filling';
import { CalciumQtTrace } from '@/features/clinical/clinical-calcium-qt';
import { BundleBranchTrace } from '@/features/clinical/clinical-bundle-branch';
import { HipPlate } from '@/features/clinical/clinical-hip';
import { ThyroidOutputCurve } from '@/features/clinical/clinical-thyroid-output';
import { PeakedTTrace } from '@/features/clinical/clinical-peaked-t';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import type { Grade } from 'ts-fsrs';
import { useStudy } from '@/core/study-store';
import { SkeletonPlate } from '@/features/study/skeleton-plate';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { aminoAcids } from '@/content/amino-acids';
import { optionsForQuestion } from '@/content/lessons';
import { HeartReference } from '@/features/clinical/clinical-heart';
import { ThoracicReference } from '@/features/clinical/clinical-thorax';
import { AtrialHeartReference } from '@/features/clinical/clinical-atria';
import { ShoulderPlate } from '@/features/clinical/clinical-shoulder';
import { AvRatioTrace, ClinicalAvOutput } from '@/features/clinical/clinical-av-ratio';
import { EjectionCurve } from '@/features/clinical/clinical-ejection';
import { ClinicalEvidence } from '@/features/clinical/clinical-evidence';
import { findClinicalCase } from '@/content/clinical-case';
import { ecgMarks, longPrPoints, longPrWindows } from '@/content/ecg';
import { EcgTrace } from '@/features/ecg/ecg-trace';
import { MoleculePlate } from '@/features/molecular/molecule-plate';
import { structures as bones } from '@/content/skeleton';
import { Button, Card, Header, Icon, Page, Row, Type, vertical } from '@/shared/ui';
import { grades } from './scheduler';
import { loadMemory, rateMemoryCard, repairMemoryError, type ScheduledCard } from './repository';
import type { StudyError } from './catalog';

type Mode = 'home' | 'cards' | 'errors';
const copy = {
  en: {
    title: 'Memory Lab', intro: 'Recall key structures and revisit missed questions.',
    cards: 'Review cards', errors: 'Review mistakes', due: 'Due now', fresh: 'New cards',
    emptyCards: 'You’re caught up.', nextDue: 'Next review', emptyErrors: 'No mistakes to revisit.',
    reveal: 'Show answer', identify: 'Recall the marked structure', loadFailed: 'Could not load your reviews.',
    previous: 'Your previous answer', wrong: 'Try another answer.', right: 'Correct. Mistake reviewed.',
    ratings: ['Again', 'Hard', 'Good', 'Easy'], saved: 'Review saved.'
  },
  es: {
    title: 'Memory Lab', intro: 'Recuerda estructuras clave y vuelve a practicar las preguntas que fallaste.',
    cards: 'Repasar tarjetas', errors: 'Repasar errores', due: 'Pendientes', fresh: 'Tarjetas nuevas',
    emptyCards: 'Estás al día.', nextDue: 'Próximo repaso', emptyErrors: 'No hay errores pendientes de repaso.',
    reveal: 'Mostrar respuesta', identify: 'Recuerda la estructura marcada', loadFailed: 'No se pudieron cargar tus repasos.',
    previous: 'Tu respuesta anterior', wrong: 'Prueba otra respuesta.', right: 'Correcto. Error repasado.',
    ratings: ['Otra vez', 'Difícil', 'Bien', 'Fácil'], saved: 'Repaso guardado.'
  }
};

export function MemoryScreen() {
  const db = useSQLiteContext();
  const { lesson: lessonId } = useLocalSearchParams<{ lesson?: string }>();
  const caseDeck = findClinicalCase(lessonId);
  const { ready, preferences, t, colors } = useStudy();
  const locale = preferences.locale;
  const s = copy[locale];
  const [mode, setMode] = useState<Mode>('home');
  const [data, setData] = useState<Awaited<ReturnType<typeof loadMemory>>>();
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [selection, setSelection] = useState<string>();
  const [repaired, setRepaired] = useState<StudyError>();
  const [saved, setSaved] = useState(false);
  const [now, setNow] = useState(Date.now);
  const [reload, setReload] = useState(0);
  const saving = useRef(false);
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);

  useFocusEffect(useCallback(() => {
    if (!ready) return;
    let current = true;
    void loadMemory(db, lessonId).then(result => {
      if (current) { setData(result); setLoadFailed(false); }
    }).catch(() => { if (current) setLoadFailed(true); });
    return () => { current = false; };
  }, [db, lessonId, ready, reload]));

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(timer);
  }, []);

  const due = data?.cards.filter(entry => entry.dueAt !== null && entry.dueAt <= now)
    .sort((left, right) => left.dueAt! - right.dueAt!) ?? [];
  const fresh = data?.cards.filter(entry => entry.dueAt === null) ?? [];
  const [activeCard, setActiveCard] = useState<ScheduledCard>();
  const error = repaired ?? data?.errors[0];
  const molecule = error?.lesson.viewer === 'molecule' ? aminoAcids.find(acid => acid.id === error.question.id) : undefined;
  const caseContent = findClinicalCase(error?.lesson.id);
  const caseStage = caseContent && error ? caseContent.stages.findIndex(stage => stage.correct === error.question.id) : -1;
  const ecgMark = error?.lesson.viewer === 'ecg' ? ecgMarks.find(mark => mark.id === error.question.id) : undefined;
  const nextDue = data?.cards.reduce<number | undefined>((earliest, item) =>
    item.dueAt !== null && item.dueAt > now ? Math.min(earliest ?? item.dueAt, item.dueAt) : earliest, undefined);

  function open(next: Mode) {
    if (saving.current) return;
    setRevealed(false);
    setSelection(undefined);
    setRepaired(undefined);
    setSaved(false);
    setSaveFailed(false);
    setActiveCard(next === 'cards' ? due[0] ?? fresh[0] : undefined);
    setMode(next);
  }

  async function update(action: () => Promise<void>) {
    if (saving.current) return;
    saving.current = true;
    setBusy(true);
    setSaveFailed(false);
    try { await action(); }
    catch { setSaveFailed(true); }
    finally { saving.current = false; setBusy(false); }
  }

  function rate(grade: Grade) {
    if (!activeCard || !revealed) return;
    void update(async () => {
      await rateMemoryCard(db, activeCard, grade);
      const result = await loadMemory(db, lessonId);
      const current = Date.now();
      setData(result);
      setNow(current);
      setRevealed(false);
      setSaved(true);
      scroll.current?.scrollTo({ y: 0, animated: false });
      setActiveCard(result.cards.filter(entry => entry.dueAt !== null && entry.dueAt <= current)
        .sort((left, right) => left.dueAt! - right.dueAt!)[0] ?? result.cards.find(entry => entry.dueAt === null));
    });
  }

  function answer(value: string) {
    if (!error || repaired || saving.current) return;
    setSelection(value);
    if (value !== error.question.id) return;
    void update(async () => {
      await repairMemoryError(db, error);
      setData(await loadMemory(db, lessonId));
      setRepaired(error);
    });
  }

  const card = activeCard?.card;
  const structure = card?.structure.copy[locale];
  const cardMolecule = aminoAcids.find(acid => acid.id === card?.moleculeId);
  const footer = <>
    {mode === 'cards' && card && revealed && <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {grades.map((grade, index) => <View key={grade} style={{ flexBasis: '47%', flexGrow: 1 }}>
        <Button label={s.ratings[index]} secondary={index !== 2}
          disabled={busy} onPress={() => rate(grade)} testID={`memory-rate-${grade}`} />
      </View>)}
    </View>}
    <Button label={t.back} secondary disabled={busy}
      onPress={() => mode === 'home' ? router.back() : open('home')} testID="memory-back" />
  </>;

  return <Page footer={footer} scrollRef={scroll}>
    <Header title={mode === 'home' ? s.title : mode === 'cards' ? s.cards : s.errors}
      subtitle={mode === 'home' ? caseDeck?.title[locale] ?? s.intro : undefined} />
    {loadFailed && <Card>
      <Type tone="error" accessibilityRole="alert">{s.loadFailed}</Type>
      <Button label={t.retry} onPress={() => setReload(value => value + 1)} />
    </Card>}
    {saveFailed && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
    {data && mode === 'home' && <View style={vertical}>
      <Row icon="rectangle.on.rectangle" title={s.cards} subtitle={`${s.due} ${due.length} · ${s.fresh} ${fresh.length}`}
        onPress={() => open('cards')} testID="memory-open-cards" />
      <Row icon="arrow.counterclockwise" title={s.errors} subtitle={String(data.errors.length)}
        onPress={() => open('errors')} testID="memory-open-errors" />
      {!lessonId && [...new Set(data.cards.filter(entry => entry.card.lesson.viewer === 'clinical')
        .map(entry => entry.card.lesson))].map(lesson => <Row key={lesson.id} title={lesson.title[locale]}
        subtitle={s.cards} testID={`memory-deck-${lesson.id}`}
        onPress={() => router.push({ pathname: '/memory', params: { lesson: lesson.id } })} />)}
      {nextDue !== undefined && <Type variant="small" tone="muted">{s.nextDue} · {new Intl.DateTimeFormat(locale, {
        dateStyle: 'medium', timeStyle: 'short'
      }).format(nextDue)}</Type>}
    </View>}
    {mode === 'cards' && card && structure && <>
      <Card>
        <Icon name={card.kind === 'image' ? 'photo' : 'text.alignleft'} color={colors.primary} />
        <Type tone="muted" variant="small">{card.lesson.title[locale]}</Type>
        <Type variant="heading">{card.kind === 'image' && !cardMolecule && !card.ecgId && !card.cycleId && !card.heartTarget && !card.boneTarget ? s.identify : structure.clue}</Type>
      </Card>
      {cardMolecule ? <MoleculePlate molecule={cardMolecule} quiz />
        : card.ecgId === 'long-pr' ? <EcgTrace points={longPrPoints} mark={longPrWindows[0]} />
        : card.ecgId === 'av-ratio' ? <AvRatioTrace />
        : card.ecgId === 'fast-sinus' ? <FastSinusTrace />
        : card.ecgId === 'inferior-st' ? <InferiorStTrace />
        : card.ecgId === 'calcium-qt' ? <CalciumQtTrace />
        : card.ecgId === 'bundle-v1' ? <BundleBranchTrace />
        : card.ecgId === 'peaked-t' ? <PeakedTTrace />
        : card.cycleId === 'pelvic-output' ? <PelvicOutputCurve />
        : card.cycleId === 'restricted-filling' ? <RestrictedFillingCurve />
        : card.cycleId === 'thyroid-output' ? <ThyroidOutputCurve />
        : card.cycleId === 'av-output' ? <ClinicalAvOutput />
        : card.cycleId === 'reduced-ejection' ? <EjectionCurve />
        : card.heartTarget === 'aorta' || card.heartTarget === 'pulmonary-trunk' || card.heartTarget === 'right-ventricle' || card.heartTarget === 'right-coronary' ? <HeartReference target={card.heartTarget} isolated />
        : card.heartTarget === 'right-atrium' ? <AtrialHeartReference target={card.heartTarget} />
        : card.boneTarget === 'femur' || card.boneTarget === 'hip-bone' || card.boneTarget === 'pubic-symphysis' ? <HipPlate target={card.boneTarget} />
        : card.boneTarget === 'thorax-rib' ? <ThoracicReference />
        : card.boneTarget === 'proximal-humerus' ? <ShoulderPlate />
        : card.kind === 'image' && <SkeletonPlate compact target={bones.find(bone => bone.id === card.structure.id)} />}
      {revealed ? <>
        <Card>
          <Type variant="title" accessibilityRole="header">{structure.name}</Type>
          <Type>{structure.simple}</Type>
        </Card>
      </> : <Button label={s.reveal} onPress={() => { setRevealed(true); requestAnimationFrame(() => scroll.current?.scrollToEnd({ animated: false })); }} testID="memory-reveal" />}
    </>}
    {mode === 'cards' && !card && <Card>
      <Type variant="heading">{s.emptyCards}</Type>
      {saved && <Type tone="success" accessibilityLiveRegion="polite">{s.saved}</Type>}
      {nextDue !== undefined && <Type tone="muted">{s.nextDue} · {new Intl.DateTimeFormat(locale, {
        dateStyle: 'medium', timeStyle: 'short'
      }).format(nextDue)}</Type>}
    </Card>}
    {mode === 'errors' && (error ? <>
      <Card>
        <Type variant="heading">{error.lesson.title[locale]}</Type>
        <Type>{error.question.copy[locale].clue}</Type>
        <Type tone="muted" variant="small">{s.previous} · {error.chosen.copy[locale].name}</Type>
      </Card>
      {error.lesson.viewer === 'heart' && <HeartViewer compact target={error.question.id} />}
      {error.lesson.viewer === 'skeleton' && <SkeletonPlate compact target={bones.find(bone => bone.id === error.question.id)} />}
      {molecule && <MoleculePlate molecule={molecule} quiz />}
      {ecgMark && <EcgTrace mark={ecgMark} />}
      {caseContent && caseStage >= 0 && <Card>{caseContent.stages.slice(0, caseStage + 1).map(stage =>
        <Type key={stage.correct}>{stage.finding[locale]}</Type>)}</Card>}
      <ClinicalEvidence key={error.question.id} interactive={caseContent?.stages[caseStage]?.interactive} />
      <View style={vertical}>
        {optionsForQuestion(error.lesson, error.question.id).map(option => <Row key={option.id} title={option.copy[locale].name}
          selected={selection === option.id} disabled={busy || Boolean(repaired)} onPress={() => answer(option.id)}
          testID={`memory-error-${option.id}`} />)}
      </View>
      {repaired ? <Card>
        <Type tone="success" accessibilityLiveRegion="polite">{s.right}</Type>
        <Type>{repaired.question.copy[locale].simple}</Type>
        <Button label={t.next} onPress={() => { setRepaired(undefined); setSelection(undefined); setSaveFailed(false); }}
          testID="memory-next-error" />
      </Card> : selection && selection !== error.question.id &&
        <Type tone="error" accessibilityLiveRegion="polite">{s.wrong}</Type>}
    </> : <Card><Type variant="heading">{s.emptyErrors}</Type></Card>)}
  </Page>;
}
