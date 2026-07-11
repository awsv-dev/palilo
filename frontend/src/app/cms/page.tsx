'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth, DEMO_CREDENTIALS } from '@/lib/cms/AuthContext';
import Link from 'next/link';

export default function CmsLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { iniciarSesion, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.push('/cms/dashboard');
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await iniciarSesion(email, password);
      router.push('/cms/dashboard');
    } catch {
      setError('Credenciales inválidas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <img src="/images/logos/color.svg" alt="Palilo" className="h-12 mx-auto mb-3" />
          <h1 className="text-2xl font-bold" style={{ color: 'var(--color-primario)' }}>CMS Palilo</h1>
          <p className="text-sm opacity-50 mt-1">Inicia sesión para administrar</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Correo electrónico"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2"
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2"
            required
          />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg text-white font-medium disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-primario)' }}
          >
            {loading ? 'Ingresando...' : 'Ingresar'}
          </button>
        </form>
        <div className="mt-4 text-xs text-center opacity-40 space-y-1">
          <p>Demo: {DEMO_CREDENTIALS.email} / {DEMO_CREDENTIALS.password}</p>
        </div>
        <Link href="/" className="block text-center text-sm mt-4 underline opacity-50">Volver al sitio</Link>
      </div>
    </div>
  );
}
