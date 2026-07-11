'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/cms/AuthContext';
import { useTheme } from '@/lib/ThemeContext';
import { getConfiguracion, updateConfiguracion } from '@/lib/api';
import type { ConfiguracionSitio } from '@/types';
import MenuEditor from '@/components/admin/MenuEditor';
import OrderManager from '@/components/admin/OrderManager';
import DriverView from '@/components/admin/DriverView';
import GaleriaEditor from '@/components/admin/GaleriaEditor';

import { getGaleria, updateGaleria } from '@/lib/api';

type Tab = 'menu' | 'pedidos' | 'delivery' | 'tema' | 'redes' | 'info' | 'galeria';

const TABS: { id: Tab; label: string; rol: string[] }[] = [
  { id: 'menu', label: 'Menu', rol: ['admin'] },
  { id: 'pedidos', label: 'Pedidos', rol: ['admin', 'cocina'] },
  { id: 'delivery', label: 'Delivery', rol: ['admin', 'driver'] },
  { id: 'tema', label: 'Personalizar', rol: ['admin'] },
  { id: 'redes', label: 'Redes Sociales', rol: ['admin'] },
  { id: 'info', label: 'Información', rol: ['admin'] },
  { id: 'galeria', label: 'Galería', rol: ['admin'] },
];

const ROLES = [
  { id: 'admin' as const, label: 'Administrador' },
  { id: 'cocina' as const, label: 'Cocina (KDS)' },
  { id: 'driver' as const, label: 'Repartidor' },
];

