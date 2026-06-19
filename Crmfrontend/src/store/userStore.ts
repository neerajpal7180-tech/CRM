import { create } from 'zustand';
import { User } from '@/types/auth.types';
import { userService } from '@/services/user.service';
import { UserQueryParams } from '@/types/user.types';

interface UserStore {
  users: User[];
  totalCount: number;
  selectedUser: User | null;
  isLoading: boolean;
  error: string | null;
  
  fetchUsers: (params?: UserQueryParams) => Promise<void>;
  fetchUserById: (id: string) => Promise<void>;
  createUser: (data: any) => Promise<void>;
  updateUser: (id: string, data: any) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  setSelectedUser: (user: User | null) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  totalCount: 0,
  selectedUser: null,
  isLoading: false,
  error: null,

  fetchUsers: async (params) => {
    set({ isLoading: true, error: null });
    try {
      const response = await userService.getUsers(params);
      set({ users: response.data, totalCount: response.total, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch users', isLoading: false });
    }
  },

  fetchUserById: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const user = await userService.getUserById(id);
      set({ selectedUser: user, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch user details', isLoading: false });
    }
  },

  createUser: async (data) => {
    set({ isLoading: true, error: null });
    try {
      await userService.createUser(data);
      set({ isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to create user', isLoading: false });
      throw err;
    }
  },

  updateUser: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const updated = await userService.updateUser(id, data);
      set((state) => ({
        users: state.users.map((u) => (u.id === id ? updated : u)),
        selectedUser: state.selectedUser?.id === id ? updated : state.selectedUser,
        isLoading: false,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to update user', isLoading: false });
      throw err;
    }
  },

  deleteUser: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await userService.deleteUser(id);
      set((state) => ({
        users: state.users.filter((u) => u.id !== id),
        totalCount: Math.max(0, state.totalCount - 1),
        isLoading: false,
      }));
    } catch (err: any) {
      set({ error: err.message || 'Failed to delete user', isLoading: false });
      throw err;
    }
  },

  setSelectedUser: (user) => set({ selectedUser: user }),
}));
