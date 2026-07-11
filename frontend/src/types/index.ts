export interface Categoria {
  id: number;
  nombre: string;
  slug: string;
  descripcion: string;
  orden: number;
  activo: boolean;
}

export interface OpcionModificador {
  id: number;
  nombre: string;
  precio_extra: number;
}

export interface Modificador {
  id: number;
  nombre: string;
  tipo: 'picante' | 'acompanamiento';
  obligatorio: boolean;
  opciones: OpcionModificador[];
}

export interface Platillo {
  id: number;
  categoria_id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  tags: string[];
  activo: boolean;
  imagen_url: string;
  modificador_ids: number[];
}

export interface CarritoItem {
  platillo: Platillo;
  cantidad: number;
  picante: OpcionModificador | null;
  acompanamiento: OpcionModificador | null;
}

export interface RedSocial {
  url: string;
  activo: boolean;
}

export interface ConfiguracionSitio {
  colores: {
    primario: string;
    secundario: string;
    fondo: string;
    texto: string;
  };
  logos: {
    header: string;
    footer: string;
    favicon: string;
  };
  redes: {
    facebook: RedSocial;
    instagram: RedSocial;
    twitter: RedSocial;
    tiktok: RedSocial;
  };
  horarios: {
    lunes: string;
    martes: string;
    miercoles: string;
    jueves: string;
    viernes: string;
    sabado: string;
    domingo: string;
  };
  direccion: string;
  ubicacion: {
    lat: number;
    lng: number;
    googleMapsUrl: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  error: { code: string; message: string } | null;
}
