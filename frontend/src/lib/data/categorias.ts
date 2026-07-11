import type { Categoria } from '@/types';

export const categorias: Categoria[] = [
  { id: 1, nombre: 'Entradas', slug: 'entradas', descripcion: 'Para abrir el apetito', orden: 1, activo: true },
  { id: 2, nombre: 'Curries', slug: 'curries', descripcion: 'Platos tradicionales en salsa', orden: 2, activo: true },
  { id: 3, nombre: 'Tandoori', slug: 'tandoori', descripcion: 'Coccion en horno de barro', orden: 3, activo: true },
  { id: 4, nombre: 'Biryani', slug: 'biryani', descripcion: 'Arroz especiado con carne o verduras', orden: 4, activo: true },
  { id: 5, nombre: 'Acompañamientos', slug: 'acompanamientos', descripcion: 'Pan, arroz y mas', orden: 5, activo: true },
  { id: 6, nombre: 'Bebidas', slug: 'bebidas', descripcion: 'Refrescantes y tradicionales', orden: 6, activo: true },
  { id: 7, nombre: 'Postres', slug: 'postres', descripcion: 'Dulces tipicos', orden: 7, activo: true },
];
