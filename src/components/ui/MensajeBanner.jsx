/**
 * Banner de mensaje — éxito, error o info
 */

import React from 'react';

export default function MensajeBanner({ mensaje, tipo = 'info', onCerrar }) {
  if (!mensaje) return null;

  const clases = {
    info: 'rounded-xl border border-violeta-200 bg-violeta-50 px-4 py-3 text-sm text-marca-oscuro',
    success: 'alerta-exito',
    error: 'alerta-error',
    warning: 'rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800',
  };

  return (
    <div className={`flex items-start justify-between gap-3 ${clases[tipo] || clases.info}`} role="status">
      <span className="flex-1">{mensaje}</span>
      {onCerrar && (
        <button
          type="button"
          onClick={onCerrar}
          className="shrink-0 rounded-lg border border-violeta-200 bg-white px-2 py-1 text-xs font-semibold text-violeta-700 hover:bg-violeta-50"
          aria-label="Cerrar mensaje"
        >
          ✕
        </button>
      )}
    </div>
  );
}
