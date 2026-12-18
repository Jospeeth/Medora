import type { Locale } from './localization/strings';

export const levels = ['premed', 'preclinical', 'clinical'] as const;
export const interests = ['anatomy', 'physiology', 'biochemistry', 'pathology'] as const;
export const goals = ['foundation', 'recall', 'exams'] as const;
export const durations = [5, 10, 15, 20] as const;
export const appearances = ['system', 'light', 'dark'] as const;

export type Preferences = {
  locale: Locale;
  appearance: (typeof appearances)[number];
  level: (typeof levels)[number];
  interests: (typeof interests)[number][];
  goal: (typeof goals)[number];
  minutes: (typeof durations)[number];
  exam: string;
};

export const initialPreferences: Preferences = {
  locale: 'en', appearance: 'system', level: 'preclinical',
  interests: ['anatomy'], goal: 'foundation', minutes: 5, exam: ''
};

export type Session = { id: string; kind: 'lesson' | 'practice'; score: number; day: string; lesson_id?: string };
export type Checkpoint = { id: string; step: number; answers: string[] };
export const lessonMinutes = 4;

export function dayKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

export function validDate(value: string) {
  if (value === '') return true;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T12:00:00Z');
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function summarize(sessions: readonly Session[], now = new Date(), durationsByLesson: Readonly<Record<string, number>> = {}) {
  const today = dayKey(now);
  const days = new Set(sessions.map(session => session.day));
  const cursor = new Date(now);
  cursor.setHours(12, 0, 0, 0);
  if (!days.has(today)) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  const completed = new Set<string>();
  const bestByLesson = new Map<string, number>();
  for (const session of sessions) {
    const lesson = session.lesson_id ?? 'skeletal-orientation';
    if (session.kind === 'lesson') completed.add(lesson);
    bestByLesson.set(lesson, Math.max(bestByLesson.get(lesson) ?? 0, session.score));
  }
  const best = Math.max(0, ...bestByLesson.values());
  const xp = 20 * completed.size + 5 * [...bestByLesson.values()].reduce((sum, score) => sum + score, 0);
  const minutes = sessions
    .filter(session => session.day === today)
    .reduce((total, session) => total + (session.kind === 'lesson' ? durationsByLesson[session.lesson_id ?? ''] ?? lessonMinutes : 2), 0);
  return { streak, lesson: completed.size > 0, xp, minutes, best };
}

export function examDays(exam: string, now = new Date()) {
  if (!exam || !validDate(exam)) return undefined;
  const days = (Date.parse(exam) - Date.parse(dayKey(now))) / 86_400_000;
  return days >= 0 ? days : undefined;
}
