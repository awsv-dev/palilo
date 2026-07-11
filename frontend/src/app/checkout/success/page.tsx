'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

interface PedidoConfirmado {
  id: number;
  cliente: string;
  total: number;
  items: string;
  created_at: string;
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const [pedido, setPedido] = useState<PedidoConfirmado | null>(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const idTransaccion = searchParams.get('idTransaccion');
    const identificadorEnlaceComercio = searchParams.get('identificadorEnlaceComercio');
    const hash = searchParams.get('hash');

    if (!idTransaccion || !identificadorEnlaceComercio || !hash) {
      setError('Parámetros de pago inválidos');
      setCargando(false);
      return;
    }

    const params = new URLSearchParams({
      identificadorEnlaceComercio,
      idTransaccion,
      idEnlace: searchParams.get('idEnlace') || '',
      monto: searchParams.get('monto') || '',
      hash,
    });

    fetch(`/api/checkout/verificar?${params}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setPedido(json.data);
        } else {
          setError(json.error?.message || 'Error al verificar el pago');
        }
      })
      .catch(() => setError('Error de conexión'))
      .finally(() => setCargando(false));
  }, [searchParams]);

  if (cargando) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="animate-spin w-10 h-10 border-4 border-t-transparent rounded-full mx-auto mb-4" style={{ borderColor: 'var(--color-primario)', borderTopColor: 'transparent' }} />
        <p className="opacity-60">Verificando tu pago...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">⚠️</div>
        <h1 className="text-2xl font-bold mb-2">Error de verificación</h1>
        <p className="opacity-60 mb-6">{error}</p>
        <Link href="/carrito" className="inline-block px-6 py-3 rounded-lg text-white font-medium" style={{ backgroundColor: 'var(--color-primario)' }}>
          Intentar de nuevo
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="text-6xl mb-4">✅</div>
      <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--color-primario)' }}>¡Pago exitoso!</h1>
      <p className="opacity-60 mb-8">Tu pedido ha sido recibido y está en proceso.</p>

      <div className="bg-white rounded-xl shadow-md p-6 text-left mb-8">
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="opacity-60">Pedido #</span>
            <span className="font-medium">{pedido?.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-60">Cliente</span>
            <span className="font-medium">{pedido?.cliente}</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-60">Total</span>
            <span className="font-bold" style={{ color: 'var(--color-primario)' }}>${pedido?.total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="opacity-60">Estado</span>
            <span className="text-green-600 font-medium">Pendiente</span>
          </div>
          {pedido?.created_at && (
            <div className="flex justify-between">
              <span className="opacity-60">Fecha</span>
              <span className="font-medium">{pedido.created_at}</span>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-3 justify-center">
        <Link href="/menu" className="px-6 py-3 rounded-lg border font-medium">
          Seguir ordenando
        </Link>
        <Link href="/" className="px-6 py-3 rounded-lg text-white font-medium" style={{ backgroundColor: 'var(--color-primario)' }}>
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="max-w-lg mx-auto px-4 py-20 text-center"><p className="opacity-60">Cargando...</p></div>}>
      <SuccessContent />
    </Suspense>
  );
}
