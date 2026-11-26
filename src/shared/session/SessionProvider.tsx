import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { logout } from '@shared/api/auth.service';
import { setAuthToken } from '@shared/api/client';
import type { Establishment, Session, User } from '@shared/api/types';
import { SessionContext } from './context';
import { clearSession, readSession, writeSession } from './storage';
import type { SessionContextValue, SessionStatus } from './types';

interface SessionProviderProps {
  children: ReactNode;
}

export function SessionProvider({ children }: SessionProviderProps) {
  const [status, setStatus] = useState<SessionStatus>('loading');
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [establishment, setEstablishment] = useState<Establishment | null>(null);

  useEffect(() => {
    let isActive = true;

    readSession()
      .then((stored) => {
        if (!isActive) {
          return;
        }
        if (!stored) {
          setStatus('signed-out');
          return;
        }
        setAuthToken(stored.token);
        setToken(stored.token);
        setUser(stored.user);
        setEstablishment(stored.establishment ?? null);
        setStatus('signed-in');
      })
      .catch(() => {
        if (!isActive) {
          return;
        }
        setAuthToken(null);
        setStatus('signed-out');
      });

    return () => {
      isActive = false;
    };
  }, []);

  const signIn = useCallback(async (session: Session) => {
    await writeSession(session);
    setAuthToken(session.token);
    setToken(session.token);
    setUser(session.user);
    setEstablishment(session.establishment ?? null);
    setStatus('signed-in');
  }, []);

  const signOut = useCallback(async () => {
    try {
      await logout();
    } catch {
      // A sessão local é encerrada mesmo se a API não responder.
    }
    setAuthToken(null);
    try {
      await clearSession();
    } finally {
      setToken(null);
      setUser(null);
      setEstablishment(null);
      setStatus('signed-out');
    }
  }, []);

  const updateUser = useCallback(
    async (nextUser: User) => {
      if (!token) {
        throw new Error('Não há uma sessão ativa para atualizar o perfil.');
      }
      await writeSession({ token, user: nextUser, establishment: establishment ?? undefined });
      setUser(nextUser);
    },
    [establishment, token],
  );

  const updateEstablishment = useCallback(
    async (nextEstablishment: Establishment) => {
      if (!token || !user) {
        throw new Error('Não há uma sessão ativa para atualizar o estabelecimento.');
      }
      await writeSession({ token, user, establishment: nextEstablishment });
      setEstablishment(nextEstablishment);
    },
    [token, user],
  );

  const value: SessionContextValue = {
    status,
    user,
    role: user?.role ?? null,
    establishment,
    isAuthenticated: status === 'signed-in',
    signIn,
    signOut,
    updateUser,
    updateEstablishment,
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
