import type { Platillo } from '@/types';

const foodImages = [
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1666786768324-0dd73a8f22ef?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=400&h=300&fit=crop',
];

const img = (i: number) => foodImages[i % foodImages.length];

export const platillos: Platillo[] = [
  { id: 1, categoria_id: 1, nombre: 'Samosa de Verduras', descripcion: 'Empanada triangular rellena de papa y arvejas con especias', precio: 4.5, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(0), modificador_ids: [1] },
  { id: 2, categoria_id: 1, nombre: 'Pakora de Cebolla', descripcion: 'Fritura de cebolla en garbanzo con especias', precio: 4.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(1), modificador_ids: [1] },
  { id: 3, categoria_id: 1, nombre: 'Chicken Tikka', descripcion: 'Pechuga marinada en yogurt y especias, asada al tandoor', precio: 7.5, tags: ['100% Halal'], activo: true, imagen_url: img(2), modificador_ids: [1] },
  { id: 4, categoria_id: 1, nombre: 'Roll de Kebab', descripcion: 'Rollo de pan naan relleno de kebab de res con chutney', precio: 6.0, tags: ['100% Halal'], activo: true, imagen_url: img(3), modificador_ids: [1] },
  { id: 5, categoria_id: 2, nombre: 'Butter Chicken', descripcion: 'Pollo en cremosa salsa de tomate con mantequilla y especias', precio: 12.0, tags: ['100% Halal'], activo: true, imagen_url: img(4), modificador_ids: [1, 2] },
  { id: 6, categoria_id: 2, nombre: 'Chicken Karahi', descripcion: 'Pollo salteado con tomate, jengibre y cilantro en wok', precio: 11.5, tags: ['100% Halal'], activo: true, imagen_url: img(5), modificador_ids: [1, 2] },
  { id: 7, categoria_id: 2, nombre: 'Dal Makhani', descripcion: 'Lentejas negras cocidas a fuego lento con crema', precio: 9.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(6), modificador_ids: [1, 2] },
  { id: 8, categoria_id: 2, nombre: 'Palak Paneer', descripcion: 'Queso fresco en salsa de espinacas con especias', precio: 10.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(7), modificador_ids: [1, 2] },
  { id: 9, categoria_id: 2, nombre: 'Beef Nihari', descripcion: 'Estofado de res cocido lentamente con especias aromaticas', precio: 13.0, tags: ['100% Halal'], activo: true, imagen_url: img(8), modificador_ids: [1, 2] },
  { id: 10, categoria_id: 3, nombre: 'Tandoori Chicken', descripcion: 'Pollo entero marinado en yogurt y especias, horneado al carbon', precio: 14.0, tags: ['100% Halal'], activo: true, imagen_url: img(9), modificador_ids: [1] },
  { id: 11, categoria_id: 3, nombre: 'Seekh Kebab', descripcion: 'Brochetas de carne molida especiada asadas al tandoor', precio: 10.0, tags: ['100% Halal'], activo: true, imagen_url: img(10), modificador_ids: [1] },
  { id: 12, categoria_id: 3, nombre: 'Fish Amritsari', descripcion: 'Filete de pescado marinado con especias y frito', precio: 11.0, tags: ['100% Halal'], activo: true, imagen_url: img(11), modificador_ids: [1] },
  { id: 13, categoria_id: 4, nombre: 'Chicken Biryani', descripcion: 'Arroz basmati con pollo marinado, especias y azafran', precio: 11.0, tags: ['100% Halal'], activo: true, imagen_url: img(0), modificador_ids: [1, 2] },
  { id: 14, categoria_id: 4, nombre: 'Beef Biryani', descripcion: 'Arroz basmati con carne de res y especias tradicionales', precio: 12.0, tags: ['100% Halal'], activo: true, imagen_url: img(1), modificador_ids: [1, 2] },
  { id: 15, categoria_id: 4, nombre: 'Veg Biryani', descripcion: 'Arroz basmati con verduras mixtas y especias', precio: 9.5, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(2), modificador_ids: [1, 2] },
  { id: 16, categoria_id: 5, nombre: 'Naan de Mantequilla', descripcion: 'Pan plano horneado al tandoor untado con mantequilla', precio: 2.5, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(3), modificador_ids: [] },
  { id: 17, categoria_id: 5, nombre: 'Naan de Ajo', descripcion: 'Pan plano con ajo y cilantro fresco', precio: 3.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(4), modificador_ids: [] },
  { id: 18, categoria_id: 5, nombre: 'Roti', descripcion: 'Pan integral delgado horneado al tandoor', precio: 1.5, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(5), modificador_ids: [] },
  { id: 19, categoria_id: 5, nombre: 'Arroz Basmati', descripcion: 'Arroz de grano largo aromático', precio: 2.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(6), modificador_ids: [] },
  { id: 20, categoria_id: 6, nombre: 'Mango Lassi', descripcion: 'Bebida cremosa de yogurt con mango', precio: 3.5, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(7), modificador_ids: [] },
  { id: 21, categoria_id: 6, nombre: 'Chai Masala', descripcion: 'Te negro con especias, leche y azucar', precio: 2.5, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(8), modificador_ids: [] },
  { id: 22, categoria_id: 6, nombre: 'Agua de Coco', descripcion: 'Agua natural de coco fresco', precio: 2.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(9), modificador_ids: [] },
  { id: 23, categoria_id: 6, nombre: 'Soda Pakistana', descripcion: 'Refresco de tamarindo con especias', precio: 2.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(10), modificador_ids: [] },
  { id: 24, categoria_id: 7, nombre: 'Gulab Jamun', descripcion: 'Bolitas de leche fritas en almibar de rosas', precio: 4.0, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(11), modificador_ids: [] },
  { id: 25, categoria_id: 7, nombre: 'Kheer', descripcion: 'Arroz con leche cremoso con cardamomo y pistachos', precio: 4.5, tags: ['100% Halal'], activo: true, imagen_url: img(0), modificador_ids: [] },
  { id: 26, categoria_id: 7, nombre: 'Jalebi', descripcion: 'Fritura en espiral bañada en almibar de azafran', precio: 3.5, tags: ['Vegano', '100% Halal'], activo: true, imagen_url: img(1), modificador_ids: [] },
];
