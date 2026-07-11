'use client';

import { useEffect, useState } from 'react';
import { getCategorias, getPlatillos, getModificadores } from '@/lib/api';
import type { Categoria, Platillo, Modificador, OpcionModificador } from '@/types';
import DishImage from '@/components/ui/DishImage';
import { carrito } from '@/lib/carrito';

export default function MenuPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [platillos, setPlatillos] = useState<Platillo[]>([]);
  const [modificadores, setModificadores] = useState<Modificador[]>([]);
  const [activa, setActiva] = useState<number | null>(null);
  const [busqueda, setBusqueda] = useState('');
  const [modal, setModal] = useState<{ platillo: Platillo } | null>(null);
  const [picante, setPicante] = useState<OpcionModificador | null>(null);
  const [acompanamiento, setAcompanamiento] = useState<OpcionModificador | null>(null);
  const [cantidadModal, setCantidadModal] = useState(1);

  useEffect(() => {
    getCategorias().then((cats) => {
      setCategorias(cats);
      if (cats.length > 0) setActiva(cats[0].id);
    });
    getPlatillos().then(setPlatillos);
    getModificadores().then(setModificadores);
  }, []);

  const filtrados = platillos.filter((p) => p.categoria_id === activa && (!busqueda || p.nombre.toLowerCase().includes(busqueda.toLowerCase()) || p.descripcion.toLowerCase().includes(busqueda.toLowerCase()) || p.tags.some((t) => t.toLowerCase().includes(busqueda.toLowerCase()))));
  const modificadorPicante = modificadores.find((m) => m.tipo === 'picante');
  const modificadorAcomp = modificadores.find((m) => m.tipo === 'acompanamiento');

  const abrirModal = (platillo: Platillo) => {
    setPicante(modificadorPicante?.opciones[0] ?? null);
    setAcompanamiento(null);
    setCantidadModal(1);
    setModal({ platillo });
  };

  const agregarAlCarrito = () => {
    if (!modal) return;
    carrito.agregar({
      platillo: modal.platillo,
      cantidad: cantidadModal,
      picante: modificadorPicante?.obligatorio ? picante : null,
      acompanamiento: acompanamiento,
    });
    setModal(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-primario)' }}>Nuestro Menú</h1>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        {categorias.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiva(cat.id)}
            className="px-5 py-2 rounded-full text-sm font-medium transition-all"
            style={{
              backgroundColor: activa === cat.id ? 'var(--color-primario)' : '#e5e7eb',
              color: activa === cat.id ? '#fff' : 'var(--color-texto)',
            }}
          >
            {cat.nombre}
          </button>
        ))}
        <input type="text" placeholder="Buscar platillo..."
          value={busqueda} onChange={(e) => setBusqueda(e.target.value)}
          className="ml-auto px-4 py-2 rounded-full border text-sm bg-white min-w-[200px]"
          style={{ color: 'var(--color-texto)' }} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtrados.map((platillo) => (
          <div key={platillo.id} className="rounded-xl overflow-hidden shadow-md bg-white transition-transform hover:scale-[1.02]">
            <DishImage name={platillo.nombre} src={platillo.imagen_url} />
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-lg">{platillo.nombre}</h3>
                <span className="font-bold" style={{ color: 'var(--color-primario)' }}>${platillo.precio.toFixed(2)}</span>
              </div>
              <p className="text-sm mb-3 opacity-70">{platillo.descripcion}</p>
              <div className="flex gap-1 mb-4 flex-wrap">
                {platillo.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--color-secundario)', color: '#fff' }}>
                    {tag}
                  </span>
                ))}
              </div>
              <button
                onClick={() => abrirModal(platillo)}
                className="w-full py-2 rounded-lg text-white font-medium transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--color-primario)' }}
              >
                Agregar
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtrados.length === 0 && (
        <p className="text-center py-20 opacity-50">No hay platillos en esta categoría</p>
      )}

      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-4">{modal.platillo.nombre}</h2>
            <p className="text-sm mb-4 opacity-70">{modal.platillo.descripcion}</p>
            <p className="text-2xl font-bold mb-4" style={{ color: 'var(--color-primario)' }}>${(modal.platillo.precio * cantidadModal).toFixed(2)}</p>

            <div className="flex items-center gap-4 mb-4">
              <span className="font-medium">Cantidad</span>
              <div className="flex items-center gap-3">
                <button onClick={() => setCantidadModal(Math.max(1, cantidadModal - 1))}
                  className="w-8 h-8 rounded-full border text-lg flex items-center justify-center hover:bg-gray-100">-</button>
                <span className="w-8 text-center font-bold text-lg">{cantidadModal}</span>
                <button onClick={() => setCantidadModal(cantidadModal + 1)}
                  className="w-8 h-8 rounded-full border text-lg flex items-center justify-center hover:bg-gray-100">+</button>
              </div>
            </div>

            {modificadorPicante && (
              <div className="mb-4">
                <p className="font-medium mb-2">{modificadorPicante.nombre}</p>
                <div className="flex gap-2 flex-wrap">
                  {modificadorPicante.opciones.map((op) => (
                    <button
                      key={op.id}
                      onClick={() => setPicante(op)}
                      className="px-3 py-1.5 rounded-full text-sm border transition-all"
                      style={{
                        borderColor: picante?.id === op.id ? 'var(--color-primario)' : '#d1d5db',
                        backgroundColor: picante?.id === op.id ? 'var(--color-primario)' : 'transparent',
                        color: picante?.id === op.id ? '#fff' : 'var(--color-texto)',
                      }}
                    >
                      {op.nombre}{op.precio_extra > 0 ? ` (+$${op.precio_extra.toFixed(2)})` : ''}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {modificadorAcomp && (
              <div className="mb-6">
                <p className="font-medium mb-2">{modificadorAcomp.nombre} (opcional)</p>
                <div className="flex gap-2 flex-wrap">
                  {modificadorAcomp.opciones.map((op) => (
                    <button
                      key={op.id}
                      onClick={() => setAcompanamiento(acompanamiento?.id === op.id ? null : op)}
                      className="px-3 py-1.5 rounded-full text-sm border transition-all"
                      style={{
                        borderColor: acompanamiento?.id === op.id ? 'var(--color-secundario)' : '#d1d5db',
                        backgroundColor: acompanamiento?.id === op.id ? 'var(--color-secundario)' : 'transparent',
                        color: acompanamiento?.id === op.id ? '#fff' : 'var(--color-texto)',
                      }}
                    >
                      {op.nombre}{op.precio_extra > 0 ? ` (+$${op.precio_extra.toFixed(2)})` : ''}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => setModal(null)} className="flex-1 py-2.5 rounded-lg border font-medium">
                Cancelar
              </button>
              <button
                onClick={agregarAlCarrito}
                className="flex-1 py-2.5 rounded-lg text-white font-medium"
                style={{ backgroundColor: 'var(--color-primario)' }}
              >
                Agregar ({cantidadModal}) al Carrito
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
