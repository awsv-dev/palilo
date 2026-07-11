import { NextResponse } from 'next/server';
import { getPlatillo, actualizarPlatillo, eliminarPlatillo } from '@/lib/data/db';
import type { Platillo } from '@/types';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const platillo = getPlatillo(Number(id));
  if (!platillo) {
    return NextResponse.json({ success: false, data: null, error: { code: 'NOT_FOUND', message: 'Platillo no encontrado' } }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: platillo, error: null });
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body: Partial<Platillo> = await request.json();
  const actualizado = actualizarPlatillo(Number(id), body);
  if (!actualizado) {
    return NextResponse.json({ success: false, data: null, error: { code: 'NOT_FOUND', message: 'Platillo no encontrado' } }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: actualizado, error: null });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const eliminado = eliminarPlatillo(Number(id));
  if (!eliminado) {
    return NextResponse.json({ success: false, data: null, error: { code: 'NOT_FOUND', message: 'Platillo no encontrado' } }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: null, error: null });
}
