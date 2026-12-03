import { useCallback } from 'react';
import { ApiError } from '@shared/api/client';
import { listForClient } from '@shared/api/queue.service';
import type { ClientQueues } from '@shared/api/types';
import { useFocusedData, type FocusedData } from './useFocusedData';
import { useSession } from './useSession';

/** Filas do cliente autenticado, atualizadas ao focar a tela. */
export function useClientQueues(pollMs?: number): FocusedData<ClientQueues> {
  const { user } = useSession();
  const userId = user?.id ?? null;

  const load = useCallback(async () => {
    if (!userId) {
      throw new ApiError('Não foi possível identificar seu perfil. Entre novamente.');
    }
    return listForClient(userId);
  }, [userId]);

  return useFocusedData(
    load,
    'Não foi possível carregar suas filas. Verifique sua conexão e tente de novo.',
    pollMs,
  );
}
