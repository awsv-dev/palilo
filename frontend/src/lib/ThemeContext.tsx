'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { ConfiguracionSitio } from '@/types';
import { getConfiguracion } from './api';

interface ThemeContextType {
  config: ConfiguracionSitio;
  setConfig: (c: ConfiguracionSitio) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<ConfiguracionSitio | null>(null);

  useEffect(() => {
    getConfiguracion().then(setConfig);
  }, []);

  useEffect(() => {
    if (!config) return;
    const r = document.documentElement.style;
    r.setProperty('--color-primario', config.colores.primario);
    r.setProperty('--color-secundario', config.colores.secundario);
    r.setProperty('--color-fondo', config.colores.fondo);
    r.setProperty('--color-texto', config.colores.texto);
  }, [config]);

  if (!config) return null;

  return (
    <ThemeContext.Provider value={{ config, setConfig }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme debe usarse dentro de ThemeProvider');
  return ctx;
}
