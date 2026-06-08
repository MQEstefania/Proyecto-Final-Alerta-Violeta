/**
 * Encabezado de página — identidad Alerta Violeta (área autenticada)
 */

import React from 'react';

export default function PageHeader({ badge, titulo, subtitulo, children }) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {badge && (
          <span className="inline-block rounded-full bg-violeta-200/80 px-3 py-1 text-xs font-bold uppercase tracking-widest text-marca-oscuro">
            {badge}
          </span>
        )}
        <h1 className="mt-2 text-2xl font-extrabold text-marca-oscuro md:text-3xl">{titulo}</h1>
        {subtitulo && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-violeta-800/75">{subtitulo}</p>
        )}
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </header>
  );
}
