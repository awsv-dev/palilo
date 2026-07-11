'use client';

import { useEffect, useState, useRef } from 'react';
import { getCategorias, getPlatillos, crearPlatillo, actualizarPlatillo, eliminarPlatillo } from '@/lib/api';
import type { Categoria, Platillo } from '@/types';

export default function MenuEditor() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [platillos, setPlatillos] = useState<Platillo[]>([]);
  const [editando, setEditando] = useState<Partial<Platillo> | null>(null);
  const [creando, setCreando] = useState(false);
  const [subiendo, setSubiendo] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const cargar = async () => {
    setCategorias(await getCategorias());
    setPlatillos(await getPlatillos());
  };

  useEffect(() => { cargar(); }, []);

  const toggleActivo = async (p: Platillo) => {
    await actualizarPlatillo(p.id, { activo: !p.activo });
    cargar();
  };

  const guardarEdicion = async () => {
    if (!editando || !editando.id) return;
    await actualizarPlatillo(editando.id, editando);
    setEditando(null);
    cargar();
  };

  const guardarNuevo = async () => {
    if (!creando || !editando) return;
    await crearPlatillo(editando as Omit<Platillo, 'id'>);
    setCreando(false);
    setEditando(null);
    cargar();
  };

  const eliminar = async (id: number) => {
    if (!confirm('¿Eliminar este platillo?')) return;
    await eliminarPlatillo(id);
    cargar();
  };

  const subirImagen = async (file: File) => {
    setSubiendo(true);
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: form });
    const json = await res.json();
    if (json.success && editando) {
      setEditando({ ...editando, imagen_url: json.data.url });
    }
    setSubiendo(false);
  };

  const abrirEdicion = (p: Platillo) => {
    setEditando({ ...p });
    setCreando(false);
  };

  const abrirNuevo = () => {
    setEditando({ nombre: '', descripcion: '', precio: 0, categoria_id: categorias[0]?.id ?? 1, tags: [], activo: true, imagen_url: '', modificador_ids: [1, 2] });
    setCreando(true);
  };

  const catNombre = (id: number) => categorias.find((c) => c.id === id)?.nombre ?? '—';

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Gestión del Menú</h2>
        <button onClick={abrirNuevo} className="px-4 py-2 rounded-lg text-white font-medium text-sm" style={{ backgroundColor: 'var(--color-primario)' }}>
          + Nuevo Platillo
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left" style={{ backgroundColor: 'var(--color-primario)', color: '#fff' }}>
              <th className="p-3">ID</th>
              <th className="p-3">Nombre</th>
              <th className="p-3">Categoría</th>
              <th className="p-3">Precio</th>
              <th className="p-3">Tags</th>
              <th className="p-3">Disponible</th>
              <th className="p-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {platillos.map((p) => (
              <tr key={p.id} className="border-b hover:bg-zinc-50">
                <td className="p-3">{p.id}</td>
                <td className="p-3 font-medium">{p.nombre}</td>
                <td className="p-3">{catNombre(p.categoria_id)}</td>
                <td className="p-3">${p.precio.toFixed(2)}</td>
                <td className="p-3">
                  <div className="flex gap-1 flex-wrap">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-zinc-200">{t}</span>
                    ))}
                  </div>
                </td>
                <td className="p-3">
                  <button onClick={() => toggleActivo(p)} className={`px-3 py-1 rounded-full text-xs font-medium ${p.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {p.activo ? 'Sí' : 'No'}
                  </button>
                </td>
                <td className="p-3 flex gap-1">
                  <button onClick={() => abrirEdicion(p)} className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">Editar</button>
                  <button onClick={() => eliminar(p.id)} className="px-2 py-1 text-xs rounded bg-red-100 text-red-700">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(editando && (creando || editando.id)) && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => { setEditando(null); setCreando(false); }}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-4">{creando ? 'Nuevo Platillo' : 'Editar Platillo'}</h3>
            <div className="space-y-3">
              <input className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="Nombre" value={editando.nombre ?? ''} onChange={(e) => setEditando({ ...editando, nombre: e.target.value })} />
              <textarea className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="Descripción" rows={3} value={editando.descripcion ?? ''} onChange={(e) => setEditando({ ...editando, descripcion: e.target.value })} />
              <div className="flex gap-3">
                <select className="flex-1 px-3 py-2 border rounded-lg text-sm" value={editando.categoria_id ?? ''} onChange={(e) => setEditando({ ...editando, categoria_id: Number(e.target.value) })}>
                  {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
                <input className="w-32 px-3 py-2 border rounded-lg text-sm" type="number" step="0.01" placeholder="Precio" value={editando.precio ?? ''} onChange={(e) => setEditando({ ...editando, precio: Number(e.target.value) })} />
              </div>
              <div>
                <p className="text-sm font-medium mb-1">Imagen</p>
                <div className="flex items-center gap-3">
                  {editando.imagen_url && (
                    <img src={editando.imagen_url} alt="" className="w-16 h-16 rounded-lg object-cover border" />
                  )}
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) subirImagen(f); }} />
                  <button type="button" onClick={() => fileRef.current?.click()} disabled={subiendo}
                    className="px-3 py-1.5 text-sm rounded-lg border hover:bg-zinc-50 disabled:opacity-50">
                    {subiendo ? 'Subiendo...' : 'Subir foto'}
                  </button>
                  <input className="flex-1 px-3 py-2 border rounded-lg text-sm" placeholder="O URL de imagen" value={editando.imagen_url ?? ''} onChange={(e) => setEditando({ ...editando, imagen_url: e.target.value })} />
                </div>
              </div>
              <input className="w-full px-3 py-2 border rounded-lg text-sm" placeholder="Tags separados por coma (Ej: Vegano, 100% Halal)" value={(editando.tags ?? []).join(', ')} onChange={(e) => setEditando({ ...editando, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })} />
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => { setEditando(null); setCreando(false); }} className="flex-1 py-2.5 rounded-lg border font-medium text-sm">Cancelar</button>
              <button onClick={creando ? guardarNuevo : guardarEdicion} className="flex-1 py-2.5 rounded-lg text-white font-medium text-sm" style={{ backgroundColor: 'var(--color-primario)' }}>
                {creando ? 'Crear' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
