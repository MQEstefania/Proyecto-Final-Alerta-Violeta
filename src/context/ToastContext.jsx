/**
 * Sistema de toasts flotantes — feedback visual global
 */

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ToastCtx = createContext(null);

let idContador = 0;

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error('useToast requiere ToastProvider');
  return ctx;
}

function ToastItem({ toast, onCerrar }) {
  const estilos = {
    success: 'border-green-200 bg-green-50 text-green-900',
    error: 'border-red-200 bg-red-50 text-red-900',
    warning: 'border-amber-200 bg-amber-50 text-amber-900',
    info: 'border-violeta-200 bg-violeta-50 text-violeta-900',
  };

  return (
    <div
      role="alert"
      className={`pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 shadow-glass animate-slide-up ${estilos[toast.tipo] || estilos.info}`}
    >
      <span className="text-lg" aria-hidden="true">
        {toast.tipo === 'success' && '✓'}
        {toast.tipo === 'error' && '✕'}
        {toast.tipo === 'warning' && '⚠'}
        {toast.tipo === 'info' && '💜'}
      </span>
      <p className="flex-1 text-sm font-medium leading-snug">{toast.mensaje}</p>
      <button
        type="button"
        className="rounded-lg px-1 text-lg opacity-60 hover:opacity-100"
        onClick={() => onCerrar(toast.id)}
        aria-label="Cerrar notificación"
      >
        ×
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const quitar = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const mostrar = useCallback((mensaje, tipo = 'info', duracion = 4500) => {
    const id = ++idContador;
    setToasts((prev) => [...prev, { id, mensaje, tipo }]);
    if (duracion > 0) {
      setTimeout(() => quitar(id), duracion);
    }
    return id;
  }, [quitar]);

  const exito = useCallback((msg) => mostrar(msg, 'success'), [mostrar]);
  const error = useCallback((msg) => mostrar(msg, 'error', 6000), [mostrar]);
  const advertencia = useCallback((msg) => mostrar(msg, 'warning'), [mostrar]);
  const info = useCallback((msg) => mostrar(msg, 'info'), [mostrar]);

  const valor = useMemo(
    () => ({ mostrar, exito, error, advertencia, info, quitar }),
    [mostrar, exito, error, advertencia, info, quitar],
  );

  return (
    <ToastCtx.Provider value={valor}>
      {children}
      <div
        className="pointer-events-none fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 sm:bottom-6 sm:right-6"
        aria-live="polite"
        aria-relevant="additions"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onCerrar={quitar} />
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
