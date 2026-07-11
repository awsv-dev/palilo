'use client';

import { useEffect, useState } from 'react';
import { getPedidos, actualizarPedido } from '@/lib/api';
import type { Pedido } from '@/lib/data/db';

const SIGUIENTE_ESTADO: Record<Pedido['estado'], Pedido['estado'] | null> = {
  pendiente: 'cocina',
  cocina: 'listo',
  listo: 'camino',
  camino: 'entregado',
  entregado: null,
  cancelado: null,
};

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

export default function OrderManager() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  const cargar = async () => setPedidos(await getPedidos());
  useEffect(() => { cargar(); }, []);

  const avanzar = async (p: Pedido) => {
    const sig = SIGUIENTE_ESTADO[p.estado];
    if (!sig) return;
    await actualizarPedido(p.id, sig);
    cargar();
  };

  const cancelar = async (p: Pedido) => {
    if (!confirm('¿Cancelar este pedido?')) return;
    await actualizarPedido(p.id, 'cancelado');
    cargar();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Gestión de Pedidos</h2>
      <div className="space-y-3">
        {pedidos.map((p) => (
          <div key={p.id} className="bg-white rounded-xl p-4 shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold">#{p.id}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ESTADO_COLOR[p.estado]}`}>
                    {ESTADO_TEXTO[p.estado]}
                  </span>
                </div>
                <p className="font-medium">{p.cliente}</p>
                <p className="text-sm opacity-60">{p.items}</p>
                <p className="text-xs opacity-40">{p.direccion}</p>
                <p className="text-xs opacity-40">{p.created_at}</p>
              </div>
              <div className="text-right">
                <p className="font-bold" style={{ color: 'var(--color-primario)' }}>${p.total.toFixed(2)}</p>
                <div className="flex gap-1 mt-2">
                  {SIGUIENTE_ESTADO[p.estado] && (
                    <button onClick={() => avanzar(p)} className="px-3 py-1 text-xs rounded-lg text-white" style={{ backgroundColor: 'var(--color-primario)' }}>
                      {ESTADO_TEXTO[SIGUIENTE_ESTADO[p.estado]!]}
                    </button>
                  )}
                  {p.estado === 'pendiente' && (
                    <button onClick={() => cancelar(p)} className="px-3 py-1 text-xs rounded-lg bg-red-100 text-red-700">Cancelar</button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
