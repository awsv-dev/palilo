'use client';

import { useEffect, useState } from 'react';
import { getGaleria } from '@/lib/api';

export default function Gallery() {
  const [imagenes, setImagenes] = useState<string[]>([]);

  useEffect(() => {
    getGaleria().then(setImagenes);
  }, []);

  if (imagenes.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold text-center mb-4" style={{ color: 'var(--color-primario)' }}>Galería</h2>
      <p className="text-center mb-10 opacity-60">Conoce nuestro ambiente y platillos</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {imagenes.map((url, i) => (
          <a key={i} href={url} target="_blank" rel="noopener noreferrer"
            className="block rounded-xl overflow-hidden aspect-[4/3] bg-zinc-100 hover:opacity-90 transition-opacity">
            <img src={url} alt="" className="w-full h-full object-cover" loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  );
}
