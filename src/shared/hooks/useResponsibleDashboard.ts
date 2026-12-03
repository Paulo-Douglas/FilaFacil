import { useCallback, useMemo } from 'react';
import { ApiError } from '@shared/api/client';
import { getByOwner } from '@shared/api/establishment.service';
import { listForOwner } from '@shared/api/queue.service';
import {
  toResponsibleItem,
  toSummary,
  type QueueSummaryView,
  type ResponsibleQueueItemView,
} from './responsibleQueueView';
import { useFocusedData, type LoadStatus } from './useFocusedData';
import { useSession } from './useSession';

export interface ResponsibleDashboard {
  status: LoadStatus;
  greetingName: string;
  subtitle: string;
  summary: QueueSummaryView | null;
  recentQueues: ResponsibleQueueItemView[];
  error: string | null;
  reload: () => void;
}

/** Carrega o estabelecimento e as filas do responsável a partir dos services. */
export function useResponsibleDashboard(): ResponsibleDashboard {
  const { user, establishment } = useSession();
  const ownerId = user?.id ?? null;

  const load = useCallback(async () => {
    if (!ownerId) {
      throw new ApiError('Não foi possível identificar seu perfil. Entre novamente.');
    }
    const [foundEstablishment, queues] = await Promise.all([
      getByOwner(ownerId),
      listForOwner(ownerId),
    ]);
    return { establishmentName: foundEstablishment?.name ?? '', queues };
  }, [ownerId]);

  const { status, data, error, reload } = useFocusedData(
    load,
    'Não foi possível carregar o painel. Verifique sua conexão e tente de novo.',
  );

  const view = useMemo(() => {
    const queues = data?.queues ?? [];
    const summaryQueue = queues.find((item) => item.status === 'aberta') ?? queues[0] ?? null;
    return {
      summary: summaryQueue ? toSummary(summaryQueue) : null,
      recentQueues: queues.filter((item) => item.id !== summaryQueue?.id).map(toResponsibleItem),
    };
  }, [data]);

  const establishmentName = data?.establishmentName || establishment?.name;

  return {
    status,
    greetingName: user?.name.trim().split(/\s+/)[0] ?? '',
    subtitle: establishmentName ? `Painel de filas · ${establishmentName}` : 'Painel de filas',
    summary: view.summary,
    recentQueues: view.recentQueues,
    error,
    reload,
  };
}
