import { useCallback } from 'react';
import { ApiError } from '@shared/api/client';
import { getByOwner } from '@shared/api/establishment.service';
import { listForOwner } from '@shared/api/queue.service';
import type { Establishment, Queue } from '@shared/api/types';
import { useFocusedData, type FocusedData } from './useFocusedData';
import { useSession } from './useSession';

export interface OwnerQueues {
  establishmentName: string;
  queues: Queue[];
}

/** A API responde 404 quando o responsável ainda não tem estabelecimento. */
async function findEstablishment(ownerId: string): Promise<Establishment | null> {
  try {
    return await getByOwner(ownerId);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return null;
    }
    throw error;
  }
}

/** Estabelecimento e filas do responsável; painel e aba Filas compartilham o mesmo cache. */
export function useOwnerQueues(fallbackMessage: string): FocusedData<OwnerQueues> {
  const { user } = useSession();
  const ownerId = user?.id ?? null;

  const load = useCallback(async (): Promise<OwnerQueues> => {
    if (!ownerId) {
      throw new ApiError('Não foi possível identificar seu perfil. Entre novamente.');
    }
    const [establishment, queues] = await Promise.all([
      findEstablishment(ownerId),
      listForOwner(ownerId),
    ]);
    return { establishmentName: establishment?.name ?? '', queues };
  }, [ownerId]);

  return useFocusedData(load, fallbackMessage, {
    cacheKey: ownerId ? `owner-queues:${ownerId}` : undefined,
  });
}
