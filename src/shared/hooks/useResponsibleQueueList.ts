import { useCallback, useMemo } from 'react';
import { ApiError } from '@shared/api/client';
import { listForOwner } from '@shared/api/queue.service';
import { toResponsibleItem, type ResponsibleQueueItemView } from './responsibleQueueView';
import { useFocusedData, type LoadStatus } from './useFocusedData';
import { useSession } from './useSession';

export interface ResponsibleQueueSection {
  title: string;
  data: ResponsibleQueueItemView[];
}

export interface ResponsibleQueueListState {
  status: LoadStatus;
  sections: ResponsibleQueueSection[];
  error: string | null;
  reload: () => void;
}

/** Filas do responsável separadas entre abertas e encerradas. */
export function useResponsibleQueueList(): ResponsibleQueueListState {
  const { user } = useSession();
  const ownerId = user?.id ?? null;

  const load = useCallback(async () => {
    if (!ownerId) {
      throw new ApiError('Não foi possível identificar seu perfil. Entre novamente.');
    }
    return listForOwner(ownerId);
  }, [ownerId]);

  const { status, data, error, reload } = useFocusedData(
    load,
    'Não foi possível carregar as filas. Verifique sua conexão e tente de novo.',
  );

  const sections = useMemo(() => {
    const items = (data ?? []).map(toResponsibleItem);
    return [
      { title: 'Abertas', data: items.filter((item) => item.isOpen) },
      { title: 'Encerradas', data: items.filter((item) => !item.isOpen) },
    ].filter((section) => section.data.length > 0);
  }, [data]);

  return { status, sections, error, reload };
}
