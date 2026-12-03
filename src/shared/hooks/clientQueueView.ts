import type { ClientQueue } from '@shared/api/types';
import type { QueueListItemStatus } from '@shared/components/QueueListItem';

export interface ActiveQueueView {
  id: string;
  name: string;
  establishmentName: string;
  serviceType: string;
  ticket: string;
  isMyTurn: boolean;
  positionLabel: string;
  minutesLabel: string;
  peopleAheadLabel: string;
}

export interface ClientQueueItemView {
  id: string;
  establishmentName: string;
  serviceType: string;
  ticket: string;
  status: QueueListItemStatus;
  timeLabel: string;
  isOngoing: boolean;
}

export function formatDateLabel(isoDate: string): string {
  const reference = new Date(isoDate);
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

export function formatMinutes(minutes: number): string {
  return `≈${minutes} min`;
}

export function toActiveView(queue: ClientQueue | null): ActiveQueueView | null {
  if (
    !queue ||
    !queue.ticket ||
    queue.position === null ||
    queue.estimatedMinutes === null ||
    queue.peopleAhead === null
  ) {
    return null;
  }
  return {
    id: queue.id,
    name: queue.name,
    establishmentName: queue.establishmentName,
    serviceType: queue.serviceType,
    ticket: queue.ticket,
    isMyTurn: queue.position === 0,
    positionLabel: `${queue.position}º`,
    minutesLabel: formatMinutes(queue.estimatedMinutes),
    peopleAheadLabel:
      queue.peopleAhead === 1
        ? '1 pessoa antes de você'
        : `${queue.peopleAhead} pessoas antes de você`,
  };
}

// Sem posição a senha já terminou: 'encerrada' significa atendida e 'cancelada', cancelada.
function itemStatus(queue: ClientQueue): QueueListItemStatus {
  if (queue.position !== null) {
    return 'ativa';
  }
  return queue.status === 'cancelada' ? 'cancelada' : 'finalizada';
}

function itemTimeLabel(queue: ClientQueue): string {
  if (queue.position === null) {
    return formatDateLabel(queue.closedAt ?? queue.updatedAt);
  }
  return queue.position === 0 ? 'Sua vez!' : `${queue.position}º na fila`;
}

export function toItemView(queue: ClientQueue): ClientQueueItemView {
  return {
    id: queue.id,
    establishmentName: queue.establishmentName,
    serviceType: queue.serviceType,
    ticket: queue.ticket ?? '—',
    status: itemStatus(queue),
    timeLabel: itemTimeLabel(queue),
    isOngoing: queue.position !== null,
  };
}
