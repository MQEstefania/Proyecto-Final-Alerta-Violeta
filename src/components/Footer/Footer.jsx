/**
 * Footer — redes sociales, explorar destacado, información institucional
 */

import React from 'react';
import { Link } from 'react-router-dom';

const REDES_SOCIALES = [
  { nombre: 'Instagram', icono: 'IG', url: 'https://instagram.com', color: 'hover:bg-pink-500/20 hover:text-pink-300' },
  { nombre: 'Facebook', icono: 'f', url: 'https://facebook.com', color: 'hover:bg-blue-500/20 hover:text-blue-300' },
  { nombre: 'X (Twitter)', icono: '𝕏', url: 'https://x.com', color: 'hover:bg-white/10 hover:text-white' },
  { nombre: 'YouTube', icono: '▶', url: 'https://youtube.com', color: 'hover:bg-red-500/20 hover:text-red-300' },
  { nombre: 'LinkedIn', icono: 'in', url: 'https://linkedin.com', color: 'hover:bg-sky-500/20 hover:text-sky-300' },
];

const ENLACES_EXPLORAR = [
  { to: '/explorar', label: 'Ver todo Explorar', destacado: true },
  { to: '/servicios', label: 'Servicios de apoyo' },
  { to: '/nosotras', label: 'Nosotras' },
  { to: '/zonas-seguras', label: 'Zonas seguras' },
  { to: '/recursos', label: 'Recursos educativos' },
  { to: '/emergencia', label: 'Botón de emergencia' },
  { to: '/login', label: 'Iniciar sesión' },
  { to: '/registro', label: 'Crear cuenta' },
];

const ENLACES_LEGALES = [
  { to: '/contacto', label: 'Contacto' },
  { to: '/nosotras', label: 'Sobre el proyecto' },
];

export default function FooterAV() {
  const anio = new Date().getFullYear();

  return (
    <footer className="av-footer mt-auto text-white" role="contentinfo">
      {/* Banda Explorar destacada */}
      <div className="border-b border-white/10 bg-gradient-to-r from-violeta-800/40 to-violeta-600/30">
        <div className="container py-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-violeta-300">Explorar</span>
              <h2 className="mt-1 text-2xl font-bold">Descubre cada rincón de Alerta Violeta</h2>
              <p className="mt-2 max-w-md text-sm text-white/75">
                Accede a servicios, reportes, citas, zonas seguras y mucho más desde un solo lugar.
              </p>
            </div>
            <Link
              to="/explorar"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-8 py-3 font-bold text-violeta-900 shadow-lg transition hover:scale-105 hover:bg-violeta-50"
            >
              Ir a Explorar →
            </Link>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-alerta-violeta.png"
                alt="Logo Alerta Violeta"
                className="h-12 w-12 rounded-full object-cover ring-2 ring-violeta-400/50"
              />
              <span className="text-xl font-bold">Alerta Violeta</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              Transformamos la tecnología en redes de cuidado. Proyecto académico CESDE Medellín con
              enfoque feminista y social.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {REDES_SOCIALES.map((red) => (
                <a
                  key={red.nombre}
                  href={red.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-sm font-bold transition ${red.color}`}
                  aria-label={red.nombre}
                  title={red.nombre}
                >
                  {red.icono}
                </a>
              ))}
            </div>
          </div>

          {/* Explorar links */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-violeta-300">Explorar</h3>
            <ul className="space-y-2">
              {ENLACES_EXPLORAR.map((e) => (
                <li key={e.to}>
                  <Link
                    to={e.to}
                    className={`text-sm transition hover:text-white ${
                      e.destacado ? 'font-bold text-violeta-200' : 'text-white/70'
                    }`}
                  >
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plataforma */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-violeta-300">La plataforma</h3>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Reportes y emergencias</li>
              <li>Citas con profesionales</li>
              <li>Zonas seguras e inseguras</li>
              <li>Dashboard analítico</li>
              <li>Material educativo</li>
            </ul>
          </div>

          {/* Aviso + legal */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-violeta-300">Importante</h3>
            <p className="text-sm leading-relaxed text-white/65">
              En caso de peligro inmediato, contacta la <strong className="text-white">Línea 123 Mujer</strong>{' '}
              (123) o los servicios de emergencia de tu ciudad. Esta plataforma complementa, no reemplaza,
              la atención institucional.
            </p>
            <ul className="mt-4 space-y-2">
              {ENLACES_LEGALES.map((e) => (
                <li key={e.to}>
                  <Link to={e.to} className="text-sm text-white/70 hover:text-white">
                    {e.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="my-8 border-white/10" />
        <p className="text-center text-xs text-white/50">
          © {anio} Alerta Violeta · CESDE Medellín · Desarrollo de Software · Todos los derechos reservados
        </p>
      </div>
    </footer>
  );
}
