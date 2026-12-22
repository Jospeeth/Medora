import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { registerHooks } from 'node:module';

// The application resolves extensionless imports through Metro.
const hook = registerHooks({
  resolve(specifier, context, nextResolve) {
    return nextResolve(['../learning/engine', '../../content/exam-tutor', '../features/exams/exam-engine', './cumulative-exam-systems', '../../content/cumulative-exam-systems'].includes(specifier) ? specifier + '.ts' : specifier, context);
  }
});
const { examCheckpoint, examProgress, parseExam } = await import('../src/features/exams/exam-engine.ts');
const { explainExamError } = await import('../src/features/exams/exam-tutor.ts');
const { createCumulativeExam } = await import('../src/content/exam-cumulative.ts');
const { buildExamReport } = await import('../src/features/exams/exam-report.ts');
hook.deregister();

const raw = JSON.parse(readFileSync(new URL('../src/content/exam-anatomy-physiology.json', import.meta.url), 'utf8'));
const exam = parseExam(raw);
const cardiorespiratory = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-cardiorespiratory.json', import.meta.url), 'utf8',
)));

const renalEndocrine = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-renal-endocrine.json', import.meta.url), 'utf8',
)));
const neuromuscular = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-neuromuscular.json', import.meta.url), 'utf8',
)));
const digestiveMetabolism = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-digestive-metabolism.json', import.meta.url), 'utf8',
)));
const lymphaticImmune = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-lymphatic-immune.json', import.meta.url), 'utf8',
)));
const skinThermoregulation = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-skin-thermoregulation.json', import.meta.url), 'utf8',
)));
const reproductiveMenstrualCycle = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-reproductive-menstrual-cycle.json', import.meta.url), 'utf8',
)));
const integrativeClinical = parseExam(JSON.parse(readFileSync(
  new URL('../src/content/exam-integrative-clinical.json', import.meta.url), 'utf8',
)));
const subjectExams = [
  exam, cardiorespiratory, renalEndocrine, neuromuscular, digestiveMetabolism,
  lymphaticImmune, skinThermoregulation, reproductiveMenstrualCycle, integrativeClinical,
];

const cumulative = createCumulativeExam(subjectExams);
const exams = [...subjectExams, cumulative];

test('the cumulative exam reuses validated questions across all nine source exams', () => {
  const included = new Set(cumulative.questions.map(question => question.id));
  assert.equal(included.size, 15);
  assert.ok(included.has('tibiofemoral-bones'));
  for (const subject of subjectExams) {
    assert.ok(subject.questions.some(question => included.has(question.id)), subject.id);
  }
});

test('each exam resumes and repairs its own attempt independently', () => {
  const stored = new Map(exams.map(item => [item.id, examCheckpoint(item, [])]));
  assert.equal(stored.size, exams.length);
  for (const item of exams) {
    const [first, ...rest] = item.questions;
    const wrong = first.choices.find(choice => choice.id !== first.correct)!;
    stored.set(item.id, examCheckpoint(item, [wrong.id]));
    assert.deepEqual(examProgress(item, stored.get(item.id)).responses, [wrong.id]);
    const responses = [wrong.id, ...rest.map(question => question.correct)];
    stored.set(item.id, examCheckpoint(item, responses, [first.id]));
  }
  for (const item of exams) {
    const result = examProgress(item, stored.get(item.id));
    assert.equal(result.score, item.questions.length - 1);
    assert.deepEqual(result.repaired, [item.questions[0].id]);
    assert.deepEqual(result.remaining, []);
  }
});

test('exam responses resume and repaired errors never change the initial score', () => {
  const first = exam.questions[0];
  const wrongAnswer = first.choices.find(choice => choice.id !== first.correct)!.id;
  const partial = examProgress(exam, examCheckpoint(exam, [wrongAnswer]));
  assert.deepEqual(partial.responses, [wrongAnswer]);
  assert.equal(partial.score, 0);
  const all = [wrongAnswer, ...exam.questions.slice(1).map(question => question.correct)];
  const complete = examProgress(exam, examCheckpoint(exam, all));
  assert.equal(complete.score, exam.questions.length - 1);
  assert.deepEqual(complete.remaining.map(item => item.id), [first.id]);
  const repaired = examProgress(exam, examCheckpoint(exam, all, [first.id, 'unknown']));
  assert.equal(repaired.score, complete.score);
  assert.equal(repaired.remaining.length, 0);
  assert.deepEqual(repaired.repaired, [first.id]);
});

test('invalid saved answers truncate the attempt, and unsourced questions are rejected', () => {
  assert.deepEqual(examProgress(exam, examCheckpoint(exam, ['unknown'])).responses, []);
  const altered = structuredClone(raw);
  altered.activities[0].sourceUrl = 'https://example.invalid/unlisted';
  assert.throws(() => parseExam(altered), /Invalid exam question/);
});

test('the tutor resolves every distractor to bilingual feedback and a matching verified source', () => {
  const questions = exams.flatMap(item => item.questions);
  const sourceQuestions = subjectExams.flatMap(item => item.questions);
  assert.equal(new Set(sourceQuestions.map(question => question.id)).size, sourceQuestions.length);
  for (const question of questions) {
    for (const choice of question.choices) {
      const explanation = explainExamError(question, choice.id);
      if (choice.id === question.correct) {
        assert.equal(explanation, undefined);
      } else {
        assert.ok(explanation);
        assert.equal(explanation.source.url, question.sourceUrl);
        assert.deepEqual(explanation.misconception, question.feedback?.[choice.id]);
        assert.ok(explanation.reasoning.en && explanation.reasoning.es);
      }
    }
  }
  const question = exam.questions[0];
  assert.equal(explainExamError({ ...question, sourceUrl: 'https://example.invalid/' }, 'sternum'), undefined);
  assert.equal(explainExamError(question, 'unknown'), undefined);
});

test('the report reconciles the original score and prioritizes only unresolved errors', () => {
  const wrong = new Set(['tibiofemoral-bones', 'avascular-epidermis', 'case-humid-heat-loss']);
  const responses = cumulative.questions.map(question =>
    wrong.has(question.id) ? question.choices.find(choice => choice.id !== question.correct)!.id : question.correct,
  );
  const progress = examProgress(cumulative, examCheckpoint(cumulative, responses));
  let report = buildExamReport(cumulative, progress);
  assert.equal(report.systems.length, 11);
  assert.equal(report.systems.reduce((total, system) => total + system.total, 0), responses.length);
  assert.equal(report.systems.reduce((total, system) => total + system.correct, 0), progress.score);
  assert.deepEqual(report.plan.map(system => system.id), ['integumentary', 'skeletal']);

  const repaired = examProgress(cumulative, examCheckpoint(cumulative, responses, ['avascular-epidermis']));
  report = buildExamReport(cumulative, repaired);
  assert.deepEqual(report.plan.map(system => system.id), ['skeletal', 'integumentary']);
  assert.deepEqual(report.plan.flatMap(system => system.pending.map(question => question.id)),
    ['tibiofemoral-bones', 'case-humid-heat-loss']);
  assert.equal(report.systems.find(system => system.id === 'integumentary')?.correct, 0);
  const finished = examProgress(cumulative, examCheckpoint(cumulative, responses, [...wrong]));
  assert.deepEqual(buildExamReport(cumulative, finished).plan, []);
});
