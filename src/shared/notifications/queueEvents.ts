import type { ClientQueue, ClientQueues } from '@shared/api/types';

interface WatchedTicket {
  peopleAhead: number;
  almostSent: boolean;
  turnSent: boolean;
}

/** Último estado visto de cada senha em andamento, por fila e código. */
export type QueueSnapshot = Record<string, WatchedTicket>;

export interface QueueEvent {
  title: string;
  body: string;
}

interface Comparison {
  snapshot: QueueSnapshot;
  events: QueueEvent[];
}

function placeName(queue: ClientQueue): string {
  return `${queue.establishmentName} · ${queue.name}`;
}

/**
 * Compara as filas do cliente com o estado anterior. Cada aviso sai uma única vez por senha.
 * Uma senha nova só gera "Sua vez!": entrar já perto do início não é uma mudança de posição.
 */
export function compareQueues(previous: QueueSnapshot | null, queues: ClientQueues): Comparison {
  const snapshot: QueueSnapshot = {};
  const events: QueueEvent[] = [];
  const all = [...(queues.active ? [queues.active] : []), ...queues.others];

  for (const queue of all) {
    const { ticket, position, peopleAhead } = queue;
    if (!ticket || position === null || peopleAhead === null) {
      continue;
    }
    const key = `${queue.id}:${ticket}`;
    const before = previous?.[key];
    let almostSent = before?.almostSent ?? false;
    let turnSent = before?.turnSent ?? false;

    if (position === 0) {
      if (!turnSent) {
        events.push({
          title: `Sua vez! Senha ${ticket}`,
          body: `Dirija-se ao atendimento. ${placeName(queue)}`,
        });
      }
      turnSent = true;
    } else if (before && peopleAhead <= 1 && peopleAhead < before.peopleAhead && !almostSent) {
      events.push({
        title: 'Está quase na sua vez',
        body: `Senha ${ticket}. ${placeName(queue)}`,
      });
      almostSent = true;
    }

    snapshot[key] = { peopleAhead, almostSent, turnSent };
  }

  return { snapshot, events };
}
