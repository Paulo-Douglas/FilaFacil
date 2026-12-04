import { useCallback, useMemo, useState } from 'react';
import { join, list } from '@shared/api/queue.service';
import type { Queue } from '@shared/api/types';
import { formatMinutes } from './clientQueueView';
import { messageFor, useFocusedData, type LoadStatus } from './useFocusedData';

export interface OpenQueueView {
  id: string;
  name: string;
  establishmentName: string;
  serviceType: string;
  /** Preenchida quando o cliente já está nesta fila. */
  ticket: string | null;
  waitingLabel: string;
  timeLabel: string;
}

export interface JoinedQueueView {
  id: string;
  name: string;
  establishmentName: string;
  ticket: string | null;
}

export interface JoinQueueState {
  status: LoadStatus;
  queues: OpenQueueView[];
  error: string | null;
  reload: () => void;
  selected: OpenQueueView | null;
  select: (queue: OpenQueueView) => void;
  cancel: () => void;
  confirm: () => Promise<void>;
  isJoining: boolean;
  joinError: string | null;
  joined: JoinedQueueView | null;
}

function toView(queue: Queue): OpenQueueView {
  return {
    id: queue.id,
    name: queue.name,
    establishmentName: queue.establishmentName,
    serviceType: queue.serviceType,
    ticket: queue.ticket,
    waitingLabel: `${queue.waitingCount} aguardando`,
    timeLabel: formatMinutes(queue.estimatedMinutes ?? queue.waitingCount * queue.averageMinutes),
  };
}

/** Lista as filas abertas e conduz a entrada em uma delas. */
export function useJoinQueue(): JoinQueueState {
  const { status, data, error, reload } = useFocusedData(
    list,
    'Não foi possível carregar as filas. Verifique sua conexão e tente de novo.',
  );
  const [selected, setSelected] = useState<OpenQueueView | null>(null);
  const [isJoining, setIsJoining] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  const [joined, setJoined] = useState<JoinedQueueView | null>(null);

  const queues = useMemo(
    () => (data ?? []).filter((queue) => queue.status === 'aberta').map(toView),
    [data],
  );

  const select = useCallback((queue: OpenQueueView) => {
    setJoinError(null);
    setSelected(queue);
  }, []);

  const cancel = useCallback(() => setSelected(null), []);

  const confirm = async () => {
    if (!selected || isJoining) {
      return;
    }
    setIsJoining(true);
    setJoinError(null);
    try {
      const queue = await join(selected.id);
      setJoined({
        id: queue.id,
        name: queue.name,
        establishmentName: queue.establishmentName,
        ticket: queue.ticket,
      });
    } catch (reason) {
      setJoinError(messageFor(reason, 'Não foi possível entrar na fila. Tente novamente.'));
      // A fila pode ter sido encerrada ou a entrada pode ter sido registrada: busca o estado atual.
      reload();
    } finally {
      setSelected(null);
      setIsJoining(false);
    }
  };

  return {
    status,
    queues,
    error,
    reload,
    selected,
    select,
    cancel,
    confirm,
    isJoining,
    joinError,
    joined,
  };
}
