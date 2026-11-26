import { apiClient } from './client';
import { USE_MOCK } from './config';
import { mockGetProfile, mockUpdateProfile } from './mock';
import type { UpdateProfileInput, User, UserProfile } from './types';

export async function getProfile(): Promise<UserProfile> {
  // TODO(iter-3): trocar o mock pelo contrato real quando o backend estiver definido.
  if (USE_MOCK) {
    return mockGetProfile();
  }
  return apiClient.get<UserProfile>('/users/me');
}

export async function updateProfile(input: UpdateProfileInput): Promise<User> {
  // TODO(iter-3): trocar o mock pelo contrato real do perfil quando o backend estiver definido.
  if (USE_MOCK) {
    return mockUpdateProfile(input);
  }
  return apiClient.patch<User>('/users/me', input);
}
