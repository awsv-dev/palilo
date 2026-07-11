import { NextResponse } from 'next/server';
import { getCategorias } from '@/lib/data/db';

export async function GET() {
  const data = getCategorias();
  return NextResponse.json({ success: true, data, error: null });
}
