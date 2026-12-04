import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  callNext,
  close,
  getById,
  listTickets,
  regenerateCode,
} from '@shared/api/queue.service';
import type { QueueTicket } from '@shared/api/types';
import { toSummary, type QueueSummaryView } from './responsibleQueueView';
import { messageFor, useFocusedData, type LoadStatus } from './useFocusedData';

const POLL_INTERVAL_MS = 10_000;

type ManageAction = 'next' | 'close' | 'code';

export interface TicketView {
  id: string;
  code: string;
  clientName: string;
  isServing: boolean;
  timeLabel?: string;
}

export interface ManageQueueState {
  status: LoadStatus;
  summary: QueueSummaryView | null;
  /** Código que os clientes digitam para entrar. */
  code: string | null;
  tickets: TicketView[];
  isOpen: boolean;
  canCallNext: boolean;
  /** Só resta concluir o atendimento em curso. */
  isLastService: boolean;
  isBusy: boolean;
  pendingAction: ManageAction | null;
  error: string | null;
  reload: () => void;
  callNext: () => Promise<void>;
  close: () => Promise<void>;
  regenerateCode: () => Promise<void>;
}

function formatWaiting(createdAt: string): string {
  const minutes = Math.floor((Date.now() - new Date(createdAt).getTime()) / 60_000);
  if (minutes < 1) {
    return 'Entrou agora';
  }
  return minutes < 60
    ? `Aguarda há ${minutes} min`
    : `Aguarda há ${Math.floor(minutes / 60)} h`;
}

function toTicketView(ticket: QueueTicket): TicketView {
  const isServing = ticket.status === 'em_atendimento';
  return {
    id: ticket.id,
    code: ticket.code,
    clientName: ticket.clientName,
    isServing,
    timeLabel: isServing ? undefined : formatWaiting(ticket.createdAt),
  };
}

/** Senhas e código de uma fila do responsável, com as ações de chamar, trocar o código e encerrar. */
export function useManageQueue(queueId: string): ManageQueueState {
  const load = useCallback(async () => {
    const [queue, tickets] = await Promise.all([getById(queueId), listTickets(queueId)]);
    return { queue, tickets };
  }, [queueId]);

  const { status, data, error, reload } = useFocusedData(
    load,
    'Não foi possível carregar a fila. Verifique sua conexão e tente de novo.',
    { pollMs: POLL_INTERVAL_MS },
  );
  const [pendingAction, setPendingAction] = useState<ManageAction | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  // Dados anteriores à última ação: bloqueiam nova chamada para não pular alguém com a lista velha.
  const [staleData, setStaleData] = useState<typeof data>(null);
  const latestData = useRef(data);

  useEffect(() => {
    latestData.current = data;
  }, [data]);

  const run = async (
    action: ManageAction,
    execute: (id: string) => Promise<unknown>,
    fallback: string,
  ) => {
    if (pendingAction !== null) {
      return;
    }
    setPendingAction(action);
    setActionError(null);
    try {
      await execute(queueId);
    } catch (reason) {
      setActionError(messageFor(reason, fallback));
    } finally {
      // Mesmo com erro (ex.: tempo esgotado), a ação pode ter sido registrada.
      setStaleData(latestData.current);
      setPendingAction(null);
      reload();
    }
  };

  const summary = useMemo(() => (data ? toSummary(data.queue) : null), [data]);
  const tickets = useMemo(
    () =>
      (data?.tickets ?? [])
        .map(toTicketView)
        .sort((first, second) => Number(second.isServing) - Number(first.isServing)),
    [data],
  );
  const isBusy = pendingAction !== null || (data !== null && staleData === data);

  return {
    status,
    summary,
    code: data?.queue.code ?? null,
    tickets,
    isOpen: data?.queue.status === 'aberta',
    canCallNext: tickets.length > 0 && !isBusy,
    isLastService: tickets.length === 1 && tickets[0].isServing,
    isBusy,
    pendingAction,
    error: actionError ?? error,
    reload,
    callNext: () =>
      run('next', callNext, 'Não foi possível chamar o próximo. Tente novamente.'),
    close: () => run('close', close, 'Não foi possível encerrar a fila. Tente novamente.'),
    regenerateCode: () =>
      run('code', regenerateCode, 'Não foi possível gerar um novo código. Tente novamente.'),
  };
}
