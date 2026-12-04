import { getDatabase } from './database';

export interface StoredNotification {
  id: number;
  title: string;
  body: string;
  /** Data ISO (UTC). */
  createdAt: string;
  isRead: boolean;
}

interface NewNotification {
  userId: string;
  title: string;
  body: string;
}

interface NotificationRow {
  id: number;
  title: string;
  body: string;
  created_at: string;
  read: number;
}

export async function saveNotification({ userId, title, body }: NewNotification): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    'INSERT INTO notifications (user_id, title, body, created_at) VALUES (?, ?, ?, ?)',
    [userId, title, body, new Date().toISOString()],
  );
}

/** Notificações do usuário, das mais recentes para as mais antigas. */
export async function listNotifications(userId: string): Promise<StoredNotification[]> {
  const database = await getDatabase();
  const rows = await database.getAllAsync<NotificationRow>(
    'SELECT id, title, body, created_at, read FROM notifications WHERE user_id = ? ORDER BY id DESC',
    [userId],
  );
  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    body: row.body,
    createdAt: row.created_at,
    isRead: row.read === 1,
  }));
}

export async function markNotificationsAsRead(userId: string): Promise<void> {
  const database = await getDatabase();
  await database.runAsync('UPDATE notifications SET read = 1 WHERE user_id = ? AND read = 0', [
    userId,
  ]);
}
