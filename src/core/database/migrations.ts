import type { SQLiteDatabase } from 'expo-sqlite';

const migrations = [
  // Phase 1 databases already have these tables and report user_version = 0.
  `
    CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS checkpoint (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY NOT NULL, kind TEXT NOT NULL, score INTEGER NOT NULL, day TEXT NOT NULL
    );
  `,
  `
    ALTER TABLE checkpoint ADD COLUMN lesson_id TEXT NOT NULL DEFAULT 'skeletal-orientation';
    ALTER TABLE checkpoint ADD COLUMN content_version INTEGER NOT NULL DEFAULT 1 CHECK (content_version > 0);
    CREATE INDEX sessions_by_day ON sessions (day);
  `,
  `
    ALTER TABLE checkpoint RENAME TO legacy_checkpoint;
    CREATE TABLE checkpoint (
      lesson_id TEXT NOT NULL, content_version INTEGER NOT NULL CHECK (content_version > 0), value TEXT NOT NULL,
      PRIMARY KEY (lesson_id, content_version)
    );
    INSERT INTO checkpoint (lesson_id, content_version, value)
      SELECT lesson_id, content_version, value FROM legacy_checkpoint;
    DROP TABLE legacy_checkpoint;
    ALTER TABLE sessions ADD COLUMN lesson_id TEXT NOT NULL DEFAULT 'skeletal-orientation';
    ALTER TABLE sessions ADD COLUMN content_version INTEGER CHECK (content_version > 0);
    ALTER TABLE sessions ADD COLUMN answers TEXT;
    CREATE INDEX sessions_by_lesson ON sessions (lesson_id);
  `,
  `
    CREATE TABLE memory_cards (
      card_id TEXT PRIMARY KEY NOT NULL,
      due_at INTEGER NOT NULL,
      revision INTEGER NOT NULL CHECK (revision > 0),
      state TEXT NOT NULL
    );
    CREATE INDEX memory_cards_due ON memory_cards (due_at);
    CREATE TABLE memory_reviews (
      card_id TEXT NOT NULL,
      revision INTEGER NOT NULL,
      reviewed_at INTEGER NOT NULL,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 4),
      due_at INTEGER NOT NULL,
      algorithm TEXT NOT NULL,
      PRIMARY KEY (card_id, revision)
    );
    CREATE TABLE memory_error_repairs (
      lesson_id TEXT NOT NULL,
      content_version INTEGER NOT NULL,
      question_id TEXT NOT NULL,
      source_session_id TEXT NOT NULL,
      repaired_at INTEGER NOT NULL,
      PRIMARY KEY (lesson_id, content_version, question_id)
    );
  `,
  `CREATE TABLE learn_search_history (key TEXT PRIMARY KEY NOT NULL, query TEXT NOT NULL, used_at INTEGER NOT NULL);`
];

type MigrationDb = Pick<SQLiteDatabase, 'execAsync' | 'withExclusiveTransactionAsync'>;

export async function migrate(db: MigrationDb) {
  await db.execAsync('PRAGMA journal_mode = WAL;');
  await db.withExclusiveTransactionAsync(async tx => {
    const result = await tx.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
    const version = result?.user_version ?? 0;
    if (version > migrations.length) throw new Error('Database requires a newer version of Medora.');

    for (const [index, sql] of migrations.entries()) {
      if (index < version) continue;
      await tx.execAsync(sql);
      await tx.execAsync(`PRAGMA user_version = ${index + 1};`);
    }
  });
}
