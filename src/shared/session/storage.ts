import * as SecureStore from 'expo-secure-store';
import type { Establishment, Session, User } from '@shared/api/types';

const TOKEN_KEY = 'filafacil.session.token';
const USER_KEY = 'filafacil.session.user';
const ESTABLISHMENT_KEY = 'filafacil.session.establishment';

function isStoredUser(value: unknown): value is User {
  if (value === null || typeof value !== 'object') {
    return false;
  }
  const user = value as Record<string, unknown>;
  return (
    typeof user.id === 'string' &&
    typeof user.name === 'string' &&
    typeof user.email === 'string' &&
    (user.role === 'cliente' || user.role === 'responsavel')
  );
}

function isStoredEstablishment(value: unknown): value is Establishment {
  if (value === null || typeof value !== 'object') {
    return false;
  }
  const establishment = value as Record<string, unknown>;
  return (
    typeof establishment.id === 'string' &&
    typeof establishment.ownerId === 'string' &&
    typeof establishment.name === 'string' &&
    typeof establishment.serviceType === 'string' &&
    typeof establishment.address === 'string'
  );
}

export async function readSession(): Promise<Session | null> {
  const [token, rawUser, rawEstablishment] = await Promise.all([
    SecureStore.getItemAsync(TOKEN_KEY),
    SecureStore.getItemAsync(USER_KEY),
    SecureStore.getItemAsync(ESTABLISHMENT_KEY),
  ]);

  if (!token || !rawUser) {
    await clearSession();
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(rawUser);
    if (!isStoredUser(parsed)) {
      await clearSession();
      return null;
    }
    const establishment = parseEstablishment(rawEstablishment);
    return {
      token,
      user: parsed,
      ...(establishment ? { establishment } : {}),
    };
  } catch {
    await clearSession();
    return null;
  }
}

function parseEstablishment(raw: string | null): Establishment | null {
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return isStoredEstablishment(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export async function writeSession(session: Session): Promise<void> {
  const operations: Promise<unknown>[] = [
    SecureStore.setItemAsync(TOKEN_KEY, session.token),
    SecureStore.setItemAsync(USER_KEY, JSON.stringify(session.user)),
  ];

  if (session.establishment) {
    operations.push(
      SecureStore.setItemAsync(ESTABLISHMENT_KEY, JSON.stringify(session.establishment)),
    );
  } else {
    operations.push(SecureStore.deleteItemAsync(ESTABLISHMENT_KEY));
  }

  await Promise.all(operations);
}

export async function clearSession(): Promise<void> {
  await Promise.all([
    SecureStore.deleteItemAsync(TOKEN_KEY),
    SecureStore.deleteItemAsync(USER_KEY),
    SecureStore.deleteItemAsync(ESTABLISHMENT_KEY),
  ]);
}
