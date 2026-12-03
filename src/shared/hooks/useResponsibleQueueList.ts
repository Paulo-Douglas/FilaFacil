import { useMemo } from 'react';
import { toResponsibleItem, type ResponsibleQueueItemView } from './responsibleQueueView';
import type { LoadStatus } from './useFocusedData';
import { useOwnerQueues } from './useOwnerQueues';

export interface ResponsibleQueueSection {
  title: string;
  data: ResponsibleQueueItemView[];
}

export interface ResponsibleQueueListState {
  status: LoadStatus;
  sections: ResponsibleQueueSection[];
  error: string | null;
  savedAtLabel: string | null;
  reload: () => void;
}

/** Filas do responsável separadas entre abertas e encerradas. */
export function useResponsibleQueueList(): ResponsibleQueueListState {
  const { status, data, error, savedAtLabel, reload } = useOwnerQueues(
    'Não foi possível carregar as filas. Verifique sua conexão e tente de novo.',
  );

  const sections = useMemo(() => {
    const items = (data?.queues ?? []).map(toResponsibleItem);
    return [
      { title: 'Abertas', data: items.filter((item) => item.isOpen) },
      { title: 'Encerradas', data: items.filter((item) => !item.isOpen) },
    ].filter((section) => section.data.length > 0);
  }, [data]);

  return { status, sections, error, savedAtLabel, reload };
}
