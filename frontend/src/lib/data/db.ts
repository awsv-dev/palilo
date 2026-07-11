import fs from 'fs';
import path from 'path';
import type { Categoria, Platillo, Modificador, ConfiguracionSitio } from '@/types';
import { categorias as seedCategorias } from './categorias';
import { platillos as seedPlatillos } from './platillos';
import { modificadores as seedModificadores } from './modificadores';
import { configuracionPorDefecto } from './configuracion';

export interface Pedido {
  id: number;
  cliente: string;
  items: string;
  total: number;
  estado: 'pendiente' | 'cocina' | 'listo' | 'camino' | 'entregado' | 'cancelado';
  direccion: string;
  driver_id: number | null;
  created_at: string;
}

interface DbSchema {
  categorias: Categoria[];
  platillos: Platillo[];
  modificadores: Modificador[];
  configuracion: ConfiguracionSitio;
  pedidos: Pedido[];
  galeria: string[];
}

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

function leerDb(): DbSchema {
  try {
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return seedDb();
  }
}

function escribirDb(data: DbSchema): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

function seedDb(): DbSchema {
  const db: DbSchema = {
    categorias: seedCategorias,
    platillos: seedPlatillos,
    modificadores: seedModificadores,
    configuracion: JSON.parse(JSON.stringify(configuracionPorDefecto)),
    pedidos: [
      { id: 1, cliente: 'Carlos Martínez', items: 'Butter Chicken x2, Naan de ajo x1', total: 27.0, estado: 'pendiente', direccion: 'Colonia Escalón, Calle 1 #25', driver_id: null, created_at: '2026-07-10 12:30' },
      { id: 2, cliente: 'Ana López', items: 'Chicken Biryani x1, Arroz basmati x1', total: 13.0, estado: 'cocina', direccion: 'Merliot, Residencial Las Palmas', driver_id: null, created_at: '2026-07-10 12:15' },
      { id: 3, cliente: 'Pedro García', items: 'Beef Nihari x1, Naan mantequilla x2', total: 18.0, estado: 'listo', direccion: 'San Benito, Condominio A', driver_id: 1, created_at: '2026-07-10 11:50' },
      { id: 4, cliente: 'María Hernández', items: 'Tandoori Chicken x1, Mango Lassi x1', total: 17.5, estado: 'camino', direccion: 'Santa Elena, Calle 3', driver_id: 1, created_at: '2026-07-10 11:20' },
      { id: 5, cliente: 'José Rodríguez', items: 'Dal Makhani x1, Roti x3', total: 13.5, estado: 'entregado', direccion: 'Zona Rosa, Edificio B', driver_id: 2, created_at: '2026-07-10 10:00' },
    ],
    galeria: [
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=600&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600&q=80',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    ],
  };
  escribirDb(db);
  return db;
}

export function getCategorias(): Categoria[] {
  return leerDb().categorias;
}

export function getPlatillos(): Platillo[] {
  return leerDb().platillos;
}

export function getPlatillo(id: number): Platillo | undefined {
  return leerDb().platillos.find((p) => p.id === id);
}

export function crearPlatillo(data: Omit<Platillo, 'id'>): Platillo {
  const db = leerDb();
  const maxId = db.platillos.reduce((max, p) => Math.max(max, p.id), 0);
  const nuevo: Platillo = { ...data, id: maxId + 1 };
  db.platillos.push(nuevo);
  escribirDb(db);
  return nuevo;
}

export function actualizarPlatillo(id: number, data: Partial<Platillo>): Platillo | null {
  const db = leerDb();
  const idx = db.platillos.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.platillos[idx] = { ...db.platillos[idx], ...data };
  escribirDb(db);
  return db.platillos[idx];
}

export function eliminarPlatillo(id: number): boolean {
  const db = leerDb();
  const idx = db.platillos.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  db.platillos.splice(idx, 1);
  escribirDb(db);
  return true;
}

export function getModificadores(): Modificador[] {
  return leerDb().modificadores;
}

export function getConfiguracion(): ConfiguracionSitio {
  return leerDb().configuracion;
}

export function setConfiguracion(parcial: Partial<ConfiguracionSitio>): ConfiguracionSitio {
  const db = leerDb();
  db.configuracion = {
    ...db.configuracion,
    ...parcial,
    colores: { ...db.configuracion.colores, ...(parcial.colores ?? {}) },
    logos: { ...db.configuracion.logos, ...(parcial.logos ?? {}) },
  };
  escribirDb(db);
  return db.configuracion;
}

export function getPedidos(): Pedido[] {
  return leerDb().pedidos;
}

export function crearPedido(pedido: Omit<Pedido, 'id' | 'created_at'>): Pedido {
  const db = leerDb();
  const maxId = db.pedidos.reduce((max, p) => Math.max(max, p.id), 0);
  const ahora = new Date();
  const created_at = `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, '0')}-${String(ahora.getDate()).padStart(2, '0')} ${String(ahora.getHours()).padStart(2, '0')}:${String(ahora.getMinutes()).padStart(2, '0')}`;
  const nuevo: Pedido = { ...pedido, id: maxId + 1, created_at };
  db.pedidos.push(nuevo);
  escribirDb(db);
  return nuevo;
}

export function getGaleria(): string[] {
  return leerDb().galeria;
}

export function setGaleria(urls: string[]): string[] {
  const db = leerDb();
  db.galeria = urls;
  escribirDb(db);
  return db.galeria;
}

export function actualizarEstadoPedido(id: number, estado: Pedido['estado'], driver_id?: number): Pedido | null {
  const db = leerDb();
  const idx = db.pedidos.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.pedidos[idx].estado = estado;
  if (driver_id !== undefined) db.pedidos[idx].driver_id = driver_id;
  escribirDb(db);
  return db.pedidos[idx];
}
