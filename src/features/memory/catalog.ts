import { findClinicalCase } from '@/content/clinical-case';
import { boneLesson, heartLesson, lessons, type Lesson, type Structure } from '@/content/lessons';

export const memoryDecks = [
  { lesson: boneLesson, kind: 'image' },
  { lesson: heartLesson, kind: 'text' }
] as const;

export type MemoryCard = { id: string; kind: 'text' | 'image'; moleculeId?: string; ecgId?: 'long-pr' | 'av-ratio' | 'peaked-t' | 'bundle-v1' | 'calcium-qt' | 'inferior-st' | 'fast-sinus'; cycleId?: 'reduced-ejection' | 'av-output' | 'thyroid-output' | 'restricted-filling' | 'pelvic-output'; heartTarget?: 'right-atrium' | 'aorta' | 'pulmonary-trunk' | 'right-ventricle' | 'right-coronary'; boneTarget?: 'proximal-humerus' | 'thorax-rib' | 'femur' | 'hip-bone' | 'pubic-symphysis'; lesson: Lesson; structure: Structure };

export const memoryCards: readonly MemoryCard[] = memoryDecks.flatMap(({ lesson, kind }) => lesson.questions.map(structure => ({
  id: `${lesson.id}/${lesson.version}/${kind}/${structure.id}`,
  kind, lesson, structure
})));

export const clinicalMemoryCards: readonly MemoryCard[] = lessons.flatMap(lesson =>
  (findClinicalCase(lesson.id)?.reviewCards ?? []).map(review => ({
    id: `${lesson.id}/${lesson.version}/${review.moleculeId || review.ecgId || review.cycleId || review.heartTarget || review.boneTarget ? 'image' : 'text'}/${review.id}`,
    kind: review.moleculeId || review.ecgId || review.cycleId || review.heartTarget || review.boneTarget ? 'image' : 'text', moleculeId: review.moleculeId, ecgId: review.ecgId, cycleId: review.cycleId, heartTarget: review.heartTarget, boneTarget: review.boneTarget, lesson,
    structure: {
      id: review.id, latin: review.answer.en, reference: lesson.reference,
      copy: {
        en: { name: review.answer.en, clue: review.prompt.en, simple: review.explanation.en, advanced: review.explanation.en },
        es: { name: review.answer.es, clue: review.prompt.es, simple: review.explanation.es, advanced: review.explanation.es }
      }
    }
  }))
);

export function availableMemoryCards(history: readonly AnswerHistory[], lessonId?: string) {
  const completed = new Set(history.map(row => `${row.lesson_id}/${row.content_version}`));
  return [...memoryCards, ...clinicalMemoryCards.filter(({ lesson }) => completed.has(`${lesson.id}/${lesson.version}`))]
    .filter(({ lesson }) => !lessonId || lesson.id === lessonId);
}

export type AnswerHistory = { id: string; lesson_id: string; content_version: number; answers: string };
export type RepairRecord = {
  lesson_id: string; content_version: number; question_id: string; source_session_id: string;
};
export type StudyError = { lesson: Lesson; question: Structure; chosen: Structure; sessionId: string };

function questionKey(lesson: string, version: number, structure: string) {
  return `${lesson}/${version}/${structure}`;
}

export function pendingErrors(history: readonly AnswerHistory[], repairs: readonly RepairRecord[]): StudyError[] {
  const latest = new Map<string, StudyError>();
  const resolved = new Map(repairs.map(item => [
    questionKey(item.lesson_id, item.content_version, item.question_id), item.source_session_id
  ]));
  for (const row of history) {
    const lesson = lessons.find(item => item.id === row.lesson_id && item.version === row.content_version);
    if (!lesson) continue;
    const answers: unknown = JSON.parse(row.answers);
    if (!Array.isArray(answers)) continue;
    lesson.questions.forEach((question, index) => {
      const chosen = lesson.structures.find(option => option.id === answers[index]);
      if (!chosen) return;
      const key = questionKey(lesson.id, lesson.version, question.id);
      if (chosen.id === question.id || resolved.get(key) === row.id) latest.delete(key);
      else latest.set(key, { lesson, question, chosen, sessionId: row.id });
    });
  }
  return [...latest.values()];
}
