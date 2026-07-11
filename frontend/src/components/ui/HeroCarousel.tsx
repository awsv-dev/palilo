'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';

const slides = [
  {
    img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=1200&h=600&fit=crop&q=80',
    title: 'Butter Chicken',
    subtitle: 'Cremoso curry de pollo con especias tradicionales',
  },
  {
    img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=1200&h=600&fit=crop&q=80',
    title: 'Biryani Artesanal',
    subtitle: 'Arroz basmati con carne marinada y azafrán',
  },
  {
    img: 'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=1200&h=600&fit=crop&q=80',
    title: 'Tandoori Chicken',
    subtitle: 'Pollo marinado horneado al carbón',
  },
  {
    img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=1200&h=600&fit=crop&q=80',
    title: 'Curries Auténticos',
    subtitle: 'Sabores de Pakistán e India en cada bocado',
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent((c) => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + slides.length) % slides.length), []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-[75vh] overflow-hidden">
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.img})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">Palilo</h1>
            <p className="text-xl md:text-3xl font-light mb-2 drop-shadow">{slide.title}</p>
            <p className="text-base md:text-lg mb-8 opacity-90 max-w-xl">{slide.subtitle}</p>
            <div className="flex gap-4">
              <Link href="/menu" className="bg-white px-8 py-3 rounded-full font-semibold text-lg transition-transform hover:scale-105" style={{ color: 'var(--color-primario)' }}>
                Ver Menú
              </Link>
              <Link href="/cms" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg transition-transform hover:scale-105">
                CMS
              </Link>
            </div>
          </div>
        </div>
      ))}

      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center hover:bg-white/40 transition text-xl z-20">&lsaquo;</button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur text-white flex items-center justify-center hover:bg-white/40 transition text-xl z-20">&rsaquo;</button>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${i === current ? 'bg-white w-6' : 'bg-white/50'}`}
          />
        ))}
      </div>
    </section>
  );
}
