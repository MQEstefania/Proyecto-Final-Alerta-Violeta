/**
 * Componentes de carga — loaders reutilizables
 */

import React from 'react';

export function Spinner({ tamano = 'md', className = '' }) {
  const tamanos = { sm: 'h-5 w-5', md: 'h-10 w-10', lg: 'h-14 w-14' };
  return (
    <div
      className={`animate-spin rounded-full border-[3px] border-violeta-200 border-t-violeta-600 ${tamanos[tamano]} ${className}`}
      role="status"
      aria-label="Cargando"
    />
  );
}

export function PageLoader({ mensaje = 'Cargando…' }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 animate-fade-in">
      <Spinner tamano="lg" />
      <p className="text-sm font-medium text-violeta-700">{mensaje}</p>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="card-glass animate-pulse space-y-3 p-5">
      <div className="h-4 w-1/3 rounded-lg bg-violeta-100" />
      <div className="h-8 w-1/2 rounded-lg bg-violeta-100" />
      <div className="h-3 w-full rounded bg-violeta-50" />
    </div>
  );
}

export function ButtonLoader({ texto = 'Procesando…' }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Spinner tamano="sm" />
      {texto}
    </span>
  );
}
