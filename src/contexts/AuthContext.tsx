import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { isAuthenticated as checkAuth, setLogoutHandler } from '@/lib/auth';

type AuthContextValue = {
  ready: boolean;
  authenticated: boolean;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  const refresh = useCallback(async () => {
    setAuthenticated(await checkAuth());
    setReady(true);
  }, []);

  useEffect(() => {
    void refresh();
    setLogoutHandler(() => setAuthenticated(false));
  }, [refresh]);

  return (
    <AuthContext.Provider value={{ ready, authenticated, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
