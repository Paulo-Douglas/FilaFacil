import type { ReactNode } from 'react';
import { useQueueNotifications } from '@shared/hooks/useQueueNotifications';

interface QueueNotificationsProviderProps {
  children: ReactNode;
}

/** Fica acima das rotas para avisar o cliente em qualquer tela. */
export function QueueNotificationsProvider({ children }: QueueNotificationsProviderProps) {
  useQueueNotifications();
  return children;
}
