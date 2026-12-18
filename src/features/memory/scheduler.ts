import { createEmptyCard, fsrs, Rating, type Card, type Grade } from 'ts-fsrs';

export const memoryAlgorithm = 'FSRS-6 / ts-fsrs 5.4.2';
export const grades = [Rating.Again, Rating.Hard, Rating.Good, Rating.Easy] as const;
const scheduler = fsrs({ request_retention: 0.9, enable_fuzz: false });

type StoredCard = Omit<Card, 'due' | 'last_review'> & { due: number; last_review?: number };

export function scheduleReview(saved: string | null, grade: Grade, now: Date) {
  const previous: StoredCard | null = saved ? JSON.parse(saved) as StoredCard : null;
  const card = previous ? {
    ...previous, due: new Date(previous.due),
    last_review: previous.last_review === undefined ? undefined : new Date(previous.last_review)
  } : createEmptyCard(now);
  const reviewedAt = new Date(Math.max(now.getTime(), card.last_review?.getTime() ?? 0));
  const next = scheduler.next(card, reviewedAt, grade).card;
  return {
    state: JSON.stringify({ ...next, due: next.due.getTime(), last_review: next.last_review?.getTime() }),
    reviewedAt: reviewedAt.getTime(),
    dueAt: next.due.getTime()
  };
}
