import { useContext } from 'react';
import { SessionContext } from '@shared/session/context';
import type { SessionContextValue } from '@shared/session/types';

export function useSession(): SessionContextValue {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error('useSession precisa ser usado dentro de SessionProvider.');
  }
  return context;
}
