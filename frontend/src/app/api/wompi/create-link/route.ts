import { NextResponse } from 'next/server';
import { createPaymentLink } from '@/lib/wompi-server';

export async function POST(request: Request) {
  try {
    const { monto, nombreProducto, identificadorEnlaceComercio, urlRedirect, urlWebhook } = await request.json();
    if (!monto || !nombreProducto || !identificadorEnlaceComercio) {
      return NextResponse.json({ success: false, data: null, error: { code: 'VALIDATION_ERROR', message: 'Faltan campos requeridos' } }, { status: 400 });
    }
    const result = await createPaymentLink({ identificadorEnlaceComercio, monto, nombreProducto, urlRedirect: urlRedirect || '', urlWebhook: urlWebhook || '' });
    return NextResponse.json({ success: true, data: result, error: null });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error desconocido';
    return NextResponse.json({ success: false, data: null, error: { code: 'WOMPI_ERROR', message } }, { status: 500 });
  }
}
