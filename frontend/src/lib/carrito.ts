import type { Platillo, OpcionModificador } from '@/types';

export interface CarritoItem {
  platillo: Platillo;
  cantidad: number;
  picante: OpcionModificador | null;
  acompanamiento: OpcionModificador | null;
}

let items: CarritoItem[] = [];
let listeners: (() => void)[] = [];

function notify() {
  listeners.forEach((l) => l());
}

export const carrito = {
  subscribe(listener: () => void) {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  },

  getItems(): CarritoItem[] {
    return items;
  },

  getTotal(): number {
    return items.reduce((sum, item) => {
      const base = item.platillo.precio;
      const extras = (item.picante?.precio_extra ?? 0) + (item.acompanamiento?.precio_extra ?? 0);
      return sum + (base + extras) * item.cantidad;
    }, 0);
  },

  getCantidadTotal(): number {
    return items.reduce((sum, item) => sum + item.cantidad, 0);
  },

  agregar(item: CarritoItem) {
    const existente = items.find(
      (i) =>
        i.platillo.id === item.platillo.id &&
        i.picante?.id === item.picante?.id &&
        i.acompanamiento?.id === item.acompanamiento?.id,
    );
    if (existente) {
      existente.cantidad += item.cantidad;
    } else {
      items.push({ ...item });
    }
    notify();
  },

  actualizarCantidad(index: number, cantidad: number) {
    if (cantidad <= 0) {
      items.splice(index, 1);
    } else {
      items[index].cantidad = cantidad;
    }
    notify();
  },

  limpiar() {
    items = [];
    notify();
  },
};
