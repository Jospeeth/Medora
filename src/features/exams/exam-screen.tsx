import { useRef, useState } from 'react';
import { AccessibilityInfo, Linking, View } from 'react-native';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { anatomyPhysiologyExam, practiceExams } from '@/content/exam-catalog';
import { cumulativeExamId } from '@/content/cumulative-exam-systems';
import { useStudy } from '@/core/study-store';
import { HeartViewer } from '@/features/study/heart/heart-viewer';
import { Button, Card, Disclosure, Header, Page, Row, Type } from '@/shared/ui';
import { evaluate } from '../learning/engine';
import { ExamReportPanel } from './exam-report-panel';
import { buildExamReport } from './exam-report';
import { ExamTutorPanel } from './exam-tutor-panel';
import { examCheckpoint, examProgress, type Exam } from './exam-engine';

export function ExamScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const exam = id === undefined ? anatomyPhysiologyExam
    : practiceExams.find(({ exam }) => exam.id === id)?.exam;
  return exam ? <ExamAttempt key={exam.id} exam={exam} /> : <Redirect href="/" />;
}

function ExamAttempt({ exam }: { exam: Exam }) {
  const { checkpoints, saveCheckpoint, preferences, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const [selected, setSelected] = useState('');
  const [tutorIndex, setTutorIndex] = useState<number>();
  const [showReport, setShowReport] = useState(false);
  const [review, setReview] = useState(false);
  const [checked, setChecked] = useState(false);
  const [clue, setClue] = useState(false);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const saving = useRef(false);
  const progress = examProgress(exam, checkpoints[exam.id]);
  const { responses, repaired, wrong, score, remaining } = progress;
  const total = exam.questions.length;
  const finished = responses.length === total;
  const report = finished && exam.id === cumulativeExamId ? buildExamReport(exam, progress) : undefined;
  const reviewQuestion = showReport && report ? report.plan[0]?.pending[0] : remaining[0];
  const question = review ? reviewQuestion : exam.questions[responses.length];
  const result = question && selected ? evaluate(question, selected) : undefined;

  function resetAnswer() {
    setSelected('');
    setClue(false);
    setChecked(false);
  }

  async function save(answers: string[], repairedIds = repaired) {
    if (saving.current) return;
    saving.current = true;
    setBusy(true);
    setFailed(false);
    try {
      await saveCheckpoint(exam, examCheckpoint(exam, answers, repairedIds));
      resetAnswer();
      if (review && repairedIds.length === wrong.length) setReview(false);
    } catch {
      setFailed(true);
    } finally {
      saving.current = false;
      setBusy(false);
    }
  }

  if (finished && tutorIndex !== undefined) {
    return <ExamTutorPanel question={exam.questions[tutorIndex]} answer={responses[tutorIndex]}
      close={() => setTutorIndex(undefined)} />;
  }

  if (report && showReport && !review) {
    return <ExamReportPanel report={report} close={() => setShowReport(false)}
      startReview={() => { resetAnswer(); setReview(true); }}
      openTutor={id => setTutorIndex(exam.questions.findIndex(question => question.id === id))} />;
  }

  return <Page key={question?.id ?? 'results'} compact footer={<Button secondary label={t.back} onPress={() => {
    if (review && showReport) { resetAnswer(); setReview(false); }
    else router.back();
  }} />}>
    <Header compact title={exam.title[locale]}
      subtitle={review ? (es ? `Repaso · ${remaining.length} pendientes` : `Review · ${remaining.length} remaining`)
        : finished ? (es ? 'Resultados y explicaciones' : 'Results and explanations')
          : (es ? `Pregunta ${responses.length + 1} de ${total}` : `Question ${responses.length + 1} of ${total}`)} />
    {question ? <>
      <Card>
        <Type variant="heading">{question.prompt[locale]}</Type>
        {question.kind === 'anatomy' && <>
          <HeartViewer compact target={question.target} />
          {question.clue && <>
            <Button secondary label={t.accessibleClue} onPress={() => setClue(value => !value)} />
            {clue && <Type>{question.clue[locale]}</Type>}
          </>}
        </>}
        {question.choices.map(choice => <Row key={choice.id} title={choice.label[locale]} selected={selected === choice.id}
          disabled={busy || checked} testID={`exam-answer-${choice.id}`} onPress={() => setSelected(choice.id)} />)}
        {review && checked && result && <>
          <Type tone={result.correct ? 'success' : 'error'}>{result.correct ? t.correct : (es ? 'Inténtalo de nuevo' : 'Try again')}</Type>
          <Type>{result.feedback[locale]}</Type>
        </>}
        <Button testID="exam-confirm" label={review ? (checked ? (result?.correct ? t.next : (es ? 'Volver a intentar' : 'Try again')) : t.check)
          : responses.length + 1 === total ? (es ? 'Entregar y ver resultados' : 'Submit and see results') : t.next}
          disabled={!result || busy} onPress={() => {
            if (!result) return;
            if (!review) void save([...responses, selected]);
            else if (!checked) {
              setChecked(true);
              AccessibilityInfo.announceForAccessibility(result.correct ? t.correct : (es ? 'Inténtalo de nuevo' : 'Try again'));
            } else if (result.correct) void save(responses, [...repaired, question.id]);
            else resetAnswer();
          }} />
      </Card>
    </> : <>
      <Card>
        <Type variant="heading" testID="exam-score">{es ? 'Aciertos del intento' : 'Attempt score'} · {score} / {total}</Type>
        <Type testID="exam-remaining">{es ? `Errores por repasar: ${remaining.length}` : `Errors to review: ${remaining.length}`}</Type>
        {report && <Button secondary testID="exam-open-report" label={es ? 'Ver informe y plan de repaso' : 'View report and review plan'}
          onPress={() => setShowReport(true)} />}
        {remaining.length > 0 && <Button testID="exam-review" label={es ? 'Repasar errores' : 'Review errors'}
          onPress={() => { resetAnswer(); setReview(true); }} />}
      </Card>
      <Disclosure title={es ? 'Revisar respuestas del intento' : 'Review attempt answers'} testID="exam-answers">
        {exam.questions.map((item, index) => {
          const attempt = evaluate(item, responses[index]);
          const response = item.choices.find(choice => choice.id === responses[index]);
          const correct = item.choices.find(choice => choice.id === item.correct);
          return <View key={item.id} style={{ gap: 8, paddingVertical: 12 }}>
            <Type variant="heading">{item.prompt[locale]}</Type>
            <Type tone={attempt?.correct ? 'success' : 'error'}>{es ? 'Tu respuesta' : 'Your answer'} · {response?.label[locale]}</Type>
            {!attempt?.correct && <Type>{es ? 'Respuesta correcta' : 'Correct answer'} · {correct?.label[locale]}</Type>}
            <Type>{attempt?.feedback[locale]}</Type>
            {!attempt?.correct && <>
              <Type>{item.explanation[locale]}</Type>
              <Button variant="contextual" label={es ? 'Explicar mi error' : 'Explain my error'}
                testID={`exam-tutor-${item.id}`} onPress={() => setTutorIndex(index)} />
            </>}
            <Row title={es ? 'Referencia de la pregunta' : 'Question reference'} subtitle={new URL(item.sourceUrl).hostname}
              onPress={() => void Linking.openURL(item.sourceUrl).catch(() => undefined)} />
          </View>;
        })}
      </Disclosure>
    </>}
    {failed && <Type tone="error" accessibilityRole="alert">{t.saveError}</Type>}
  </Page>;
}
