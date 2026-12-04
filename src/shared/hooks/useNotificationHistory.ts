import { useCallback, useMemo, useState } from 'react';
import {
  logNotificationError,
  requestNotificationPermission,
} from '@shared/notifications/localNotifications';
import { notify } from '@shared/notifications/notify';
import { listNotifications, markNotificationsAsRead } from '@shared/storage/notifications';
import { formatDateLabel } from './clientQueueView';
import { useFocusedData, type LoadStatus } from './useFocusedData';
import { useSession } from './useSession';

export interface NotificationView {
  id: string;
  title: string;
  body: string;
  timeLabel: string;
  isNew: boolean;
}

export interface NotificationHistoryState {
  status: LoadStatus;
  notifications: NotificationView[];
  error: string | null;
  reload: () => void;
  sendTest: () => Promise<void>;
  isTesting: boolean;
  testError: string | null;
}

/** Histórico salvo no aparelho; abrir a tela marca tudo como lido. */
export function useNotificationHistory(): NotificationHistoryState {
  const { user } = useSession();
  const userId = user?.id ?? null;
  const [isTesting, setIsTesting] = useState(false);
  const [testError, setTestError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!userId) {
      return [];
    }
    const items = await listNotifications(userId);
    await markNotificationsAsRead(userId);
    return items;
  }, [userId]);

  const { status, data, error, reload } = useFocusedData(
    load,
    'Não foi possível carregar suas notificações. Tente novamente.',
  );

  const notifications = useMemo(
    () =>
      (data ?? []).map((item) => ({
        id: String(item.id),
        title: item.title,
        body: item.body,
        timeLabel: formatDateLabel(item.createdAt),
        isNew: !item.isRead,
      })),
    [data],
  );

  const sendTest = async () => {
    if (!userId || isTesting) {
      return;
    }
    setIsTesting(true);
    setTestError(null);
    try {
      if (await requestNotificationPermission()) {
        await notify(userId, 'Notificação de teste', 'Tudo certo! Os avisos da fila vão aparecer assim.');
        reload();
      } else {
        setTestError('As notificações estão desativadas. Ative nas configurações do aparelho.');
      }
    } catch (reason) {
      await logNotificationError(reason);
      setTestError('Não foi possível enviar a notificação de teste. Tente novamente.');
    } finally {
      setIsTesting(false);
    }
  };

  return { status, notifications, error, reload, sendTest, isTesting, testError };
}
