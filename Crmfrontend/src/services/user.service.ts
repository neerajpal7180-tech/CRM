import api from '@/lib/axios';
import { User } from '@/types/auth.types';
import { UserQueryParams } from '@/types/user.types';
import { UserInput } from '@/schemas/user.schema';

// The backend envelope is { success, message, data, ...data }.
// Lists expose `data` (array) + `total`; single resources expose the entity.
export const userService = {
  getUsers: async (params?: UserQueryParams): Promise<{ data: User[]; total: number }> => {
    const response = await api.get('/users', { params });
    const body = response.data;
    return {
      data: body?.data ?? [],
      total: body?.total ?? 0,
    };
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await api.get(`/users/${id}`);
    return response.data?.data ?? response.data;
  },

  createUser: async (data: UserInput): Promise<User> => {
    const response = await api.post('/users', data);
    return response.data?.data ?? response.data;
  },

  updateUser: async (id: string, data: Partial<UserInput>): Promise<User> => {
    const response = await api.put(`/users/${id}`, data);
    return response.data?.data ?? response.data;
  },

  deleteUser: async (id: string): Promise<void> => {
    await api.delete(`/users/${id}`);
  },
};