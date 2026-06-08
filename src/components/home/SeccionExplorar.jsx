/**
 * Sección Explorar — tarjetas con identidad visual marca
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const MODULOS_PUBLICOS = [
  { to: '/nosotras', icono: '💜', titulo: 'Nosotras', desc: 'Misión, visión y enfoque feminista' },
  { to: '/servicios', icono: '🤝', titulo: 'Servicios', desc: 'Apoyo psicológico, social, legal y educativo' },
  { to: '/contacto', icono: '✉️', titulo: 'Contacto', desc: 'Escríbenos y conoce el proyecto' },
  { to: '/login', icono: '🔐', titulo: 'Ingresar', desc: 'Accede a tu espacio seguro' },
  { to: '/registro', icono: '✨', titulo: 'Registro', desc: 'Crea tu cuenta como usuaria' },
];

const MODULOS_PRIVADOS = [
  { to: '/dashboard', icono: '📊', titulo: 'Dashboard', desc: 'Resumen y analítica' },
  { to: '/emergencia', icono: '🚨', titulo: 'Emergencia', desc: 'Alerta inmediata', destacado: true },
  { to: '/reportes', icono: '📋', titulo: 'Reportes', desc: 'Registra situaciones' },
  { to: '/citas', icono: '📅', titulo: 'Citas', desc: 'Agenda con profesionales' },
  { to: '/zonas-seguras', icono: '🛡️', titulo: 'Zonas seguras', desc: 'Lugares de apoyo' },
  { to: '/zonas-inseguras', icono: '⚠️', titulo: 'Zonas inseguras', desc: 'Ranking de riesgo' },
  { to: '/mapa', icono: '🗺️', titulo: 'Mapa de zonas', desc: 'Vista combinada segura/riesgo' },
  { to: '/profesionales', icono: '🩺', titulo: 'Profesionales', desc: 'Red de atención' },
  { to: '/recursos', icono: '📚', titulo: 'Recursos', desc: 'Material educativo' },
  { to: '/contactos', icono: '👥', titulo: 'Contactos', desc: 'Personas de confianza' },
];

export default function SeccionExplorar({ ocultarEncabezado = false }) {
  const { estaAutenticada } = useAuth();
  const modulos = estaAutenticada
    ? [...MODULOS_PRIVADOS, ...MODULOS_PUBLICOS.slice(0, 2)]
    : MODULOS_PUBLICOS;

  return (
    <section id="explorar" className="scroll-mt-28" aria-labelledby={ocultarEncabezado ? undefined : 'titulo-explorar'}>
      {!ocultarEncabezado && (
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-violeta-200/80 px-4 py-1 text-xs font-bold uppercase tracking-widest text-marca-oscuro">
            Explorar
          </span>
          <h2 id="titulo-explorar" className="mt-4 text-3xl font-extrabold text-marca-oscuro md:text-4xl">
            Todo lo que puedes hacer
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-violeta-800/70">
            Navega por los módulos de la plataforma. Cada espacio está pensado para acompañarte con
            claridad, seguridad y respeto.
          </p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modulos.map((m) => (
          <Link
            key={m.to}
            to={m.to}
            className={`group relative overflow-hidden rounded-2xl border bg-white p-5 shadow-suave transition-all duration-300 hover:-translate-y-2 hover:shadow-cardHover ${
              m.destacado
                ? 'border-red-200 ring-2 ring-red-100'
                : 'border-violeta-100 hover:border-violeta-300'
            }`}
          >
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-violeta-100/80 transition group-hover:bg-violeta-200/80" />
            <span className="relative text-3xl">{m.icono}</span>
            <h3 className="relative mt-3 font-bold text-marca-oscuro transition group-hover:text-violeta-600">
              {m.titulo}
            </h3>
            <p className="relative mt-1 text-sm text-violeta-700/70">{m.desc}</p>
            <span className="relative mt-4 inline-flex items-center text-sm font-bold text-violeta-600 opacity-80 transition group-hover:opacity-100 group-hover:translate-x-1">
              Entrar →
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
