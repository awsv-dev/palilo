import { NextResponse } from 'next/server';
import { validateRedirectHash } from '@/lib/wompi-server';
import { crearPedido } from '@/lib/data/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const identificadorEnlaceComercio = searchParams.get('identificadorEnlaceComercio') || '';
    const idTransaccion = searchParams.get('idTransaccion') || '';
    const idEnlace = searchParams.get('idEnlace') || '';
    const monto = searchParams.get('monto') || '';
    const hash = searchParams.get('hash') || '';

    if (!hash || !validateRedirectHash({ identificadorEnlaceComercio, idTransaccion, idEnlace, monto, hash })) {
      return NextResponse.json({ success: false, data: null, error: { code: 'INVALID_HASH', message: 'Firma inválida' } }, { status: 401 });
    }

    const ref = identificadorEnlaceComercio;
    const [items, totalStr, cliente, direccion] = ref.split('|');
    if (!items || !cliente) {
      return NextResponse.json({ success: false, data: null, error: { code: 'INVALID_REF', message: 'Referencia inválida' } }, { status: 400 });
    }

    const pedido = crearPedido({
      cliente,
      items: items.replace(/_/g, ', '),
      total: parseFloat(totalStr || monto || '0'),
      estado: 'pendiente',
      direccion: direccion || '',
      driver_id: null,
    });

    return NextResponse.json({ success: true, data: pedido, error: null });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error desconocido';
    return NextResponse.json({ success: false, data: null, error: { code: 'VERIFY_ERROR', message } }, { status: 500 });
  }
}
