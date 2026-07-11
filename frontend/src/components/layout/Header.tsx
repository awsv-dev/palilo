'use client';

import { useState } from 'react';
import Link from 'next/link';
import { carrito } from '@/lib/carrito';
import { useEffect } from 'react';

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cantidad, setCantidad] = useState(0);

  useEffect(() => {
    const unsub = carrito.subscribe(() => setCantidad(carrito.getCantidadTotal()));
    return unsub;
  }, []);

  const enlaces = [
    { href: '/', label: 'Inicio' },
    { href: '/menu', label: 'Menú' },
    { href: '/cms', label: 'CMS' },
    { href: '/carrito', label: `Carrito${cantidad > 0 ? ` (${cantidad})` : ''}` },
  ];

  return (
    <header className="sticky top-0 z-50 shadow-md" style={{ backgroundColor: 'var(--color-primario)' }}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <img src="/images/logos/light.svg" alt="Palilo" className="h-10" />
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-white text-sm font-medium">
          {enlaces.map((e) => (
            <Link key={e.href} href={e.href}>{e.label}</Link>
          ))}
        </nav>

        <button
          className="md:hidden text-white text-2xl w-10 h-10 flex items-center justify-center"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Menú"
        >
          {menuAbierto ? '✕' : '☰'}
        </button>
      </div>

      {menuAbierto && (
        <div className="md:hidden border-t border-white/20">
          {enlaces.map((e) => (
            <Link key={e.href} href={e.href}
              className="block px-4 py-3 text-white text-sm font-medium hover:bg-white/10 transition"
              onClick={() => setMenuAbierto(false)}>
              {e.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
