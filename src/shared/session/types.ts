import type { Establishment, Session, User, UserRole } from '@shared/api/types';

export type SessionStatus = 'loading' | 'signed-in' | 'signed-out';

export interface SessionContextValue {
  status: SessionStatus;
  user: User | null;
  role: UserRole | null;
  establishment: Establishment | null;
  isAuthenticated: boolean;
  signIn: (session: Session) => Promise<void>;
  signOut: () => Promise<void>;
  updateUser: (user: User) => Promise<void>;
  updateEstablishment: (establishment: Establishment) => Promise<void>;
}
