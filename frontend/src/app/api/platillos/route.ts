import { NextResponse } from 'next/server';
import { getPlatillos, crearPlatillo } from '@/lib/data/db';
import type { Platillo } from '@/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoriaId = searchParams.get('categoria_id');
  let resultado = getPlatillos().filter((p) => p.activo);
  if (categoriaId) {
    resultado = resultado.filter((p) => p.categoria_id === Number(categoriaId));
  }
  return NextResponse.json({ success: true, data: resultado, error: null });
}

export async function POST(request: Request) {
  const body: Omit<Platillo, 'id'> = await request.json();
  const nuevo = crearPlatillo(body);
  return NextResponse.json({ success: true, data: nuevo, error: null }, { status: 201 });
}
