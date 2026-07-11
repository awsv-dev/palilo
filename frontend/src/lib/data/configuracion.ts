import type { ConfiguracionSitio } from '@/types';

export const configuracionPorDefecto: ConfiguracionSitio = {
  colores: {
    primario: '#005d30',
    secundario: '#a68844',
    fondo: '#1a1a1a',
    texto: '#1a1a1a',
  },
  logos: {
    header: '/images/logos/color.svg',
    footer: '/images/logos/multi-color.svg',
    favicon: '/images/logos/color.svg',
  },
  redes: {
    facebook: { url: 'https://facebook.com/palilo', activo: true },
    instagram: { url: 'https://instagram.com/palilo', activo: true },
    twitter: { url: 'https://twitter.com/palilo', activo: false },
    tiktok: { url: 'https://tiktok.com/@palilo', activo: true },
  },
  horarios: {
    lunes: '11:00 — 22:00',
    martes: '11:00 — 22:00',
    miercoles: '11:00 — 22:00',
    jueves: '11:00 — 22:00',
    viernes: '11:00 — 22:00',
    sabado: '11:00 — 22:00',
    domingo: '12:00 — 20:00',
  },
  direccion: 'Colonia Escalón, Calle El Mirador #25, San Salvador',
  ubicacion: {
    lat: 13.6929,
    lng: -89.2182,
    googleMapsUrl: 'https://maps.google.com/?q=13.6929,-89.2182',
  },
};

let configActual: ConfiguracionSitio = JSON.parse(JSON.stringify(configuracionPorDefecto));

export function obtenerConfiguracion(): ConfiguracionSitio {
  return configActual;
}

function mergeDeep(target: Record<string, unknown>, source: Record<string, unknown>): Record<string, unknown> {
  for (const key of Object.keys(source)) {
    if (source[key] !== null && typeof source[key] === 'object' && !Array.isArray(source[key])) {
      target[key] = mergeDeep((target[key] as Record<string, unknown>) ?? {}, source[key] as Record<string, unknown>);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

export function actualizarConfiguracion(parcial: Partial<ConfiguracionSitio>): ConfiguracionSitio {
  configActual = mergeDeep(JSON.parse(JSON.stringify(configActual)), parcial as Record<string, unknown>) as unknown as ConfiguracionSitio;
  return configActual;
}
