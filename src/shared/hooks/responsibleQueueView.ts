import type { Queue, QueueStatus } from '@shared/api/types';
import type { BadgeVariant } from '@shared/components/Badge';
import type { QueueListItemStatus } from '@shared/components/QueueListItem';

export interface QueueSummaryView {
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

export interface ResponsibleQueueItemView {
  id: string;
  name: string;
  type: string;
  status: QueueListItemStatus;
  isOpen: boolean;
  waitingLabel: string;
  servedLabel: string;
}

const statusBadge: Record<QueueStatus, { label: string; variant: BadgeVariant }> = {
  aberta: { label: 'ABERTA', variant: 'success' },
  encerrada: { label: 'ENCERRADA', variant: 'danger' },
  cancelada: { label: 'CANCELADA', variant: 'danger' },
};

export function toSummary(queue: Queue): QueueSummaryView {
  const badge = statusBadge[queue.status];
  return {
    id: queue.id,
    name: queue.name,
    location: queue.establishmentName,
    badgeLabel: badge.label,
    badgeVariant: badge.variant,
    waitingValue: String(queue.waitingCount),
    waitingLabel: 'aguardando',
    averageValue: `${queue.averageMinutes} min`,
    averageLabel: 'tempo médio',
    hasWaiting: queue.waitingCount > 0,
  };
}

export function toResponsibleItem(queue: Queue): ResponsibleQueueItemView {
  return {
    id: queue.id,
    name: queue.name,
    type: queue.serviceType,
    status: queue.status,
    isOpen: queue.status === 'aberta',
    waitingLabel: `${queue.waitingCount} aguardando`,
    servedLabel: `${queue.servedCount} ${queue.servedCount === 1 ? 'atendido' : 'atendidos'}`,
  };
}
