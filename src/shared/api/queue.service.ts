import { apiClient } from './client';
import { USE_MOCK } from './config';
import {
  mockCallNext,
  mockCloseQueue,
  mockCreateQueue,
  mockGetQueue,
  mockJoinQueue,
  mockLeaveQueue,
  mockListClientQueues,
  mockListQueuesForOwner,
  mockListTickets,
  mockRegenerateCode,
} from './mock';
import type { ClientQueues, CreateQueueInput, Queue, QueueTicket } from './types';

export async function listForClient(userId: string): Promise<ClientQueues> {
  // TODO(iter-3): trocar o mock pelo contrato real de filas quando o backend estiver definido.
  if (USE_MOCK) {
    return mockListClientQueues(userId);
  }
  return apiClient.get<ClientQueues>(`/queues/cliente?userId=${encodeURIComponent(userId)}`);
}

export async function listForOwner(ownerId: string): Promise<Queue[]> {
  // TODO(iter-3): trocar o mock pelo contrato real de filas quando o backend estiver definido.
  if (USE_MOCK) {
    return mockListQueuesForOwner(ownerId);
  }
  return apiClient.get<Queue[]>(`/queues?ownerId=${encodeURIComponent(ownerId)}`);
}

/** Entra na fila pelo código e devolve a fila já com a senha do cliente. */
export async function join(code: string): Promise<Queue> {
  if (USE_MOCK) {
    return mockJoinQueue(code);
  }
  return apiClient.post<Queue>('/queues/join', { code });
}

export async function leave(queueId: string): Promise<void> {
  if (USE_MOCK) {
    await mockLeaveQueue(queueId);
    return;
  }
  await apiClient.delete<void>(`/queues/${encodeURIComponent(queueId)}/tickets/me`);
}

export async function getById(queueId: string): Promise<Queue> {
  if (USE_MOCK) {
    return mockGetQueue(queueId);
  }
  return apiClient.get<Queue>(`/queues/${encodeURIComponent(queueId)}`);
}

export async function create(input: CreateQueueInput): Promise<Queue> {
  if (USE_MOCK) {
    return mockCreateQueue(input);
  }
  return apiClient.post<Queue>('/queues', input);
}

/** Senhas aguardando e em atendimento; só o dono da fila. */
export async function listTickets(queueId: string): Promise<QueueTicket[]> {
  if (USE_MOCK) {
    return mockListTickets(queueId);
  }
  return apiClient.get<QueueTicket[]>(`/queues/${encodeURIComponent(queueId)}/tickets`);
}

/** Conclui o atendimento em curso e chama a próxima senha. */
export async function callNext(queueId: string): Promise<Queue> {
  if (USE_MOCK) {
    return mockCallNext(queueId);
  }
  return apiClient.post<Queue>(`/queues/${encodeURIComponent(queueId)}/next`);
}

/** Gera um novo código de entrada; o anterior deixa de valer. Só o dono da fila. */
export async function regenerateCode(queueId: string): Promise<Queue> {
  if (USE_MOCK) {
    return mockRegenerateCode(queueId);
  }
  return apiClient.post<Queue>(`/queues/${encodeURIComponent(queueId)}/code`);
}

export async function close(queueId: string): Promise<Queue> {
  if (USE_MOCK) {
    return mockCloseQueue(queueId);
  }
  return apiClient.patch<Queue>(`/queues/${encodeURIComponent(queueId)}/close`);
}
