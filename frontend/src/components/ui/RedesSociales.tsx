'use client';

import { useEffect, useState } from 'react';
import type { ConfiguracionSitio } from '@/types';
import { getConfiguracion } from '@/lib/api';

const ICONOS: Record<string, string> = {
  facebook: 'fb',
  instagram: 'ig',
  twitter: '𝕏',
  tiktok: 'tt',
};

export default function RedesSociales() {
  const [config, setConfig] = useState<ConfiguracionSitio | null>(null);

  useEffect(() => {
    getConfiguracion().then(setConfig);
  }, []);

  if (!config) return null;

  const redesActivas = Object.entries(config.redes).filter(([, r]) => r.activo);
  if (redesActivas.length === 0) return null;

  return (
    <section className="py-12 text-center border-t" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
      <div className="max-w-4xl mx-auto px-4">
        <p className="text-sm opacity-60 mb-4">Síguenos en redes sociales</p>
        <div className="flex justify-center gap-4">
          {redesActivas.map(([nombre, red]) => (
            <a
              key={nombre}
              href={red.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-transform hover:scale-110"
              style={{ backgroundColor: 'var(--color-primario)', color: '#fff' }}
              title={nombre}
            >
              {ICONOS[nombre] ?? nombre[0].toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
