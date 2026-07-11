import HeroCarousel from '@/components/ui/HeroCarousel';
import RedesSociales from '@/components/ui/RedesSociales';
import Gallery from '@/components/ui/Gallery';
import RestaurantInfo from '@/components/ui/RestaurantInfo';
import DishImage from '@/components/ui/DishImage';
import Link from 'next/link';

const testimonios = [
  { nombre: 'María G.', texto: 'El mejor butter chicken que he probado fuera de la India. Totalmente recomendado.', estrellas: 5 },
  { nombre: 'Carlos R.', texto: 'La comida es espectacular, los sabores auténticos y el servicio excelente.', estrellas: 5 },
  { nombre: 'Ana L.', texto: 'El biryani de res es increíble. Piden a domicilio seguido y siempre llega caliente.', estrellas: 5 },
  { nombre: 'José M.', texto: '100% halal y se nota la calidad. El tandoori chicken es mi favorito.', estrellas: 4 },
];

const destacados = [
  { nombre: 'Butter Chicken', desc: 'Pollo en cremosa salsa de tomate con mantequilla y especias', precio: '$12.00', img: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop&q=80' },
  { nombre: 'Chicken Biryani', desc: 'Arroz basmati con pollo marinado, especias y azafrán', precio: '$11.00', img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&h=300&fit=crop&q=80' },
  { nombre: 'Tandoori Chicken', desc: 'Pollo entero marinado en yogurt y especias, horneado al carbón', precio: '$14.00', img: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop&q=80' },
  { nombre: 'Gulab Jamun', desc: 'Bolitas de leche fritas en almíbar de rosas', precio: '$4.00', img: 'https://images.unsplash.com/photo-1666786768324-0dd73a8f22ef?w=400&h=300&fit=crop&q=80' },
];

export default function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold mb-6" style={{ color: 'var(--color-primario)' }}>Nuestra Historia</h2>
        <div className="w-16 h-1 mx-auto mb-6" style={{ backgroundColor: 'var(--color-secundario)' }} />
        <p className="text-lg leading-relaxed max-w-3xl mx-auto opacity-90">
          Palilo nació del amor por la cocina tradicional pakistaní e india. Fundado en 2021 por la familia
          Hussain, nuestro restaurante combina recetas ancestrales transmitidas por generaciones con ingredientes
          frescos y 100% halal. Cada plato es preparado al momento, respetando las técnicas originales del tandoor
          y las mezclas de especias que hacen única a nuestra gastronomía. Más que un restaurante, Palilo es un
          pedazo de nuestra casa, donde cada cliente es recibido como parte de la familia.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold text-center mb-8" style={{ color: 'var(--color-primario)' }}>Platos Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destacados.map((p) => (
            <div key={p.nombre} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <DishImage name={p.nombre} src={p.img} />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold">{p.nombre}</h3>
                  <span className="font-bold" style={{ color: 'var(--color-primario)' }}>{p.precio}</span>
                </div>
                <p className="text-sm opacity-60">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/menu" className="inline-block px-8 py-3 rounded-full text-white font-bold text-lg transition-transform hover:scale-105" style={{ backgroundColor: 'var(--color-primario)' }}>
            Ver Menú Completo
          </Link>
        </div>
      </section>

      <section style={{ backgroundColor: 'var(--color-secundario)' }}>
        <div className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          <div>
            <p className="text-4xl font-bold">15+</p>
            <p className="text-sm opacity-80">Platos Tradicionales</p>
          </div>
          <div>
            <p className="text-4xl font-bold">100%</p>
            <p className="text-sm opacity-80">Comida Halal</p>
          </div>
          <div>
            <p className="text-4xl font-bold">5</p>
            <p className="text-sm opacity-80">Años de Experiencia</p>
          </div>
          <div>
            <p className="text-4xl font-bold">4.8</p>
            <p className="text-sm opacity-80">Calificación</p>
          </div>
        </div>
        <div className="pb-12">
          <RestaurantInfo />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4" style={{ color: 'var(--color-primario)' }}>Lo Que Dicen Nuestros Clientes</h2>
        <p className="text-center mb-10 opacity-60">Opiniones reales de quienes ya han disfrutado Palilo</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonios.map((t) => (
            <div key={t.nombre} className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`text-sm ${i < t.estrellas ? '' : 'opacity-30'}`} style={{ color: 'var(--color-secundario)' }}>★</span>
                ))}
              </div>
              <p className="text-sm mb-3 italic opacity-80">&ldquo;{t.texto}&rdquo;</p>
              <p className="font-medium text-sm">— {t.nombre}</p>
            </div>
          ))}
        </div>
      </section>

      <Gallery />

      <section className="py-16 text-center text-white" style={{ backgroundColor: 'var(--color-primario)' }}>
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">¿Listo para Ordenar?</h2>
          <p className="text-lg opacity-90 mb-8">Haz tu pedido en línea y recíbelo en la comodidad de tu hogar.</p>
          <div className="flex gap-4 justify-center">
            <Link href="/menu" className="bg-white px-8 py-3 rounded-full font-semibold text-lg transition-transform hover:scale-105" style={{ color: 'var(--color-primario)' }}>
              Ordenar Ahora
            </Link>
            <Link href="/cms" className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg transition-transform hover:scale-105">
              Administrar
            </Link>
          </div>
        </div>
      </section>

      <RedesSociales />
    </>
  );
}
