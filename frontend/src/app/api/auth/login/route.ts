import { NextResponse } from 'next/server';

const DUMMY_USER = {
  email: 'admin@palilo.com',
  password: 'palilo123',
  nombre: 'Admin Palilo',
  rol: 'admin',
};

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (email === DUMMY_USER.email && password === DUMMY_USER.password) {
    return NextResponse.json({
      success: true,
      data: { token: 'demo-token-palilo', user: { nombre: DUMMY_USER.nombre, rol: DUMMY_USER.rol } },
      error: null,
    });
  }

  return NextResponse.json(
    { success: false, data: null, error: { code: 'INVALID_CREDENTIALS', message: 'Credenciales invalidas' } },
    { status: 401 },
  );
}
