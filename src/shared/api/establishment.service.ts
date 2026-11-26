import { apiClient } from './client';
import { USE_MOCK } from './config';
import { mockCreateEstablishment, mockGetEstablishment, mockUpdateEstablishment } from './mock';
import type { CreateEstablishmentInput, Establishment, UpdateEstablishmentInput } from './types';

export async function create(input: CreateEstablishmentInput): Promise<Establishment> {
  // TODO(iter-3): trocar o mock pelo contrato real quando o backend estiver definido.
  if (USE_MOCK) {
    return mockCreateEstablishment(input);
  }
  return apiClient.post<Establishment>('/establishments', input);
}

export async function getByOwner(ownerId: string): Promise<Establishment | null> {
  // TODO(iter-3): trocar o mock pelo contrato real quando o backend estiver definido.
  if (USE_MOCK) {
    return mockGetEstablishment(ownerId);
  }
  return apiClient.get<Establishment | null>(`/establishments/owner/${ownerId}`);
}

export async function update(
  establishmentId: string,
  input: UpdateEstablishmentInput,
): Promise<Establishment> {
  // TODO(iter-3): trocar o mock pelo contrato real do estabelecimento quando o backend estiver definido.
  if (USE_MOCK) {
    return mockUpdateEstablishment(establishmentId, input);
  }
  return apiClient.put<Establishment>(
    `/establishments/${encodeURIComponent(establishmentId)}`,
    input,
  );
}
