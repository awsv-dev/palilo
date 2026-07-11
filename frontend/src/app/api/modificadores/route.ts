import { NextResponse } from 'next/server';
import { getModificadores } from '@/lib/data/db';

export async function GET() {
  const data = getModificadores();
  return NextResponse.json({ success: true, data, error: null });
}
