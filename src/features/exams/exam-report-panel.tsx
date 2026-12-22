import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Page, Row, Type } from '@/shared/ui';
import type { ExamReport } from './exam-report';

export function ExamReportPanel({ report, close, startReview, openTutor }: {
  report: ExamReport;
  close: () => void;
  startReview: () => void;
  openTutor: (questionId: string) => void;
}) {
  const { preferences: { locale }, t } = useStudy();
  const es = locale === 'es';
  const pending = report.plan.reduce((count, system) => count + system.pending.length, 0);

  return <Page compact footer={<Button secondary label={t.back} testID="exam-report-back" onPress={close} />}>
    <Header compact title={es ? 'Informe del examen' : 'Exam report'} />
    <Card>
      <Type variant="heading" accessibilityRole="header">{es ? 'Plan de repaso personalizado' : 'Personalized review plan'}</Type>
      <Type testID="exam-plan-pending">{es ? `Errores por repasar: ${pending}` : `Errors to review: ${pending}`}</Type>
      {pending > 0 && <>
        <Type>{es ? 'Empieza por los sistemas con más errores pendientes.' : 'Start with the systems with the most errors left to review.'}</Type>
        <Button label={es ? 'Empezar repaso' : 'Start review'} testID="exam-plan-review" onPress={startReview} />
      </>}
    </Card>
    {report.plan.map(system => <Card key={system.id}>
      <Type variant="heading" accessibilityRole="header">{system.title[locale]}</Type>
      {system.pending.map(question => <Row key={question.id} title={question.prompt[locale]}
        subtitle={es ? 'Abrir explicación en el tutor' : 'Open tutor explanation'}
        testID={`exam-plan-tutor-${question.id}`} onPress={() => openTutor(question.id)} />)}
    </Card>)}
    <Card>
      <Type variant="heading" accessibilityRole="header">{es ? 'Resultados por sistema' : 'Results by system'}</Type>
      <Type>{es ? 'Aciertos del intento original' : 'Correct answers on the original attempt'}</Type>
      {report.systems.map(system => <Type key={system.id} testID={`exam-system-${system.id}`}>
        {`${system.title[locale]} · ${system.correct} / ${system.total}`}
      </Type>)}
    </Card>
  </Page>;
}
