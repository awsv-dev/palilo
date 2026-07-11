import { NextResponse } from 'next/server';
import { getPedidos, actualizarEstadoPedido } from '@/lib/data/db';

export async function GET() {
  const data = getPedidos();
  return NextResponse.json({ success: true, data, error: null });
}

export async function PUT(request: Request) {
  const { id, estado, driver_id } = await request.json();
  const actualizado = actualizarEstadoPedido(id, estado, driver_id);
  if (!actualizado) {
    return NextResponse.json({ success: false, data: null, error: { code: 'NOT_FOUND', message: 'Pedido no encontrado' } }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: actualizado, error: null });
}
