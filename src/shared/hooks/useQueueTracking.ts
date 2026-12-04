import { useMemo, useState } from 'react';
import { leave as leaveQueue } from '@shared/api/queue.service';
import { toActiveView, type ActiveQueueView } from './clientQueueView';
import { useClientQueues } from './useClientQueues';
import { messageFor } from './useFocusedData';

const POLL_INTERVAL_MS = 10_000;

export type QueueTrackingStatus =
  | 'loading'
  | 'error'
  | 'tracking'
  | 'left'
  | 'served'
  | 'canceled'
  | 'missing';

export interface QueueTrackingState {
  status: QueueTrackingStatus;
  queue: ActiveQueueView | null;
  error: string | null;
  reload: () => void;
  leave: () => Promise<void>;
  isLeaving: boolean;
  leaveError: string | null;
}

/** Acompanha a senha do cliente em uma fila, atualizando a cada 10 s. */
export function useQueueTracking(queueId: string): QueueTrackingState {
  const { status: loadStatus, data, error, reload } = useClientQueues({
    pollMs: POLL_INTERVAL_MS,
  });
  const [hasLeft, setHasLeft] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [leaveError, setLeaveError] = useState<string | null>(null);

  // A lista do cliente também traz senhas já finalizadas; GET /queues/{id} não as informa.
  const found = useMemo(
    () =>
      [...(data?.active ? [data.active] : []), ...(data?.others ?? [])].find(
        (item) => item.id === queueId,
      ) ?? null,
    [data, queueId],
  );
  const queue = useMemo(() => toActiveView(found), [found]);

  const resolveStatus = (): QueueTrackingStatus => {
    if (hasLeft) {
      return 'left';
    }
    if (loadStatus !== 'ready') {
      return loadStatus;
    }
    if (queue) {
      return 'tracking';
    }
    if (!found) {
      return 'missing';
    }
    return found.status === 'cancelada' ? 'canceled' : 'served';
  };

  const leave = async () => {
    if (isLeaving) {
      return;
    }
    setIsLeaving(true);
    setLeaveError(null);
    try {
      await leaveQueue(queueId);
      setHasLeft(true);
    } catch (reason) {
      setLeaveError(messageFor(reason, 'Não foi possível sair da fila. Tente novamente.'));
      reload();
    } finally {
      setIsLeaving(false);
    }
  };

  return { status: resolveStatus(), queue, error, reload, leave, isLeaving, leaveError };
}
