import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '@shared/api/client';
import { getByOwner } from '@shared/api/establishment.service';
import { listForOwner } from '@shared/api/queue.service';
import type { Queue, QueueStatus } from '@shared/api/types';
import type { BadgeVariant } from '@shared/components/Badge';
import type { QueueListItemStatus } from '@shared/components/QueueListItem';
import type { DashboardStatus } from './useClientDashboard';
import { useSession } from './useSession';

interface SummaryView {
  id: string;
  name: string;
  location: string;
  badgeLabel: string;
  badgeVariant: BadgeVariant;
  waitingValue: string;
  waitingLabel: string;
  averageValue: string;
  averageLabel: string;
  hasWaiting: boolean;
}

interface RecentQueueView {
  id: string;
  name: string;
  type: string;
  status: QueueListItemStatus;
  servedLabel: string;
}

interface LoadedData {
  subtitle: string;
  summary: SummaryView | null;
  recentQueues: RecentQueueView[];
}

export interface ResponsibleDashboard extends LoadedData {
  status: DashboardStatus;
  greetingName: string;
  error: string | null;
  reload: () => void;
}

const statusBadge: Record<QueueStatus, { label: string; variant: BadgeVariant }> = {
  aberta: { label: 'ABERTA', variant: 'success' },
  encerrada: { label: 'ENCERRADA', variant: 'danger' },
  cancelada: { label: 'CANCELADA', variant: 'danger' },
};

function formatServed(count: number): string {
  return `${count} ${count === 1 ? 'atendido' : 'atendidos'}`;
}

function toSummary(queue: Queue, location: string): SummaryView {
  const badge = statusBadge[queue.status];
  return {
    id: queue.id,
    name: queue.name,
    location,
    badgeLabel: badge.label,
    badgeVariant: badge.variant,
    waitingValue: String(queue.waitingCount),
    waitingLabel: 'aguardando',
    averageValue: `${queue.averageMinutes} min`,
    averageLabel: 'tempo médio',
    hasWaiting: queue.waitingCount > 0,
  };
}

function toRecent(queue: Queue): RecentQueueView {
  return {
    id: queue.id,
    name: queue.name,
    type: queue.serviceType,
    status: queue.status,
    servedLabel: formatServed(queue.servedCount),
  };
}

function messageFor(error: unknown): string {
  return error instanceof ApiError
    ? error.message
    : 'Não foi possível carregar o painel. Verifique sua conexão e tente de novo.';
}

/** Carrega o estabelecimento e as filas do responsável a partir dos services. */
export function useResponsibleDashboard(): ResponsibleDashboard {
  const { user, establishment } = useSession();
  const ownerId = user?.id ?? null;
  const [status, setStatus] = useState<DashboardStatus>('loading');
  const [data, setData] = useState<LoadedData>({ subtitle: 'Painel de filas', summary: null, recentQueues: [] });
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;

    if (!ownerId) {
      setStatus('error');
      setError('Não foi possível identificar seu perfil. Entre novamente.');
      return;
    }

    setStatus('loading');
    setError(null);
    Promise.all([getByOwner(ownerId), listForOwner(ownerId)])
      .then(([foundEstablishment, queues]) => {
        if (!isActive) {
          return;
        }
        const establishmentName = foundEstablishment?.name ?? establishment?.name ?? '';
        const summaryQueue = queues.find((item) => item.status === 'aberta') ?? queues[0] ?? null;
        setData({
          subtitle: establishmentName ? `Painel de filas · ${establishmentName}` : 'Painel de filas',
          summary: summaryQueue ? toSummary(summaryQueue, establishmentName) : null,
          recentQueues: queues.filter((item) => item.id !== summaryQueue?.id).map(toRecent),
        });
        setStatus('ready');
      })
      .catch((reason: unknown) => {
        if (!isActive) {
          return;
        }
        setData({ subtitle: 'Painel de filas', summary: null, recentQueues: [] });
        setError(messageFor(reason));
        setStatus('error');
      });

    return () => {
      isActive = false;
    };
  }, [ownerId, establishment?.name, attempt]);

  const reload = useCallback(() => setAttempt((value) => value + 1), []);

  return {
    status,
    greetingName: user?.name.trim().split(/\s+/)[0] ?? '',
    subtitle: data.subtitle,
    summary: data.summary,
    recentQueues: data.recentQueues,
    error,
    reload,
  };
}
