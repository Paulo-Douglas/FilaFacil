import { saveNotification } from '@shared/storage/notifications';
import { showLocalNotification } from './localNotifications';

/** Grava no histórico do usuário e exibe no aparelho; uma falha não impede a outra etapa. */
export async function notify(userId: string, title: string, body: string): Promise<void> {
  const [saved, shown] = await Promise.allSettled([
    saveNotification({ userId, title, body }),
    showLocalNotification(title, body),
  ]);
  const failed = [saved, shown].find((result) => result.status === 'rejected');
  if (failed?.status === 'rejected') {
    throw failed.reason;
  }
}
