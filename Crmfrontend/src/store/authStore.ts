import { create } from 'zustand';
import { User, AuthState } from '@/types/auth.types';

interface AuthActions {
  setAuth: (user: User, token: string, refreshToken?: string) => void;
  clearAuth: () => void;
  setLoading: (isLoading: boolean) => void;
  initialize: () => void;
  updateUser: (updatedUser: Partial<User>) => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  setAuth: (user, token, refreshToken) => {
    localStorage.setItem('crm_token', token);
    localStorage.setItem('crm_user', JSON.stringify(user));
    if (refreshToken) {
      localStorage.setItem('crm_refresh_token', refreshToken);
    }
    // Also write token to cookie so middleware can read it server-side
    document.cookie = `crm_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
    set({ user, token, isAuthenticated: true, isLoading: false });
  },

  clearAuth: () => {
    localStorage.removeItem('crm_token');
    localStorage.removeItem('crm_refresh_token');
    localStorage.removeItem('crm_user');
    // Clear the cookie as well
    document.cookie = 'crm_token=; path=/; max-age=0';
    set({ user: null, token: null, isAuthenticated: false, isLoading: false });
  },

  setLoading: (isLoading) => set({ isLoading }),

  initialize: () => {
    if (typeof window !== 'undefined') {
      try {
        const token = localStorage.getItem('crm_token');
        const userStr = localStorage.getItem('crm_user');
        if (token && userStr) {
          // Re-sync cookie on page reload in case it expired
          document.cookie = `crm_token=${token}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
          set({
            token,
            user: JSON.parse(userStr),
            isAuthenticated: true,
            isLoading: false,
          });
          return;
        }
      } catch (e) {
        console.error('Failed to initialize auth from localStorage', e);
      }
    }
    set({ isLoading: false });
  },

  updateUser: (updatedUser) => {
    set((state) => {
      if (!state.user) return state;
      const newUser = { ...state.user, ...updatedUser };
      localStorage.setItem('crm_user', JSON.stringify(newUser));
      return { user: newUser };
    });
  },
}));
