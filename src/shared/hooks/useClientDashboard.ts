import { useMemo } from 'react';
import {
  toActiveView,
  toItemView,
  type ActiveQueueView,
  type ClientQueueItemView,
} from './clientQueueView';
import { useClientQueues } from './useClientQueues';
import type { LoadStatus } from './useFocusedData';
import { useSession } from './useSession';

export type DashboardStatus = LoadStatus;

export interface ClientDashboard {
  status: DashboardStatus;
  greetingName: string;
  active: ActiveQueueView | null;
  others: ClientQueueItemView[];
  error: string | null;
  savedAtLabel: string | null;
  reload: () => void;
}

/** Fila ativa e demais filas do cliente, prontas para o painel. */
export function useClientDashboard(): ClientDashboard {
  const { user } = useSession();
  const { status, data, error, savedAtLabel, reload } = useClientQueues({ useCache: true });

  const view = useMemo(
    () => ({
      active: toActiveView(data?.active ?? null),
      others: (data?.others ?? []).map(toItemView),
    }),
    [data],
  );

  return {
    status,
    greetingName: user?.name.trim().split(/\s+/)[0] ?? '',
    active: view.active,
    others: view.others,
    error,
    savedAtLabel,
    reload,
  };
}
