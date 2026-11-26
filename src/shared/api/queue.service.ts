import { apiClient } from './client';
import { USE_MOCK } from './config';
import { mockListClientQueues, mockListQueues, mockListQueuesForOwner } from './mock';
import type { ClientQueues, Queue } from './types';

export async function list(): Promise<Queue[]> {
  // TODO(iter-3): trocar o mock pelo contrato real de filas quando o backend estiver definido.
  if (USE_MOCK) {
    return mockListQueues();
  }
  return apiClient.get<Queue[]>('/queues');
}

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
