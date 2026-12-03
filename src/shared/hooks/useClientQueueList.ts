import { useMemo } from 'react';
import { toItemView, type ClientQueueItemView } from './clientQueueView';
import { useClientQueues } from './useClientQueues';
import type { LoadStatus } from './useFocusedData';

export interface ClientQueueSection {
  title: string;
  data: ClientQueueItemView[];
}

export interface ClientQueueListState {
  status: LoadStatus;
  sections: ClientQueueSection[];
  hasOngoing: boolean;
  error: string | null;
  savedAtLabel: string | null;
  reload: () => void;
}

/** Filas do cliente separadas entre em andamento e finalizadas. */
export function useClientQueueList(): ClientQueueListState {
  const { status, data, error, savedAtLabel, reload } = useClientQueues({ useCache: true });

  const sections = useMemo(() => {
    const items = [...(data?.active ? [data.active] : []), ...(data?.others ?? [])].map(toItemView);
    return [
      { title: 'Em andamento', data: items.filter((item) => item.isOngoing) },
      { title: 'Finalizadas', data: items.filter((item) => !item.isOngoing) },
    ].filter((section) => section.data.length > 0);
  }, [data]);

  return {
    status,
    sections,
    hasOngoing: sections.some((section) => section.data[0]?.isOngoing),
    error,
    savedAtLabel,
    reload,
  };
}
