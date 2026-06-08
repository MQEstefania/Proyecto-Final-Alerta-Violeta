/**
 * Contenedor visual para Login y Registro — identidad Alerta Violeta
 */

import React from 'react';
import { Link } from 'react-router-dom';
import BotonVolverInicio from '../ui/BotonVolverInicio';

const LOGO_URL = '/images/logo-alerta-violeta.png';

export default function AuthPageShell({ titulo, subtitulo, children, ancho = 'md' }) {
  const anchoClase = ancho === 'lg' ? 'max-w-3xl' : 'max-w-md';

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <BotonVolverInicio />
        <Link
          to="/explorar"
          className="text-sm font-semibold text-violeta-700 transition hover:text-marca-oscuro"
        >
          Explorar la plataforma →
        </Link>
      </div>

      <div className="relative overflow-hidden rounded-[2rem] border border-violeta-100 bg-white/90 shadow-card backdrop-blur-sm">
        <div className="absolute inset-0 bg-mesh-hero opacity-60" />
        <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-marca-magenta/15 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-marca-oscuro/10 blur-3xl" />

        <div className="relative grid gap-0 lg:grid-cols-5">
          {/* Panel lateral marca */}
          <div className="hidden flex-col justify-between bg-gradient-to-br from-marca-oscuro via-violeta-800 to-violeta-600 p-8 text-white lg:col-span-2 lg:flex">
            <div>
              <img
                src={LOGO_URL}
                alt="Alerta Violeta"
                className="mx-auto h-28 w-28 rounded-full object-cover shadow-card ring-4 ring-white/25"
              />
              <p className="mt-6 text-center text-sm font-bold uppercase tracking-widest text-violeta-200">
                Redes de cuidado
              </p>
              <p className="mt-4 text-center text-sm leading-relaxed text-white/85">
                Un espacio seguro para conectar, reportar y recibir acompañamiento con enfoque feminista.
              </p>
            </div>
            <blockquote className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-center text-sm italic text-violeta-100">
              “Porque ninguna mujer debería sentirse sola frente a la violencia.”
            </blockquote>
          </div>

          {/* Formulario */}
          <div className={`relative p-6 sm:p-8 lg:col-span-3 ${anchoClase} lg:max-w-none`}>
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <img
                src={LOGO_URL}
                alt="Logo Alerta Violeta"
                className="h-14 w-14 rounded-full object-cover ring-2 ring-violeta-200"
              />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-violeta-600">Alerta Violeta</p>
                <p className="text-sm text-violeta-800/70">Acceso seguro</p>
              </div>
            </div>

            <header className="mb-6">
              <h1 className="text-2xl font-extrabold text-marca-oscuro sm:text-3xl">{titulo}</h1>
              {subtitulo && (
                <p className="mt-2 text-sm leading-relaxed text-violeta-800/75">{subtitulo}</p>
              )}
            </header>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
