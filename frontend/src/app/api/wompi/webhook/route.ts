import { NextResponse } from 'next/server';
import { validateWebhook } from '@/lib/wompi-server';
import { crearPedido } from '@/lib/data/db';

export async function POST(request: Request) {
  try {
    const body = await request.text();
    const wompiHash = request.headers.get('wompi_hash');
    if (!wompiHash || !validateWebhook(body, wompiHash)) {
      return NextResponse.json({ success: false, data: null, error: { code: 'INVALID_HASH', message: 'Hash inválido' } }, { status: 401 });
    }
    const data = JSON.parse(body);
    if (data.ResultadoTransaccion !== 'ExitosaAprobada') {
      return NextResponse.json({ success: true, data: { ignorado: true }, error: null });
    }
    const ref = data.EnlacePago?.IdentificadorEnlaceComercio || '';
    const [items, totalStr, cliente, direccion] = ref.split('|');
    if (!items || !cliente) {
      return NextResponse.json({ success: true, data: { ignorado: true }, error: null });
    }
    const pedido = crearPedido({
      cliente,
      items: items.replace(/_/g, ', '),
      total: parseFloat(totalStr || '0'),
      estado: 'pendiente',
      direccion: direccion || '',
      driver_id: null,
    });
    return NextResponse.json({ success: true, data: pedido, error: null });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error desconocido';
    return NextResponse.json({ success: false, data: null, error: { code: 'WEBHOOK_ERROR', message } }, { status: 500 });
  }
}
