import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';
import { migrate } from '../src/core/database/migrations.ts';

function database() {
  const sqlite = new DatabaseSync(':memory:');
  const db = {
    execAsync: async (sql: string) => sqlite.exec(sql),
    async withExclusiveTransactionAsync(task: (tx: {
      execAsync: (sql: string) => Promise<void>;
      getFirstAsync: <T>(sql: string) => Promise<T | null>;
    }) => Promise<void>) {
      sqlite.exec('BEGIN EXCLUSIVE');
      try {
        await task({
          execAsync: db.execAsync,
          getFirstAsync: async <T,>(sql: string) => (sqlite.prepare(sql).get() ?? null) as T | null
        });
        sqlite.exec('COMMIT');
      } catch (error) {
        sqlite.exec('ROLLBACK');
        throw error;
      }
    }
  };
  return { sqlite, db };
}

test('creates the current schema on a fresh database and safely reruns', async () => {
  const { sqlite, db } = database();
  await migrate(db);
  await migrate(db);
  assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 4);
  assert.equal(sqlite.prepare('PRAGMA index_list(sessions)').all().some(index => index.name === 'sessions_by_day'), true);
  sqlite.close();
});

test('adopts a database from Phase 1 and preserves its progress', async () => {
  const { sqlite, db } = database();
  sqlite.exec(`
    CREATE TABLE settings (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
    CREATE TABLE checkpoint (id INTEGER PRIMARY KEY CHECK (id = 1), value TEXT NOT NULL);
    CREATE TABLE sessions (id TEXT PRIMARY KEY NOT NULL, kind TEXT NOT NULL, score INTEGER NOT NULL, day TEXT NOT NULL);
    INSERT INTO settings VALUES (1, '{"locale":"es"}');
    INSERT INTO checkpoint VALUES (1, '{"id":"open","step":2,"answers":["sternum"]}');
    INSERT INTO sessions VALUES ('done', 'lesson', 3, '2026-12-15');
  `);
  await migrate(db);
  assert.equal(sqlite.prepare('SELECT value FROM settings').get()?.value, '{"locale":"es"}');
  const active = sqlite.prepare('SELECT * FROM checkpoint').get();
  assert.equal(active?.value, '{"id":"open","step":2,"answers":["sternum"]}');
  assert.equal(active?.lesson_id, 'skeletal-orientation');
  assert.equal(active?.content_version, 1);
  assert.equal(sqlite.prepare('SELECT score FROM sessions WHERE id = ?').get('done')?.score, 3);
  assert.equal(sqlite.prepare('SELECT lesson_id FROM sessions WHERE id = ?').get('done')?.lesson_id, 'skeletal-orientation');
  sqlite.exec(`INSERT INTO checkpoint VALUES ('heart-orientation', 1, '{"id":"heart","step":1,"answers":["aorta"]}');`);
  sqlite.exec("DELETE FROM checkpoint WHERE lesson_id = 'heart-orientation' AND content_version = 1");
  assert.equal(sqlite.prepare('SELECT value FROM checkpoint').get()?.value, active?.value);
  sqlite.close();
});

test('rolls back schema and version when a later migration fails', async () => {
  const { sqlite, db } = database();
  sqlite.exec('CREATE TABLE checkpoint (id INTEGER PRIMARY KEY, value TEXT NOT NULL, content_version INTEGER);');
  await assert.rejects(migrate(db), /duplicate column name/);
  assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 0);
  assert.equal(sqlite.prepare('PRAGMA table_info(checkpoint)').all().some(row => row.name === 'lesson_id'), false);
  assert.equal(sqlite.prepare('PRAGMA table_info(settings)').all().length, 0);
  sqlite.close();
});

test('rejects a database written by a newer app version', async () => {
  const { sqlite, db } = database();
  sqlite.exec('PRAGMA user_version = 99;');
  await assert.rejects(migrate(db), /newer version/);
  assert.equal(sqlite.prepare('PRAGMA user_version').get()?.user_version, 99);
  sqlite.close();
});
