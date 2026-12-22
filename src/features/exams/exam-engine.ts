import { evaluate, parseLesson, type Activity } from '../learning/engine';
import type { Checkpoint } from '../../core/progress';

type ExamQuestion = Extract<Activity, { kind: 'choice' | 'anatomy' }> & { sourceUrl: string };

export function parseExam(input: unknown) {
  const lesson = parseLesson(input);
  const questions: ExamQuestion[] = lesson.activities.map((activity, index) => {
    if (!(activity.kind === 'choice' || activity.kind === 'anatomy') ||
      !('sourceUrl' in activity) || typeof activity.sourceUrl !== 'string' ||
      !lesson.sourceUrls.includes(activity.sourceUrl) || activity.next !== lesson.activities[index + 1]?.id) {
      throw new Error(`Invalid exam question: ${activity.id}`);
    }
    return { ...activity, sourceUrl: activity.sourceUrl };
  });
  if (questions[0].id !== lesson.start) throw new Error('Invalid exam start');
  return { id: lesson.id, version: lesson.version, title: lesson.title, questions };
}

export type Exam = ReturnType<typeof parseExam>;

export function examProgress(exam: Exam, stored?: Checkpoint) {
  const responses: string[] = [];
  const size = exam.questions.length;
  for (const [index, question] of exam.questions.entries()) {
    const answer = stored?.answers[index];
    if (typeof answer !== 'string' || !evaluate(question, answer)) break;
    responses.push(answer);
  }
  const wrong = exam.questions.slice(0, responses.length).filter((question, index) =>
    !evaluate(question, responses[index])?.correct);
  const repaired = responses.length === size
    ? wrong.filter(question => stored?.answers.slice(size).includes(question.id)).map(question => question.id)
    : [];
  return { responses, repaired, wrong, score: responses.length - wrong.length,
    remaining: wrong.filter(question => !repaired.includes(question.id)) };
}

export function examCheckpoint(exam: Exam, responses: string[], repaired: string[] = []): Checkpoint {
  return { id: exam.id, step: responses.length, answers: [...responses, ...repaired] };
}
