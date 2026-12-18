import assert from 'node:assert/strict';
import test from 'node:test';
import { Rating } from 'ts-fsrs';
import { scheduleReview } from '../src/features/memory/scheduler.ts';

test('FSRS schedules Again, Good and Easy at different times', () => {
  const now = new Date('2026-12-15T14:00:00.000Z');
  const again = scheduleReview(null, Rating.Again, now);
  const good = scheduleReview(null, Rating.Good, now);
  const easy = scheduleReview(null, Rating.Easy, now);
  assert.ok(again.dueAt > now.getTime());
  assert.ok(again.dueAt < good.dueAt);
  assert.ok(good.dueAt < easy.dueAt);
});

test('a saved card keeps its FSRS state and reviews survive clock changes', () => {
  const now = new Date('2026-12-15T14:00:00.000Z');
  const start = scheduleReview(null, Rating.Easy, now);
  const next = scheduleReview(start.state, Rating.Good, new Date(start.dueAt));
  assert.equal(JSON.parse(next.state).reps, 2);
  assert.equal(JSON.parse(next.state).due, next.dueAt);
  const backdated = scheduleReview(next.state, Rating.Again, now);
  assert.equal(backdated.reviewedAt, next.reviewedAt);
  assert.equal(JSON.parse(backdated.state).reps, 3);
});
