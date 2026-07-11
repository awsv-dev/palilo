import type { Modificador } from '@/types';

export const modificadores: Modificador[] = [
  {
    id: 1,
    nombre: 'Nivel de Picante',
    tipo: 'picante',
    obligatorio: true,
    opciones: [
      { id: 1, nombre: 'Suave', precio_extra: 0 },
      { id: 2, nombre: 'Medio', precio_extra: 0 },
      { id: 3, nombre: 'Picante', precio_extra: 0 },
      { id: 4, nombre: 'Vindaloo', precio_extra: 1.5 },
    ],
  },
  {
    id: 2,
    nombre: 'Acompanamiento',
    tipo: 'acompanamiento',
    obligatorio: false,
    opciones: [
      { id: 5, nombre: 'Naan de mantequilla', precio_extra: 2.5 },
      { id: 6, nombre: 'Naan de ajo', precio_extra: 3.0 },
      { id: 7, nombre: 'Arroz basmati', precio_extra: 2.0 },
      { id: 8, nombre: 'Arroz jeera', precio_extra: 2.5 },
    ],
  },
];
