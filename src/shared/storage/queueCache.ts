import { getDatabase } from './database';

export interface CachedData<T> {
  data: T;
  /** Data ISO (UTC) da última resposta da API. */
  savedAt: string;
}

interface CacheRow {
  payload: string;
  saved_at: string;
}

/** O cache é auxiliar: uma falha ao gravar não pode afetar a tela. */
export async function saveToCache<T>(key: string, { data, savedAt }: CachedData<T>): Promise<void> {
  try {
    const database = await getDatabase();
    await database.runAsync(
      'INSERT OR REPLACE INTO queue_cache (key, payload, saved_at) VALUES (?, ?, ?)',
      [key, JSON.stringify(data), savedAt],
    );
  } catch {
    // Sem cache, a tela segue com os dados da API.
  }
}

/** `T` deve ser o mesmo tipo gravado com esta chave. */
export async function readFromCache<T>(key: string): Promise<CachedData<T> | null> {
  try {
    const database = await getDatabase();
    const row = await database.getFirstAsync<CacheRow>(
      'SELECT payload, saved_at FROM queue_cache WHERE key = ?',
      [key],
    );
    return row ? { data: JSON.parse(row.payload) as T, savedAt: row.saved_at } : null;
  } catch {
    return null;
  }
}
