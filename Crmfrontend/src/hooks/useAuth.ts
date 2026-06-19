import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { LoginInput } from '@/schemas/login.schema';
import { authService } from '@/services/auth.service';
import { hasPermission, PERMISSIONS } from '@/lib/permissions';

export function useAuth() {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    setAuth,
    clearAuth,
    initialize,
    updateUser,
  } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  const login = async (data: LoginInput) => {
    const response = await authService.login(data);
    setAuth(response.user, response.token, response.refreshToken);
    return response.user;
  };

  const logout = async () => {
    const refreshToken =
      typeof window !== 'undefined' ? localStorage.getItem('crm_refresh_token') : null;
    try {
      // Best-effort server-side invalidation of the refresh token.
      await authService.logout(refreshToken || undefined);
    } catch {
      // Ignore network/logout errors — we clear local session regardless.
    } finally {
      clearAuth();
    }
  };

  const checkPermission = (permission: keyof typeof PERMISSIONS): boolean => {
    if (!user) return false;
    return hasPermission(user.role, permission);
  };

  return {
    user,
    token,
    isAuthenticated,
    isLoading,
    login,
    logout,
    updateUser,
    checkPermission,
    role: user?.role || null,
  };
}
