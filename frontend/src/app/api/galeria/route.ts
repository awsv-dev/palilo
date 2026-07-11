import { NextResponse } from 'next/server';
import { getGaleria, setGaleria } from '@/lib/data/db';

export async function GET() {
  const data = getGaleria();
  return NextResponse.json({ success: true, data, error: null });
}

export async function PUT(request: Request) {
  const { urls } = await request.json();
  if (!Array.isArray(urls)) {
    return NextResponse.json({ success: false, data: null, error: { code: 'VALIDATION_ERROR', message: 'urls debe ser un arreglo' } }, { status: 400 });
  }
  const data = setGaleria(urls);
  return NextResponse.json({ success: true, data, error: null });
}
