import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

const DATABASE_NAME = 'filafacil.db';

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS queue_cache (
    key TEXT PRIMARY KEY,
    payload TEXT,
    saved_at TEXT
  );
  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT,
    title TEXT,
    body TEXT,
    created_at TEXT,
    read INTEGER DEFAULT 0
  );
`;

let opening: Promise<SQLiteDatabase> | null = null;

async function openDatabase(): Promise<SQLiteDatabase> {
  const database = await openDatabaseAsync(DATABASE_NAME);
  await database.execAsync(SCHEMA);
  return database;
}

/** Banco local único do app, com as tabelas já criadas. */
export function getDatabase(): Promise<SQLiteDatabase> {
  if (!opening) {
    opening = openDatabase().catch((error: unknown) => {
      // Permite nova tentativa na próxima chamada.
      opening = null;
      throw error;
    });
  }
  return opening;
}
