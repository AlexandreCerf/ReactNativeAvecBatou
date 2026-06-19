import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';

import { api } from '@/services/api';
import type { User } from '@/services/api';
import { deleteToken, getToken, saveToken } from '@/services/storage';

type AuthContextValue = {
  user: User | null;
  booting: boolean;
  signIn: (credentials: { email: string; password: string }) => Promise<void>;
  register: (data: { name: string; email: string; password: string }) => Promise<void>;
  updateUser: (user: User) => void;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<User | null>(null);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const token = await getToken();
        if (token) {
          setUser(await api.me());
        }
      } catch {
        await deleteToken();
      } finally {
        setBooting(false);
      }
    }

    restoreSession();
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    booting,
    signIn: async (credentials) => {
      const result = await api.login(credentials);
      await saveToken(result.token);
      setUser(result.user);
    },
    register: async (data) => {
      await api.register(data);
      const result = await api.login({ email: data.email, password: data.password });
      await saveToken(result.token);
      setUser(result.user);
    },
    updateUser: setUser,
    signOut: async () => {
      try {
        await api.logout();
      } catch {
        // La deconnexion est geree cote client par suppression du JWT.
      }
      await deleteToken();
      setUser(null);
    }
  }), [user, booting]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit etre utilise dans AuthProvider');
  }
  return context;
}
