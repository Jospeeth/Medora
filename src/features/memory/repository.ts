import type { SQLiteDatabase } from 'expo-sqlite';
import { learningPilots } from '@/content/learning-catalog';
import { reviewId } from '@/features/learning/engine';
import type { Grade } from 'ts-fsrs';
import { availableMemoryCards, pendingErrors, type AnswerHistory, type MemoryCard, type RepairRecord, type StudyError } from './catalog';
import { memoryAlgorithm, scheduleReview } from './scheduler';

type ReviewCard = Omit<MemoryCard, 'lesson'> & {
  lesson: Pick<MemoryCard['lesson'], 'id' | 'version' | 'title'> & { viewer: MemoryCard['lesson']['viewer'] | 'engine' };
};
export type ScheduledCard = { card: ReviewCard; dueAt: number | null; revision: number };

export async function loadReviewState(db: SQLiteDatabase, id: string) {
  const row = await db.getFirstAsync<{ revision: number; due_at: number }>(
    'SELECT revision, due_at FROM memory_cards WHERE card_id = ?', id
  );
  return { revision: row?.revision ?? 0, dueAt: row?.due_at ?? null };
}

export async function loadMemory(db: SQLiteDatabase, lessonId?: string) {
  const [states, history, repairs] = await Promise.all([
    db.getAllAsync<{ card_id: string; due_at: number; revision: number }>(
      'SELECT card_id, due_at, revision FROM memory_cards'
    ),
    db.getAllAsync<AnswerHistory>(
      'SELECT id, lesson_id, content_version, answers FROM sessions WHERE answers IS NOT NULL ORDER BY rowid'
    ),
    db.getAllAsync<RepairRecord>('SELECT lesson_id, content_version, question_id, source_session_id FROM memory_error_repairs')
  ]);
  const byId = new Map(states.map(state => [state.card_id, state]));
  const cards: ScheduledCard[] = availableMemoryCards(history, lessonId).map(card => ({
    card, dueAt: byId.get(card.id)?.due_at ?? null, revision: byId.get(card.id)?.revision ?? 0
  }));
  for (const lesson of learningPilots) {
    if (lessonId && lesson.id !== lessonId) continue;
    for (const activity of lesson.activities) {
      if (activity.kind !== 'flashcard') continue;
      const id = reviewId(lesson, activity);
      const state = byId.get(id);
      if (!state) continue; // Enter the review queue after the first rating in the lesson.
      const localCopy = (locale: 'en' | 'es') => ({
        name: activity.back[locale], clue: activity.prompt[locale], simple: '', advanced: ''
      });
      cards.push({
        card: {
          id, kind: 'text', lesson: { id: lesson.id, version: lesson.version, title: lesson.title, viewer: 'engine' },
          structure: { id: activity.id, latin: '', reference: lesson.sourceUrls[0],
            copy: { en: localCopy('en'), es: localCopy('es') } }
        },
        dueAt: state.due_at, revision: state.revision
      });
    }
  }
  return { cards, errors: pendingErrors(history, repairs).filter(error => !lessonId || error.lesson.id === lessonId) };
}

export async function rateMemoryCard(db: SQLiteDatabase, entry: { card: { id: string }; revision: number }, grade: Grade, now = new Date()) {
  const id = entry.card.id;
  await db.withExclusiveTransactionAsync(async tx => {
    const existing = await tx.getFirstAsync<{ revision: number; state: string }>(
      'SELECT revision, state FROM memory_cards WHERE card_id = ?', id
    );
    if ((existing?.revision ?? 0) !== entry.revision) return;
    const result = scheduleReview(existing?.state ?? null, grade, now);
    const revision = entry.revision + 1;
    await tx.runAsync(`
      INSERT INTO memory_cards (card_id, due_at, revision, state) VALUES (?, ?, ?, ?)
      ON CONFLICT(card_id) DO UPDATE SET due_at = excluded.due_at, revision = excluded.revision, state = excluded.state
    `, id, result.dueAt, revision, result.state);
    await tx.runAsync(
      'INSERT INTO memory_reviews (card_id, revision, reviewed_at, rating, due_at, algorithm) VALUES (?, ?, ?, ?, ?, ?)',
      id, revision, result.reviewedAt, grade, result.dueAt, memoryAlgorithm
    );
  });
}

export async function repairMemoryError(db: SQLiteDatabase, error: StudyError) {
  await db.runAsync(`
    INSERT INTO memory_error_repairs (lesson_id, content_version, question_id, source_session_id, repaired_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(lesson_id, content_version, question_id) DO UPDATE SET
      source_session_id = excluded.source_session_id, repaired_at = excluded.repaired_at
    WHERE (SELECT rowid FROM sessions WHERE id = excluded.source_session_id) >=
      (SELECT rowid FROM sessions WHERE id = memory_error_repairs.source_session_id)
  `, error.lesson.id, error.lesson.version, error.question.id, error.sessionId, Date.now());
}
