import assert from 'node:assert/strict';
import test from 'node:test';
import records from '../src/content/learning-pilots.json' with { type: 'json' };
import { evaluate, parseLesson, reviewId } from '../src/features/learning/engine.ts';

test('the two JSON lessons cover every enabled activity and both languages', () => {
  const pilots = records.map(parseLesson);
  assert.deepEqual(new Set(pilots.flatMap(lesson => lesson.activities.map(activity => activity.kind))),
    new Set(['choice', 'flashcard', 'matching', 'hotspot', 'drag', 'anatomy', 'decision', 'laboratory']));
});

test('decision options select distinct paths with option-specific feedback', () => {
  const decision = parseLesson(records[1]).activities[0];
  assert.equal(evaluate(decision, 'cbc')?.next, 'blood-count');
  assert.equal(evaluate(decision, 'ecg-first')?.next, 'review');
  assert.equal(evaluate(decision, 'ecg-first')?.correct, false);
  assert.notDeepEqual(evaluate(decision, 'cbc')?.feedback, evaluate(decision, 'ecg-first')?.feedback);
  assert.equal(evaluate(decision, 'unknown'), undefined);
});

test('matching and drag share grading but require all assignments', () => {
  for (const activity of parseLesson(records[0]).activities.filter(item => 'pairs' in item)) {
    assert.equal(evaluate(activity, { skull: 'axial' }), undefined);
    assert.equal(evaluate(activity, { skull: 'constructor', femur: 'appendicular' }), undefined);
    assert.equal(evaluate(activity, { skull: 'axial', femur: 'axial' })?.correct, false);
    assert.equal(evaluate(activity, { skull: 'axial', femur: 'appendicular' })?.correct, true);
  }
});

test('validation rejects cycles, missing destinations, invalid options and missing translations', () => {
  for (const invalid of [
    { ...records[0], start: 'unknown' },
    { ...records[0], title: { en: 'Title' } },
    { ...records[0], activities: records[0].activities.map((activity, index) => index ? activity : { ...activity, next: 'plate' }) },
    { ...records[0], activities: records[0].activities.map((activity, index) => index ? activity : { ...activity, correct: 'unknown' }) }
  ]) assert.throws(() => parseLesson(invalid));
});

test('review identity is stable per lesson version and activity', () => {
  const lesson = parseLesson(records[0]);
  const card = lesson.activities.find(activity => activity.kind === 'flashcard')!;
  assert.equal(reviewId(lesson, card), 'learning/pilot-anatomy/1/recall');
  assert.notEqual(reviewId(lesson, card), reviewId({ ...lesson, version: 2 }, card));
});

test('Phase 6A lessons are independently resumable and end after their last activity', async () => {
  const { default: anatomy } = await import('../src/content/learning-phase-6a.json', { with: { type: 'json' } });
  const lessons = anatomy.map(parseLesson);
  assert.deepEqual(lessons.map(lesson => lesson.id), ['phase-6a-foundations', 'phase-6a-regions', 'phase-6a-cavities']);
  for (const lesson of lessons) {
    assert.equal(lesson.status, 'PENDING_MEDICAL_REVIEW');
    assert.ok(lesson.attribution);
    assert.equal(lesson.start, lesson.activities[0].id);
    for (const [index, activity] of lesson.activities.entries()) {
      assert.equal(activity.next, lesson.activities[index + 1]?.id);
      if (activity.kind === 'choice') assert.equal(evaluate(activity, activity.correct)?.correct, true);
      if ('pairs' in activity) assert.equal(evaluate(activity, activity.pairs)?.correct, true);
    }
  }
});
