/**
 * Modal reutilizable — diálogos y confirmaciones
 */

import React, { useEffect } from 'react';

export default function Modal({
  abierto,
  onCerrar,
  titulo,
  children,
  pie,
  tamano = 'md',
  variante = 'default',
}) {
  useEffect(() => {
    if (!abierto) return;
    const onKey = (e) => e.key === 'Escape' && onCerrar();
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  const anchos = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' };
  const cabecera =
    variante === 'emergencia'
      ? 'bg-gradient-to-r from-red-700 to-red-900 text-white'
      : 'bg-gradient-to-r from-marca-oscuro via-violeta-800 to-violeta-600 text-white';

  return (
    <div className="fixed inset-0 z-[9000] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-marca-oscuro/40 backdrop-blur-sm"
        aria-label="Cerrar modal"
        onClick={onCerrar}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        className={`relative w-full ${anchos[tamano]} animate-slide-up overflow-hidden rounded-3xl bg-white shadow-2xl`}
      >
        {titulo && (
          <header className={`px-6 py-4 ${cabecera}`}>
            <div className="flex items-start justify-between gap-3">
              <h2 id="modal-titulo" className="text-lg font-bold">
                {titulo}
              </h2>
              <button
                type="button"
                className="rounded-full bg-white/20 px-2 py-0.5 text-xl leading-none hover:bg-white/30"
                onClick={onCerrar}
                aria-label="Cerrar"
              >
                ×
              </button>
            </div>
          </header>
        )}
        <div className="px-6 py-5 text-violeta-900/95">{children}</div>
        {pie && (
          <footer className="border-t border-violeta-100 bg-gradient-to-r from-violeta-50/80 to-white px-6 py-4">
            {pie}
          </footer>
        )}
      </div>
    </div>
  );
}