function LogoUploader({ pos, url, onUrl }: { pos: string; url: string; onUrl: (url: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [subiendo, setSubiendo] = useState(false);

  const subir = async (file: File) => {
    setSubiendo(true);
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: form });
    const json = await res.json();
    if (json.success) onUrl(json.data.url);
    setSubiendo(false);
  };

  return (
    <div>
      <label className="block text-sm font-medium mb-1 capitalize">Logo {pos === 'favicon' ? 'Favicon' : pos}</label>
      <div className="border-2 border-dashed rounded-lg p-4 text-center">
        <img src={url} alt={pos} className="h-12 mx-auto mb-2 object-contain" />
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) subir(f); }} />
        <button type="button" onClick={() => fileRef.current?.click()} disabled={subiendo}
          className="text-xs px-3 py-1 rounded border hover:bg-zinc-50 disabled:opacity-50">
          {subiendo ? 'Subiendo...' : 'Cambiar imagen'}
        </button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { user, cerrarSesion } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('menu');
  const [rolActivo, setRolActivo] = useState<string>('admin');
  const [config, setConfig] = useState<ConfiguracionSitio | null>(null);
  const [guardando, setGuardando] = useState(false);
  const { setConfig: setThemeConfig } = useTheme();

  useEffect(() => {
    if (!user) { router.push('/cms'); return; }
    getConfiguracion().then((c) => { setConfig(c); setThemeConfig(c); });
  }, [user, router, setThemeConfig]);

  if (!user || !config) return null;

  const tabsDisponibles = TABS.filter((t) => t.rol.includes(rolActivo));

  const cambiarRol = (nuevoRol: string) => {
    setRolActivo(nuevoRol);
    const tabsNuevo = TABS.filter((t) => t.rol.includes(nuevoRol));
    if (!tabsNuevo.find((t) => t.id === tab)) {
      setTab(tabsNuevo[0]?.id ?? 'menu');
    }
  };

  const guardarConfig = async () => {
    setGuardando(true);
    const nueva = await updateConfiguracion(config);
    setConfig(nueva);
    setThemeConfig(nueva);
    setGuardando(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--color-primario)' }}>CMS Palilo</h1>
          <p className="text-sm opacity-50">Bienvenido, {user.nombre}</p>
        </div>
        <button onClick={cerrarSesion} className="px-4 py-2 rounded-lg border text-sm font-medium">Cerrar Sesion</button>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-6 pb-4 border-b">
        {ROLES.map((r) => (
          <button key={r.id} onClick={() => cambiarRol(r.id)}
            className="px-4 py-1.5 rounded-full text-xs font-medium transition-all"
            style={{
              backgroundColor: rolActivo === r.id ? 'var(--color-primario)' : '#e5e7eb',
              color: rolActivo === r.id ? '#fff' : '#374151',
            }}>
            {r.label}
          </button>
        ))}
        <span className="text-xs ml-auto opacity-40">Vista: {ROLES.find((r) => r.id === rolActivo)?.label}</span>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {tabsDisponibles.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className="px-6 py-2 rounded-full text-sm font-medium transition-all"
            style={{ backgroundColor: tab === t.id ? 'var(--color-primario)' : '#e5e7eb', color: tab === t.id ? '#fff' : 'var(--color-texto)' }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'menu' && <MenuEditor />}
      {tab === 'pedidos' && <OrderManager />}
      {tab === 'delivery' && <DriverView />}

      {tab === 'tema' && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-6">Personalizacion del Sitio</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {(['primario', 'secundario', 'fondo', 'texto'] as const).map((color) => (
              <div key={color}>
                <label className="block text-sm font-medium mb-1 capitalize">Color {color}</label>
                <div className="flex gap-2 items-center">
                  <input type="color" value={config.colores[color]}
                    onChange={(e) => setConfig({ ...config, colores: { ...config.colores, [color]: e.target.value } })}
                    className="w-12 h-10 rounded border cursor-pointer" />
                  <span className="text-sm opacity-60">{config.colores[color]}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {(['header', 'footer', 'favicon'] as const).map((pos) => (
              <LogoUploader key={pos} pos={pos} url={config.logos[pos]} onUrl={(url) => setConfig({ ...config, logos: { ...config.logos, [pos]: url } })} />
            ))}
          </div>
          <div className="flex items-center gap-4">
            <button onClick={guardarConfig} disabled={guardando}
              className="px-8 py-2.5 rounded-lg text-white font-medium disabled:opacity-50"
              style={{ backgroundColor: 'var(--color-primario)' }}>
              {guardando ? 'Guardando...' : 'Guardar Cambios'}
            </button>
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded" style={{ backgroundColor: 'var(--color-primario)' }} />
              <div className="w-8 h-8 rounded" style={{ backgroundColor: 'var(--color-secundario)' }} />
              <div className="w-8 h-8 rounded border" style={{ backgroundColor: 'var(--color-fondo)' }} />
              <div className="w-8 h-8 rounded flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: 'var(--color-texto)' }}>Aa</div>
            </div>
          </div>
        </div>
      )}

      {tab === 'redes' && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-6">Redes Sociales</h2>
          <div className="space-y-4 mb-8">
            {(Object.entries(config.redes) as [string, { url: string; activo: boolean }][]).map(([nombre, red]) => (
              <div key={nombre} className="flex items-center gap-4 p-4 border rounded-lg">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0" style={{ backgroundColor: 'var(--color-primario)' }}>
                  {nombre[0].toUpperCase()}
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium capitalize mb-1 block">{nombre}</label>
                  <input type="url" value={red.url}
                    onChange={(e) => setConfig({ ...config, redes: { ...config.redes, [nombre]: { ...red, url: e.target.value } } })}
                    className="w-full px-3 py-1.5 border rounded text-sm" />
                </div>
                <button onClick={() => setConfig({ ...config, redes: { ...config.redes, [nombre]: { ...red, activo: !red.activo } } })}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium ${red.activo ? 'text-green-700 bg-green-100' : 'text-red-700 bg-red-100'}`}>
                  {red.activo ? 'Visible' : 'Oculto'}
                </button>
              </div>
            ))}
          </div>
          <button onClick={guardarConfig} disabled={guardando}
            className="px-8 py-2.5 rounded-lg text-white font-medium disabled:opacity-50"
            style={{ backgroundColor: 'var(--color-primario)' }}>
            {guardando ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      )}

      {tab === 'galeria' && <GaleriaEditor />}

      {tab === 'info' && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold mb-6">Información del Restaurante</h2>
          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-sm font-medium mb-1">Dirección</label>
              <input type="text" value={config.direccion}
                onChange={(e) => setConfig({ ...config, direccion: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">URL de Google Maps</label>
              <input type="url" value={config.ubicacion.googleMapsUrl}
                onChange={(e) => setConfig({ ...config, ubicacion: { ...config.ubicacion, googleMapsUrl: e.target.value } })}
                className="w-full px-3 py-2 border rounded-lg text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Latitud</label>
                <input type="number" step="any" value={config.ubicacion.lat}
                  onChange={(e) => setConfig({ ...config, ubicacion: { ...config.ubicacion, lat: Number(e.target.value) } })}
                  className="w-full px-3 py-2 border rounded-lg text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Longitud</label>
                <input type="number" step="any" value={config.ubicacion.lng}
                  onChange={(e) => setConfig({ ...config, ubicacion: { ...config.ubicacion, lng: Number(e.target.value) } })}
                  className="w-full px-3 py-2 border rounded-lg text-sm" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium mb-2">Horarios</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(Object.entries(config.horarios) as [string, string][]).map(([dia, hora]) => (
                  <div key={dia} className="flex items-center gap-2">
                    <span className="text-sm capitalize w-24">{dia}</span>
                    <input type="text" value={hora}
                      onChange={(e) => setConfig({ ...config, horarios: { ...config.horarios, [dia]: e.target.value } })}
                      className="flex-1 px-3 py-1.5 border rounded text-sm" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={guardarConfig} disabled={guardando}
              className="px-8 py-2.5 rounded-lg text-white font-medium disabled:opacity-50"
              style={{ backgroundColor: 'var(--color-primario)' }}>
              {guardando ? 'Guardando...' : 'Guardar Cambios'}
            </button>
            {config.ubicacion.googleMapsUrl && (
              <a href={config.ubicacion.googleMapsUrl} target="_blank" rel="noopener noreferrer"
                className="text-sm underline opacity-60">Abrir mapa</a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
