import { examTutorNotes } from '../../content/exam-tutor';
import type { Exam } from './exam-engine';

const sourceBase = 'https://openstax.org/books/anatomy-and-physiology-2e/pages/';

export function explainExamError(question: Exam['questions'][number], response: string) {
  if (response === question.correct || !Object.hasOwn(examTutorNotes, question.id)) return undefined;
  const note = examTutorNotes[question.id as keyof typeof examTutorNotes];
  const selected = question.choices.find(choice => choice.id === response);
  const correct = question.choices.find(choice => choice.id === question.correct);
  const misconception = question.feedback?.[response];
  if (!selected || !correct || !misconception || question.sourceUrl !== sourceBase + note.section) return undefined;
  return { selected: selected.label, correct: correct.label, misconception,
    reasoning: note, source: { title: `OpenStax · ${note.title}`, url: question.sourceUrl } };
}
