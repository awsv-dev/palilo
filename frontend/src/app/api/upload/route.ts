import { NextResponse } from 'next/server';
import sharp from 'sharp';
import path from 'path';
import fs from 'fs';

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');
const MAX_SIZE = 2 * 1024 * 1024; // 2 MB
const MAX_WIDTH = 1200;

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    if (!file) {
      return NextResponse.json({ success: false, data: null, error: { code: 'NO_FILE', message: 'No se envió ninguna imagen' } }, { status: 400 });
    }
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ success: false, data: null, error: { code: 'INVALID_TYPE', message: 'Solo se permiten imágenes' } }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ success: false, data: null, error: { code: 'FILE_TOO_LARGE', message: 'La imagen no debe superar los 2 MB' } }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
    const outputPath = path.join(UPLOAD_DIR, name);

    await sharp(buffer)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(outputPath);

    return NextResponse.json({ success: true, data: { url: `/uploads/${name}` }, error: null });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error desconocido';
    return NextResponse.json({ success: false, data: null, error: { code: 'UPLOAD_ERROR', message } }, { status: 500 });
  }
}
