import { cumulativeExamSystems } from '../../content/cumulative-exam-systems';
import type { Exam, examProgress } from './exam-engine';

export function buildExamReport(exam: Exam, progress: ReturnType<typeof examProgress>) {
  const wrong = new Set(progress.wrong.map(question => question.id));
  const pending = new Set(progress.remaining.map(question => question.id));
  const systems = Object.entries(cumulativeExamSystems).map(([id, system]) => {
    const items = exam.questions.filter(question => system.questions.includes(question.id));
    const errors = items.filter(question => wrong.has(question.id));
    return {
      id,
      title: system.title,
      total: items.length,
      correct: items.length - errors.length,
      pending: errors.filter(question => pending.has(question.id)),
    };
  });
  const plan = systems.filter(system => system.pending.length > 0).sort((a, b) =>
    b.pending.length - a.pending.length || a.correct / a.total - b.correct / b.total,
  );
  return { systems, plan };
}

export type ExamReport = ReturnType<typeof buildExamReport>;
