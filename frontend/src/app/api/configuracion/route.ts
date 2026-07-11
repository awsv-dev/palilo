import { NextResponse } from 'next/server';
import { getConfiguracion, setConfiguracion } from '@/lib/data/db';
import type { ConfiguracionSitio } from '@/types';

export async function GET() {
  const data = getConfiguracion();
  return NextResponse.json({ success: true, data, error: null });
}

export async function PUT(request: Request) {
  const body: Partial<ConfiguracionSitio> = await request.json();
  const data = setConfiguracion(body);
  return NextResponse.json({ success: true, data, error: null });
}
