'use client';

import { useEffect, useState } from 'react';
import { getConfiguracion } from '@/lib/api';
import type { ConfiguracionSitio } from '@/types';

const DIAS = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'] as const;

export default function RestaurantInfo() {
  const [config, setConfig] = useState<ConfiguracionSitio | null>(null);

  useEffect(() => {
    getConfiguracion().then(setConfig);
  }, []);

  if (!config) return null;

  return (
    <div className="grid md:grid-cols-3 gap-8 text-center text-white">
      <div>
        <h3 className="text-xl font-bold mb-2">Horarios</h3>
        <div className="text-sm opacity-90 space-y-0.5">
          {DIAS.map((dia) => (
            <p key={dia} className="capitalize">{dia}: {config.horarios[dia]}</p>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xl font-bold mb-2">Dirección</h3>
        <p className="text-sm opacity-90">{config.direccion}</p>
        {config.ubicacion.googleMapsUrl && (
          <a href={config.ubicacion.googleMapsUrl} target="_blank" rel="noopener noreferrer"
            className="inline-block mt-2 text-sm underline opacity-80 hover:opacity-100">
            Ver en Google Maps
          </a>
        )}
      </div>
      <div>
        <h3 className="text-xl font-bold mb-2">Delivery</h3>
        <p className="text-sm opacity-90">Pedidos a domicilio</p>
        <p className="text-sm opacity-90">Zona San Salvador</p>
      </div>
    </div>
  );
}
