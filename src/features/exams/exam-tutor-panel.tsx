import { Linking } from 'react-native';
import { useStudy } from '@/core/study-store';
import { Button, Card, Header, Page, Row, Type } from '@/shared/ui';
import { explainExamError } from './exam-tutor';
import type { Exam } from './exam-engine';

export function ExamTutorPanel({ question, answer, close }: {
  question: Exam['questions'][number]; answer: string; close: () => void;
}) {
  const { preferences, t } = useStudy();
  const locale = preferences.locale;
  const es = locale === 'es';
  const explanation = explainExamError(question, answer);
  return <Page key={question.id} compact footer={<Button secondary label={t.back} testID="exam-tutor-back" onPress={close} />}>
    <Header compact title={es ? 'Tutor del examen' : 'Exam tutor'} subtitle={question.prompt[locale]} />
    {explanation ? <>
      <Card>
        <Type variant="heading">{es ? 'Tu respuesta' : 'Your answer'} · {explanation.selected[locale]}</Type>
        <Type>{explanation.misconception[locale]}</Type>
        <Type variant="heading">{es ? 'Respuesta correcta' : 'Correct answer'} · {explanation.correct[locale]}</Type>
      </Card>
      <Card>
        <Type variant="heading">{es ? 'Cómo razonarlo' : 'How to reason it through'}</Type>
        <Type testID="exam-tutor-reasoning">{explanation.reasoning[locale]}</Type>
      </Card>
      <Row title={es ? 'Consultar fuente en línea' : 'Open source online'} subtitle={explanation.source.title}
        onPress={() => void Linking.openURL(explanation.source.url).catch(() => undefined)} />
    </> : <Type>{es ? 'No hay una explicación verificada para esta respuesta.' : 'A verified explanation is unavailable for this answer.'}</Type>}
  </Page>;
}
