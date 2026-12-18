import assert from 'node:assert/strict';
import test from 'node:test';
import { examDays, summarize, validDate } from '../src/core/progress.ts';
import { questions, structures } from '../src/content/skeleton.ts';

test('a new day preserves the prior streak until a complete day is missed', () => {
  const sessions = [
    { id: 'a', kind: 'lesson', day: '2026-12-14', score: 2 },
    { id: 'b', kind: 'practice', day: '2026-12-13', score: 3 }
  ] as const;
  assert.deepEqual(summarize(sessions, new Date(2026, 11, 15)), { streak: 2, lesson: true, xp: 35, minutes: 0, best: 3 });
  assert.equal(summarize(sessions, new Date(2026, 11, 16)).streak, 0);
});

test('repeating a lesson counts study minutes without multiplying its XP award', () => {
  const sessions = [
    { id: 'a', kind: 'lesson', day: '2026-12-15', score: 1 },
    { id: 'b', kind: 'lesson', day: '2026-12-15', score: 2 }
  ] as const;
  assert.deepEqual(summarize(sessions, new Date(2026, 11, 15)), { streak: 1, lesson: true, xp: 30, minutes: 8, best: 2 });
});

test('validates an optional calendar date and omits exams in the past', () => {
  assert.equal(validDate(''), true);
  assert.equal(validDate('2026-02-29'), false);
  assert.equal(validDate('2028-02-29'), true);
  assert.equal(examDays('2026-12-14', new Date(2026, 11, 15)), undefined);
  assert.equal(examDays('2026-12-17', new Date(2026, 11, 15)), 2);
});

test('all three practice targets have one marker and content in both languages', () => {
  assert.equal(new Set(questions.map(question => question.id)).size, 3);
  for (const item of questions) {
    assert.equal(structures.find(structure => structure.id === item.id), item);
    assert.ok(item.marker.x > 0 && item.marker.x < 100 && item.marker.y > 0 && item.marker.y < 100);
    for (const copy of Object.values(item.copy)) {
      assert.ok(copy.name && copy.simple && copy.advanced && copy.clue);
    }
  }
});

test('adds lesson XP and keeps the best score per lesson without rewarding repeats', () => {
  const day = '2026-12-15';
  const sessions = [
    { id: 'legacy', kind: 'lesson', day, score: 3 },
    { id: 'heart', kind: 'lesson', day, score: 2, lesson_id: 'heart-orientation' },
    { id: 'heart-repeat', kind: 'practice', day, score: 1, lesson_id: 'heart-orientation' }
  ] as const;
  assert.equal(summarize(sessions, new Date(2026, 11, 15)).xp, 65);
});
