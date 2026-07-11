'use client';

import { useEffect, useState } from 'react';
import { getConfiguracion } from '@/lib/api';
import type { ConfiguracionSitio } from '@/types';

const ICONOS: Record<string, string> = {
  facebook: 'fb',
  instagram: 'ig',
  twitter: '𝕏',
  tiktok: 'tt',
};

export default function Footer() {
  const [config, setConfig] = useState<ConfiguracionSitio | null>(null);

  useEffect(() => {
    getConfiguracion().then(setConfig);
  }, []);

  return (
    <footer className="mt-auto py-8 text-center text-sm" style={{ backgroundColor: 'var(--color-primario)', color: '#fff' }}>
      <div className="max-w-6xl mx-auto px-4">
        <img src="/images/logos/light.svg" alt="Palilo" className="h-8 mx-auto mb-3" />
        {config && (
          <div className="flex justify-center gap-3 mb-3">
            {Object.entries(config.redes).filter(([, r]) => r.activo).map(([nombre, red]) => (
              <a key={nombre} href={red.url} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-xs hover:bg-white/30 transition"
                title={nombre}>
                {ICONOS[nombre] ?? nombre[0].toUpperCase()}
              </a>
            ))}
          </div>
        )}
        <p className="opacity-80">2026 Palilo — Comida Halal, Pakistaní e India</p>
        {config && <p className="opacity-60 text-xs mt-1">{config.direccion}</p>}
        {config && <p className="opacity-60 text-xs">Lun-Sab {config.horarios.lunes} — Dom {config.horarios.domingo}</p>}
      </div>
    </footer>
  );
}
