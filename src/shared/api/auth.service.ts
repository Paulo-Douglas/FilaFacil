import { apiClient } from './client';
import { USE_MOCK } from './config';
import { mockLogin, mockLogout, mockRegister } from './mock';
import type { LoginInput, RegisterInput, Session } from './types';

export async function login(input: LoginInput): Promise<Session> {
  // TODO(iter-3): trocar o mock pelo contrato real de autenticação quando o backend estiver definido.
  if (USE_MOCK) {
    return mockLogin(input);
  }
  return apiClient.post<Session>('/auth/login', input);
}

export async function register(input: RegisterInput): Promise<Session> {
  // TODO(iter-3): trocar o mock pelo contrato real de cadastro quando o backend estiver definido.
  if (USE_MOCK) {
    return mockRegister(input);
  }
  return apiClient.post<Session>('/auth/register', input);
}

export async function logout(): Promise<void> {
  // TODO(iter-3): trocar o mock pelo contrato real de logout quando o backend estiver definido.
  if (USE_MOCK) {
    await mockLogout();
    return;
  }
  await apiClient.post<void>('/auth/logout');
}
