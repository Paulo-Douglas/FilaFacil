import { saveNotification } from '@shared/storage/notifications';
import { logNotificationError, showLocalNotification } from './localNotifications';
import { runStep } from './stepError';

/** Grava no histórico do usuário e exibe no aparelho; uma falha não impede a outra etapa. */
export async function notify(userId: string, title: string, body: string): Promise<void> {
  const [saved, shown] = await Promise.allSettled([
    runStep('SQLite (histórico)', () => saveNotification({ userId, title, body })),
    showLocalNotification(title, body),
  ]);
  const failures = [saved, shown].flatMap((result) =>
    result.status === 'rejected' ? [result.reason as unknown] : [],
  );
  // As duas etapas podem falhar; só a primeira é propagada, então as demais são registradas aqui.
  for (const failure of failures.slice(1)) {
    await logNotificationError(failure);
  }
  if (failures.length > 0) {
    throw failures[0];
  }
}
