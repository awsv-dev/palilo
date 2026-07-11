'use client';

import { useState, useEffect } from 'react';
import { carrito, type CarritoItem } from '@/lib/carrito';
import Link from 'next/link';

export default function CarritoPage() {
  const [items, setItems] = useState<CarritoItem[]>([]);
  const [cliente, setCliente] = useState('');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsub = carrito.subscribe(() => setItems([...carrito.getItems()]));
    setItems([...carrito.getItems()]);
    return unsub;
  }, []);

  const total = items.reduce((sum, item) => {
    const extras = (item.picante?.precio_extra ?? 0) + (item.acompanamiento?.precio_extra ?? 0);
    return sum + (item.platillo.precio + extras) * item.cantidad;
  }, 0);

  const itemSummary = items
    .map((i) => `${i.platillo.nombre} x${i.cantidad}${i.picante ? ` (${i.picante.nombre})` : ''}${i.acompanamiento ? ` +${i.acompanamiento.nombre}` : ''}`)
    .join(', ');

  const pagarConWompi = async () => {
    if (!cliente.trim() || !direccion.trim()) {
      setError('Completa tu nombre y dirección');
      return;
    }
    setCargando(true);
    setError('');
    try {
      const ref = `${itemSummary.replace(/, /g, '_')}|${total.toFixed(2)}|${cliente.trim()}|${direccion.trim()}`;
      const baseUrl = window.location.origin;
      const res = await fetch('/api/wompi/create-link', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identificadorEnlaceComercio: ref,
          monto: total,
          nombreProducto: `Pedido Palilo - ${cliente.trim()}`,
          urlRedirect: `${baseUrl}/checkout/success`,
          urlWebhook: `${baseUrl}/api/wompi/webhook`,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.error?.message || 'Error al crear pago');
      carrito.limpiar();
      window.location.href = json.data.urlEnlace;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error de conexión');
      setCargando(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-primario)' }}>Tu Carrito</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="opacity-50 mb-4">Tu carrito está vacío</p>
          <Link href="/menu" className="inline-block px-6 py-3 rounded-lg text-white font-medium" style={{ backgroundColor: 'var(--color-primario)' }}>
            Ver Menú
          </Link>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
            {items.map((item, i) => {
              const extras = (item.picante?.precio_extra ?? 0) + (item.acompanamiento?.precio_extra ?? 0);
              return (
                <div key={i} className="flex items-center justify-between p-4 border-b last:border-b-0">
                  <div className="flex-1">
                    <p className="font-medium">{item.platillo.nombre}</p>
                    <p className="text-xs opacity-60">
                      {item.picante && `${item.picante.nombre}`}
                      {item.acompanamiento && ` + ${item.acompanamiento.nombre}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => carrito.actualizarCantidad(i, item.cantidad - 1)}
                        className="w-7 h-7 rounded-full border text-sm flex items-center justify-center hover:bg-gray-100">-</button>
                      <span className="w-6 text-center text-sm">{item.cantidad}</span>
                      <button onClick={() => carrito.actualizarCantidad(i, item.cantidad + 1)}
                        className="w-7 h-7 rounded-full border text-sm flex items-center justify-center hover:bg-gray-100">+</button>
                    </div>
                    <span className="font-medium w-20 text-right">${((item.platillo.precio + extras) * item.cantidad).toFixed(2)}</span>
                  </div>
                </div>
              );
            })}
            <div className="p-4 flex justify-between items-center font-bold text-lg border-t">
              <span>Total</span>
              <span style={{ color: 'var(--color-primario)' }}>${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-6">
            <h2 className="font-bold text-lg mb-4">Información de entrega</h2>
            <div className="space-y-3">
              <input type="text" placeholder="Nombre completo" value={cliente}
                onChange={(e) => setCliente(e.target.value)}
                className="w-full px-3 py-2.5 border rounded-lg text-sm" />
              <input type="text" placeholder="Dirección de entrega" value={direccion}
                onChange={(e) => setDireccion(e.target.value)}
                className="w-full px-3 py-2.5 border rounded-lg text-sm" />
              <input type="tel" placeholder="Teléfono (opcional)" value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                className="w-full px-3 py-2.5 border rounded-lg text-sm" />
            </div>
          </div>

          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

          <button onClick={pagarConWompi} disabled={cargando}
            className="w-full py-3.5 rounded-xl text-white font-bold text-lg disabled:opacity-50 transition-opacity"
            style={{ backgroundColor: 'var(--color-primario)' }}>
            {cargando ? 'Conectando con WOMPI...' : 'Pagar con WOMPI'}
          </button>
          <p className="text-xs text-center mt-2 opacity-50">Pago seguro procesado por WOMPI El Salvador</p>
        </>
      )}
    </div>
  );
}
