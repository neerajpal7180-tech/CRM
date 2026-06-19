import api from '@/lib/axios';
import { LoginInput } from '@/schemas/login.schema';
import { LoginResponse, User } from '@/types/auth.types';

// The backend wraps every payload as { success, message, data, ...data }.
// The meaningful payload is always under `data`, so we unwrap it here.
export const authService = {
  login: async (data: LoginInput): Promise<LoginResponse> => {
    const response = await api.post('/auth/login', data);
    const payload = response.data?.data ?? response.data;
    return {
      user: payload.user,
      token: payload.token ?? payload.accessToken,
      accessToken: payload.accessToken,
      refreshToken: payload.refreshToken,
    };
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data?.data ?? response.data;
  },

  logout: async (refreshToken?: string): Promise<void> => {
    await api.post('/auth/logout', refreshToken ? { refreshToken } : {});
  },
};