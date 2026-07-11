'use client';

import { useEffect, useState } from 'react';
import { getPedidos, actualizarPedido } from '@/lib/api';
import type { Pedido } from '@/lib/data/db';

const ESTADO_COLOR: Record<Pedido['estado'], string> = {
  pendiente: 'bg-yellow-100 text-yellow-800',
  cocina: 'bg-orange-100 text-orange-800',
  listo: 'bg-blue-100 text-blue-800',
  camino: 'bg-purple-100 text-purple-800',
  entregado: 'bg-green-100 text-green-800',
  cancelado: 'bg-red-100 text-red-800',
};

const ESTADO_TEXTO: Record<Pedido['estado'], string> = {
  pendiente: 'Pendiente',
  cocina: 'En Cocina',
  listo: 'Listo',
  camino: 'En Camino',
  entregado: 'Entregado',
  cancelado: 'Cancelado',
};

export default function DriverView() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  const cargar = async () => setPedidos(await getPedidos());
  useEffect(() => { cargar(); }, []);

  const asignados = pedidos.filter((p) => p.driver_id === 1 && p.estado !== 'entregado' && p.estado !== 'cancelado');
  const disponibles = pedidos.filter((p) => p.estado === 'listo' && !p.driver_id);
  const historial = pedidos.filter((p) => p.driver_id === 1 && (p.estado === 'entregado' || p.estado === 'cancelado'));

  const tomarPedido = async (id: number) => {
    await actualizarPedido(id, 'camino', 1);
    cargar();
  };

  const entregar = async (id: number) => {
    await actualizarPedido(id, 'entregado');
    cargar();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Panel de Repartidor</h2>

      <h3 className="font-semibold mb-2" style={{ color: 'var(--color-primario)' }}>Mis Pedidos Asignados</h3>
      {asignados.length === 0 ? (
        <p className="text-sm opacity-50 mb-6">No tienes pedidos asignados</p>
      ) : (
        <div className="space-y-3 mb-6">
          {asignados.map((p) => (
            <div key={p.id} className="bg-white rounded-xl p-4 shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold">#{p.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ESTADO_COLOR[p.estado]}`}>{ESTADO_TEXTO[p.estado]}</span>
                  </div>
                  <p className="font-medium">{p.cliente}</p>
                  <p className="text-sm opacity-60">{p.items}</p>
                  <p className="text-xs opacity-40">{p.direccion}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold" style={{ color: 'var(--color-primario)' }}>${p.total.toFixed(2)}</p>
                  {p.estado === 'camino' && (
                    <button onClick={() => entregar(p.id)} className="mt-2 px-3 py-1 text-xs rounded-lg text-white" style={{ backgroundColor: 'var(--color-primario)' }}>
                      Marcar Entregado
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <h3 className="font-semibold mb-2 text-green-700">Pedidos Listos para Recoger</h3>
      {disponibles.length === 0 ? (
        <p className="text-sm opacity-50 mb-6">No hay pedidos listos</p>
      ) : (
        <div className="space-y-3 mb-6">
          {disponibles.map((p) => (
            <div key={p.id} className="bg-white rounded-xl p-4 shadow-md border-l-4" style={{ borderLeftColor: 'var(--color-primario)' }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold">#{p.id} — {p.cliente}</p>
                  <p className="text-sm opacity-60">{p.items}</p>
                  <p className="text-xs opacity-40">{p.direccion}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold" style={{ color: 'var(--color-primario)' }}>${p.total.toFixed(2)}</p>
                  <button onClick={() => tomarPedido(p.id)} className="mt-2 px-3 py-1 text-xs rounded-lg text-white" style={{ backgroundColor: 'var(--color-primario)' }}>
                    Tomar Pedido
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <details className="text-sm opacity-60">
        <summary className="cursor-pointer">Historial ({historial.length})</summary>
        <div className="mt-2 space-y-1">
          {historial.map((p) => (
            <p key={p.id}>#{p.id} — {p.cliente} — ${p.total.toFixed(2)} — {ESTADO_TEXTO[p.estado]}</p>
          ))}
        </div>
      </details>
    </div>
  );
}
