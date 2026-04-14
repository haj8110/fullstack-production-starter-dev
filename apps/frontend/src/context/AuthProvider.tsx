import type { UserDTO } from '@packages/shared';
import type { ReactNode } from 'react';
import React, { useEffect, useMemo, useState } from 'react';
import type { AuthContextValue } from './AuthContext';
import { AuthContext } from './AuthContext';
import { authApi } from '../services/authApi';
import { setAccessToken } from '../services/apiClient';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      let nextUser: UserDTO | null = null;
      try {
        // This will 401 until login; that's expected. If you have a refresh cookie,
        // the interceptor will refresh and retry.
        const me = await authApi.me();
        nextUser = me.user;
      } catch {
        nextUser = null;
      }
      if (!alive) return;
      setUser(nextUser);
      setIsLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      async login(input) {
        const resp = await authApi.login(input);
        setAccessToken(resp.accessToken);
        setUser(resp.user);
      },
      async register(input) {
        await authApi.register(input);
      },
      async logout() {
        await authApi.logout();
        setAccessToken(null);
        setUser(null);
      },
    }),
    [user, isLoading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

