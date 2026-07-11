import type { Categoria, Platillo, Modificador, ConfiguracionSitio } from '@/types';
import type { Pedido } from '@/lib/data/db';

type ApiResp<T> = { success: boolean; data: T | null; error: { code: string; message: string } | null };

async function fetchApi<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  const json: ApiResp<T> = await res.json();
  if (!json.success || json.data === null) {
    throw new Error(json.error?.message ?? 'Error desconocido');
  }
  return json.data;
}

export async function getCategorias(): Promise<Categoria[]> {
  return fetchApi('/api/categorias');
}

export async function getPlatillos(categoriaId?: number): Promise<Platillo[]> {
  const params = categoriaId ? `?categoria_id=${categoriaId}` : '';
  return fetchApi(`/api/platillos${params}`);
}

export async function getPlatillo(id: number): Promise<Platillo> {
  return fetchApi(`/api/platillos/${id}`);
}

export async function crearPlatillo(data: Omit<Platillo, 'id'>): Promise<Platillo> {
  return fetchApi('/api/platillos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function actualizarPlatillo(id: number, data: Partial<Platillo>): Promise<Platillo> {
  return fetchApi(`/api/platillos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function eliminarPlatillo(id: number): Promise<void> {
  await fetchApi(`/api/platillos/${id}`, { method: 'DELETE' });
}

export async function getModificadores(): Promise<Modificador[]> {
  return fetchApi('/api/modificadores');
}

export async function getConfiguracion(): Promise<ConfiguracionSitio> {
  return fetchApi('/api/configuracion');
}

export async function updateConfiguracion(data: Partial<ConfiguracionSitio>): Promise<ConfiguracionSitio> {
  return fetchApi('/api/configuracion', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function login(email: string, password: string): Promise<{ token: string; user: { nombre: string; rol: string } }> {
  return fetchApi('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
}

export async function getPedidos(): Promise<Pedido[]> {
  return fetchApi('/api/pedidos');
}

export async function getGaleria(): Promise<string[]> {
  return fetchApi('/api/galeria');
}

export async function updateGaleria(urls: string[]): Promise<string[]> {
  return fetchApi('/api/galeria', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ urls }),
  });
}

export async function actualizarPedido(id: number, estado: Pedido['estado'], driver_id?: number): Promise<Pedido> {
  return fetchApi('/api/pedidos', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, estado, driver_id }),
  });
}
