// JSON contract and evaluation. This module has no native dependencies.
export type Copy = { en: string; es: string };
type Choice = { id: string; label: Copy };
type Step = { id: string; prompt: Copy; context?: Copy; next?: string };
type Quiz = { choices: Choice[]; correct: string; explanation: Copy; feedback?: Record<string, Copy> };
export type Activity = Step & (
  | ({ kind: 'choice' } & Quiz)
  | ({ kind: 'anatomy'; model: 'heart'; target: string; clue?: Copy } & Quiz)
  | ({ kind: 'laboratory'; findings: { label: Copy; value: Copy }[] } & Quiz)
  | ({ kind: 'decision'; finding: Copy; branches: Record<string, string | null>; feedback: Record<string, Copy> } & Quiz)
  | { kind: 'hotspot'; image: 'skeleton'; markers: Choice[]; correct: string; explanation: Copy }
  | { kind: 'matching' | 'drag'; items: Choice[]; targets: Choice[]; pairs: Record<string, string>; explanation: Copy }
  | { kind: 'flashcard'; back: Copy }
);

export type LearningLesson = {
  id: string; version: number; title: Copy; specialty: string; simulated: boolean;
  status: 'PENDING_MEDICAL_REVIEW' | 'APPROVED' | 'PUBLISHED';
  sourceUrls: string[]; origin: string; attribution?: string; start: string; activities: Activity[];
};
export function reviewId(lesson: LearningLesson, activity: Extract<Activity, { kind: 'flashcard' }>) {
  return `learning/${lesson.id}/${lesson.version}/${activity.id}`;
}
export type Response = string | Record<string, string>;
export type Attempt = { response: Response; correct: boolean; feedback: Copy; next?: string };

export function evaluate(activity: Activity, response: Response): Attempt | undefined {
  if (activity.kind === 'flashcard') return undefined;
  if ('pairs' in activity) {
    if (typeof response === 'string' || Object.keys(response).length !== activity.items.length
      || !activity.items.every(item => activity.targets.some(target => target.id === response[item.id]))) return undefined;
    return { response, correct: activity.items.every(item => response[item.id] === activity.pairs[item.id]),
      feedback: activity.explanation, next: activity.next };
  }
  const choices = 'markers' in activity ? activity.markers : activity.choices;
  if (typeof response !== 'string' || !choices.some(choice => choice.id === response)) return undefined;
  return { response, correct: response === activity.correct,
    feedback: ('feedback' in activity ? activity.feedback?.[response] : undefined) ?? activity.explanation,
    next: activity.kind === 'decision' ? activity.branches[response] ?? undefined : activity.next };
}

export function parseLesson(input: unknown): LearningLesson {
  if (!record(input) || !id(input.id) || !Number.isSafeInteger(input.version) || Number(input.version) < 1
    || (input.attribution !== undefined && !nonempty(input.attribution))
    || !copy(input.title) || !nonempty(input.specialty) || !nonempty(input.origin) || typeof input.simulated !== 'boolean'
    || !['PENDING_MEDICAL_REVIEW', 'APPROVED', 'PUBLISHED'].includes(String(input.status))
    || !Array.isArray(input.sourceUrls) || !input.sourceUrls.length || !input.sourceUrls.every(url => typeof url === 'string' && /^https:\/\/[^\s]+$/.test(url))
    || !id(input.start) || !Array.isArray(input.activities) || !input.activities.length || !input.activities.every(validActivity)) {
    throw new Error('Invalid learning lesson');
  }
  const lesson = input as LearningLesson;
  const byId = new Map(lesson.activities.map(activity => [activity.id, activity]));
  const active = new Set<string>();
  const visited = new Set<string>();
  function visit(key: string) {
    const activity = byId.get(key);
    if (!activity || active.has(key)) throw new Error(`Invalid lesson path: ${lesson.id}/${key}`);
    if (visited.has(key)) return;
    active.add(key);
    const links = activity.kind === 'decision' ? Object.values(activity.branches) : [activity.next];
    for (const link of links) if (link) visit(link);
    active.delete(key);
    visited.add(key);
  }
  visit(lesson.start);
  if (byId.size !== lesson.activities.length || visited.size !== byId.size) throw new Error(`Invalid activity IDs: ${lesson.id}`);
  return lesson;
}

function record(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}
function nonempty(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}
function id(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(value) && !Object.hasOwn(Object.prototype, value);
}
function copy(value: unknown): value is Copy {
  return record(value) && nonempty(value.en) && nonempty(value.es);
}
function choices(value: unknown): value is Choice[] {
  return Array.isArray(value) && value.length >= 2
    && value.every(item => record(item) && id(item.id) && copy(item.label))
    && new Set(value.map(item => item.id)).size === value.length;
}
function validActivity(value: unknown): boolean {
  if (!record(value) || !id(value.id) || !copy(value.prompt) || (value.next !== undefined && !id(value.next))) return false;
  if (value.context !== undefined && !copy(value.context)) return false;
  if (value.kind === 'flashcard') return copy(value.back);
  if (!copy(value.explanation)) return false;
  if (value.kind === 'matching' || value.kind === 'drag') {
    const { items, targets, pairs } = value;
    return choices(items) && choices(targets) && record(pairs) && Object.keys(pairs).length === items.length
      && items.every(item => targets.some(target => target.id === pairs[item.id]));
  }
  const options = value.kind === 'hotspot' ? value.markers : value.choices;
  if (!choices(options) || !options.some(option => option.id === value.correct)) return false;
  if (value.feedback !== undefined) {
    const { feedback } = value;
    if (!record(feedback) || Object.keys(feedback).length !== options.length
      || !options.every(option => Object.hasOwn(feedback, option.id) && copy(feedback[option.id]))) return false;
  }
  switch (value.kind) {
    case 'choice': return true;
    case 'hotspot': return value.image === 'skeleton';
    case 'anatomy': return value.model === 'heart' && id(value.target) && (value.clue === undefined || copy(value.clue));
    case 'laboratory': return Array.isArray(value.findings) && value.findings.length > 0
      && value.findings.every(row => record(row) && copy(row.label) && copy(row.value));
    case 'decision': {
      const { branches } = value;
      return value.next === undefined && copy(value.finding) && record(branches) && value.feedback !== undefined
        && Object.keys(branches).length === options.length
        && options.every(option => Object.hasOwn(branches, option.id)
          && (branches[option.id] === null || id(branches[option.id])));
    }
    default: return false;
  }
}
