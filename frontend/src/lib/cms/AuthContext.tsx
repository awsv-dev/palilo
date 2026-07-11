'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { login } from '@/lib/api';

interface AuthUser {
  nombre: string;
  rol: string;
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  iniciarSesion: (email: string, password: string) => Promise<void>;
  cerrarSesion: () => void;
}

const STORAGE_KEY = 'palilo_cms_auth';
const DEMO_CREDENTIALS = { email: 'admin@palilo.com', password: 'palilo123' };

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUser(parsed.user);
        setToken(parsed.token);
      } catch { /* ignore */ }
    }
    setReady(true);
  }, []);

  const iniciarSesion = async (email: string, password: string) => {
    const res = await login(email, password);
    setUser(res.user);
    setToken(res.token);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(res));
  };

  const cerrarSesion = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  if (!ready) return null;

  return (
    <AuthContext.Provider value={{ user, token, iniciarSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}

export { DEMO_CREDENTIALS };
