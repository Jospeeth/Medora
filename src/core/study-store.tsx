import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import { Appearance, AppState, useColorScheme } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { dayKey, initialPreferences, summarize, type Checkpoint, type Preferences, type Session } from './progress';
import { strings } from './localization/strings';
import { palettes } from '@/shared/theme';

import { migrate } from './database/migrations';
import { practiceExams } from '@/content/exam-catalog';
import { learningPilots } from '@/content/learning-catalog';
import { lessons, validateLessons, type Lesson } from '@/content/lessons';

type StudyContext = {
  ready: boolean;
  failed: boolean;
  retry: () => void;
  preferences: Preferences;
  onboarded: boolean;
  savePreferences: (value: Preferences) => Promise<void>;
  checkpoints: Partial<Record<string, Checkpoint>>;
  sessions: readonly Session[];
  saveCheckpoint: (lesson: Pick<Lesson, 'id' | 'version'>, value: Checkpoint) => Promise<void>;
  complete: (lesson: Lesson, id: string, kind: Session['kind'], score: number, answers: readonly string[]) => Promise<void>;
  stats: ReturnType<typeof summarize>;
  dark: boolean;
  colors: (typeof palettes)['light'] | (typeof palettes)['dark'];
  t: (typeof strings)['en'];
};

const estimatedMinutes = Object.fromEntries(lessons.map(lesson => [lesson.id, lesson.minutes]));

const checkpointVersions = new Map(
  [...lessons, ...learningPilots, ...practiceExams.map(({ exam }) => exam)].map(lesson => [lesson.id, lesson.version])
);

const Context = createContext<StudyContext | null>(null);

export function StudyProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const scheme = useColorScheme();
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saved, setSaved] = useState<Preferences | null>(null);
  const [checkpoints, setCheckpoints] = useState<Partial<Record<string, Checkpoint>>>({});
  const [sessions, setSessions] = useState<Session[]>([]);
  const [today, setToday] = useState(dayKey);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        validateLessons();
        await migrate(db);
        const settings = await db.getFirstAsync<{ value: string }>('SELECT value FROM settings WHERE id = 1');
        const savedCheckpoints = await db.getAllAsync<{ lesson_id: string; content_version: number; value: string }>(
          'SELECT lesson_id, content_version, value FROM checkpoint'
        );
        const history = await db.getAllAsync<Session>('SELECT id, kind, score, day, lesson_id FROM sessions');
        if (!active) return;
        setSaved(settings ? JSON.parse(settings.value) as Preferences : null);
        setCheckpoints(Object.fromEntries(savedCheckpoints
          .filter(row => checkpointVersions.get(row.lesson_id) === row.content_version)
          .map(row => [row.lesson_id, JSON.parse(row.value) as Checkpoint])));
        setSessions(history);
        setReady(true);
      } catch {
        if (active) setFailed(true);
      }
    }
    void load();
    return () => { active = false; };
  }, [attempt, db]);

  useEffect(() => {
    const refresh = () => setToday(dayKey());
    const subscription = AppState.addEventListener('change', refresh);
    const timer = setInterval(refresh, 60_000);
    return () => { subscription.remove(); clearInterval(timer); };
  }, []);

  async function savePreferences(value: Preferences) {
    await db.runAsync('INSERT OR REPLACE INTO settings (id, value) VALUES (1, ?)', JSON.stringify(value));
    setSaved(value);
  }

  async function saveCheckpoint(lesson: Pick<Lesson, 'id' | 'version'>, value: Checkpoint) {
    await db.runAsync(
      'INSERT OR REPLACE INTO checkpoint (lesson_id, content_version, value) VALUES (?, ?, ?)',
      lesson.id, lesson.version, JSON.stringify(value)
    );
    setCheckpoints(current => ({ ...current, [lesson.id]: value }));
  }

  async function complete(lesson: Lesson, id: string, kind: Session['kind'], score: number, answers: readonly string[]) {
    const day = dayKey();
    await db.withExclusiveTransactionAsync(async transaction => {
      await transaction.runAsync(
        'INSERT OR IGNORE INTO sessions (id, kind, score, day, lesson_id, content_version, answers) VALUES (?, ?, ?, ?, ?, ?, ?)',
        id, kind, score, day, lesson.id, lesson.version, JSON.stringify(answers)
      );
      if (kind === 'lesson') await transaction.runAsync("DELETE FROM checkpoint WHERE lesson_id = ? AND content_version = ? AND json_extract(value, '$.id') = ?", lesson.id, lesson.version, id);
    });
    setToday(day);
    setSessions(history => history.some(session => session.id === id) ? history : [...history, { id, kind, score, day, lesson_id: lesson.id }]);
    if (kind === 'lesson') setCheckpoints(current => current[lesson.id]?.id === id ? { ...current, [lesson.id]: undefined } : current);
  }

  const preferences = saved ?? initialPreferences;
  useEffect(() => {
    Appearance.setColorScheme(preferences.appearance === 'system' ? 'auto' : preferences.appearance);
  }, [preferences.appearance]);
  const dark = preferences.appearance === 'dark' || (preferences.appearance === 'system' && scheme === 'dark');
  return <Context value={{
    ready, failed, retry: () => { setFailed(false); setAttempt(value => value + 1); },
    preferences, onboarded: saved !== null, savePreferences, checkpoints, sessions, saveCheckpoint, complete,
    stats: summarize(sessions, new Date(today + 'T12:00:00'), estimatedMinutes), dark,
    colors: palettes[dark ? 'dark' : 'light'], t: strings[preferences.locale]
  }}>{children}</Context>;
}

export function useStudy() {
  const value = use(Context);
  if (!value) throw new Error('StudyProvider is required');
  return value;
}
