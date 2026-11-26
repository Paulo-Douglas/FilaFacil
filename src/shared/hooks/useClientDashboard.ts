import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '@shared/api/client';
import { listForClient } from '@shared/api/queue.service';
import type { ClientQueue } from '@shared/api/types';
import type { QueueListItemStatus } from '@shared/components/QueueListItem';
import { useSession } from './useSession';

export type DashboardStatus = 'loading' | 'ready' | 'error';

interface ActiveQueueView {
  id: string;
  establishmentName: string;
  serviceType: string;
  ticket: string;
  positionLabel: string;
  minutesLabel: string;
  peopleAheadLabel: string;
}

interface OtherQueueView {
  id: string;
  establishmentName: string;
  serviceType: string;
  ticket: string;
  status: QueueListItemStatus;
  timeLabel: string;
}

interface LoadedData {
  active: ActiveQueueView | null;
  others: OtherQueueView[];
}

export interface ClientDashboard extends LoadedData {
  status: DashboardStatus;
  greetingName: string;
  error: string | null;
  reload: () => void;
}

function formatPosition(position: number): string {
  return `${position}º`;
}

function formatMinutes(minutes: number): string {
  return `≈${minutes} min`;
}

function formatPeopleAhead(count: number): string {
  return count === 1 ? '1 pessoa antes de você' : `${count} pessoas antes de você`;
}

function formatTimeLabel(queue: ClientQueue): string {
  const reference = new Date(queue.closedAt ?? queue.updatedAt);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const time = `${String(reference.getHours()).padStart(2, '0')}:${String(reference.getMinutes()).padStart(2, '0')}`;

  if (reference.toDateString() === now.toDateString()) {
    return `Hoje, ${time}`;
  }
  if (reference.toDateString() === yesterday.toDateString()) {
    return `Ontem, ${time}`;
  }
  return `${String(reference.getDate()).padStart(2, '0')}/${String(reference.getMonth() + 1).padStart(2, '0')}, ${time}`;
}

function toActiveView(queue: ClientQueue | null): ActiveQueueView | null {
  if (!queue || !queue.ticket || queue.position === null || queue.estimatedMinutes === null || queue.peopleAhead === null) {
    return null;
  }
  return {
    id: queue.id,
    establishmentName: queue.establishmentName,
    serviceType: queue.serviceType,
    ticket: queue.ticket,
    positionLabel: formatPosition(queue.position),
    minutesLabel: formatMinutes(queue.estimatedMinutes),
    peopleAheadLabel: formatPeopleAhead(queue.peopleAhead),
  };
}

function toOtherView(queue: ClientQueue): OtherQueueView {
  return {
    id: queue.id,
    establishmentName: queue.establishmentName,
    serviceType: queue.serviceType,
    ticket: queue.ticket ?? '—',
    status: queue.status,
    timeLabel: formatTimeLabel(queue),
  };
}

function messageFor(error: unknown): string {
  return error instanceof ApiError
    ? error.message
    : 'Não foi possível carregar suas filas. Verifique sua conexão e tente de novo.';
}

/** Carrega a fila ativa e as demais filas do cliente a partir do service. */
export function useClientDashboard(): ClientDashboard {
  const { user } = useSession();
  const userId = user?.id ?? null;
  const [status, setStatus] = useState<DashboardStatus>('loading');
  const [data, setData] = useState<LoadedData>({ active: null, others: [] });
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;

    if (!userId) {
      setStatus('error');
      setError('Não foi possível identificar seu perfil. Entre novamente.');
      return;
    }

    setStatus('loading');
    setError(null);
    listForClient(userId)
      .then((queues) => {
        if (!isActive) {
          return;
        }
        setData({
          active: toActiveView(queues.active),
          others: queues.others.map(toOtherView),
        });
        setStatus('ready');
      })
      .catch((reason: unknown) => {
        if (!isActive) {
          return;
        }
        setData({ active: null, others: [] });
        setError(messageFor(reason));
        setStatus('error');
      });

    return () => {
      isActive = false;
    };
  }, [userId, attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return {
    status,
    greetingName: user?.name.trim().split(/\s+/)[0] ?? '',
    active: data.active,
    others: data.others,
    error,
    reload,
  };
}
