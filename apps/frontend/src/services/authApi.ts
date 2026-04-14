import type { UserDTO } from '@packages/shared';
import { api } from './apiClient';

export type AuthResponse = { accessToken: string; user: UserDTO };

export const authApi = {
  async register(input: { email: string; password: string }) {
    const resp = await api.post('/auth/register', input);
    return resp.data as { user: UserDTO };
  },

  async login(input: { email: string; password: string }) {
    const resp = await api.post('/auth/login', input);
    return resp.data as AuthResponse;
  },

  async logout() {
    await api.post('/auth/logout');
  },

  async me() {
    const resp = await api.get('/users/me');
    return resp.data as { user: UserDTO };
  },

  async admin() {
    const resp = await api.get('/users/admin');
    return resp.data as { ok: boolean; message: string };
  },
};

