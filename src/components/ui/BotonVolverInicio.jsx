/**
 * Botón para regresar al inicio — reutilizable en páginas internas públicas
 */

import React from 'react';
import { Link } from 'react-router-dom';

export default function BotonVolverInicio({ className = '' }) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2 rounded-full border border-violeta-200 bg-white/90 px-4 py-2 text-sm font-semibold text-violeta-800 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-violeta-400 hover:bg-violeta-50 hover:shadow-md hover:-translate-y-0.5 ${className}`}
    >
      <span className="transition group-hover:-translate-x-0.5" aria-hidden="true">
        ←
      </span>
      Volver al inicio
    </Link>
  );
}
