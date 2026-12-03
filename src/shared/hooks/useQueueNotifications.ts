import { useEffect } from 'react';
import { listForClient } from '@shared/api/queue.service';
import { requestNotificationPermission } from '@shared/notifications/localNotifications';
import { notify } from '@shared/notifications/notify';
import { compareQueues, type QueueSnapshot } from '@shared/notifications/queueEvents';
import { readFromCache, saveToCache } from '@shared/storage/queueCache';
import { useSession } from './useSession';

const POLL_INTERVAL_MS = 10_000;

/** Acompanha as filas do cliente autenticado e avisa quando a vez se aproxima. */
export function useQueueNotifications(): void {
  const { user, role } = useSession();
  const userId = role === 'cliente' ? (user?.id ?? null) : null;

  useEffect(() => {
    if (!userId) {
      return;
    }
    // O estado fica salvo para não repetir avisos quando o app é reaberto.
    const snapshotKey = `queue-notifications:${userId}`;
    let isActive = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let snapshot: QueueSnapshot | null = null;

    const poll = async () => {
      try {
        const queues = await listForClient(userId);
        if (!isActive) {
          return;
        }
        const result = compareQueues(snapshot, queues);
        snapshot = result.snapshot;
        await saveToCache(snapshotKey, { data: snapshot, savedAt: new Date().toISOString() });
        for (const event of result.events) {
          await notify(userId, event.title, event.body).catch(() => undefined);
        }
      } catch {
        // Sem conexão, as telas mostram o erro; aqui basta tentar no próximo ciclo.
      }
      if (isActive) {
        timer = setTimeout(() => void poll(), POLL_INTERVAL_MS);
      }
    };

    const start = async () => {
      snapshot = (await readFromCache<QueueSnapshot>(snapshotKey))?.data ?? null;
      if (isActive) {
        void poll();
      }
    };

    // Sem permissão, os avisos ainda entram no histórico.
    requestNotificationPermission().catch(() => undefined);
    void start();

    return () => {
      isActive = false;
      clearTimeout(timer);
    };
  }, [userId]);
}
