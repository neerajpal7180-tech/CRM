'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/constants/routes';

const AuthContext = createContext<ReturnType<typeof useAuth> | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (auth.isLoading) return;

    const isAuthRoute = pathname === ROUTES.LOGIN || pathname === '/';
    
    if (!auth.isAuthenticated) {
      if (!isAuthRoute) {
        router.replace(ROUTES.LOGIN);
      }
    } else {
      if (isAuthRoute) {
        router.replace(ROUTES.DASHBOARD);
      }
    }
  }, [auth.isAuthenticated, auth.isLoading, pathname, router]);

  return (
    <AuthContext.Provider value={auth}>
      {!auth.isLoading ? children : (
        <div className="flex h-screen w-screen items-center justify-center bg-slate-50 text-gray-900">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
            <p className="text-sm text-gray-500 font-medium animate-pulse">Initializing CRM Session...</p>
          </div>
        </div>
      )}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}
