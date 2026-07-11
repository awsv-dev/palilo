'use client';

import { useEffect, useState, useRef } from 'react';
import { getGaleria, updateGaleria } from '@/lib/api';

export default function GaleriaEditor() {
  const [urls, setUrls] = useState<string[]>([]);
  const [cargando, setCargando] = useState(false);
  const [subiendo, setSubiendo] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    getGaleria().then(setUrls);
  }, []);

  const subir = async (file: File) => {
    setSubiendo(true);
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: form });
    const json = await res.json();
    if (json.success) {
      setUrls((prev) => [...prev, json.data.url]);
    }
    setSubiendo(false);
  };

  const guardar = async () => {
    setCargando(true);
    await updateGaleria(urls);
    setCargando(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Galería de Imágenes</h2>
        <div className="flex gap-2">
          <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) subir(f); }} />
          <button onClick={() => fileRef.current?.click()} disabled={subiendo}
            className="px-4 py-2 rounded-lg text-white font-medium text-sm disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-primario)' }}>
            {subiendo ? 'Subiendo...' : '+ Agregar Imagen'}
          </button>
          <button onClick={guardar} disabled={cargando}
            className="px-4 py-2 rounded-lg border font-medium text-sm">
            {cargando ? 'Guardando...' : 'Guardar'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {urls.map((url, i) => (
          <div key={i} className="relative group rounded-xl overflow-hidden aspect-[4/3] bg-zinc-100">
            <img src={url} alt="" className="w-full h-full object-cover" />
            <button onClick={() => setUrls((prev) => prev.filter((_, j) => j !== i))}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-red-600 text-white text-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              ✕
            </button>
          </div>
        ))}
        <button onClick={() => fileRef.current?.click()}
          className="aspect-[4/3] rounded-xl border-2 border-dashed border-zinc-300 flex items-center justify-center text-zinc-400 hover:border-zinc-500 hover:text-zinc-600 transition-colors">
          + Agregar
        </button>
      </div>
    </div>
  );
}
