/**
 * Sidebar — navegación lateral con logo oficial
 */

import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LOGO_URL = '/images/logo-alerta-violeta.png';

const enlaces = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/explorar', label: 'Explorar', icon: '✦', destacado: true },
  { to: '/emergencia', label: 'Emergencia', icon: '🚨' },
  { to: '/reportes', label: 'Reportes', icon: '📋' },
  { to: '/citas', label: 'Citas', icon: '📅' },
  { to: '/zonas-seguras', label: 'Zonas seguras', icon: '🛡️' },
  { to: '/zonas-inseguras', label: 'Zonas inseguras', icon: '⚠️' },
  { to: '/mapa', label: 'Mapa de zonas', icon: '🗺️' },
  { to: '/profesionales', label: 'Profesionales', icon: '🩺' },
  { to: '/recursos', label: 'Recursos', icon: '📚' },
  { to: '/contactos', label: 'Contactos', icon: '👥' },
  { to: '/perfil', label: 'Mi perfil', icon: '💜' },
  { to: '/configuracion', label: 'Configuración', icon: '⚙️' },
  { to: '/nosotras', label: 'Nosotras', icon: 'ℹ️' },
  { to: '/servicios', label: 'Servicios', icon: '🤝' },
];

function claseNav({ isActive }) {
  return [
    'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
    isActive
      ? 'bg-gradient-to-r from-marca-oscuro to-violeta-600 text-white shadow-md'
      : 'text-violeta-800/85 hover:bg-violeta-50 hover:text-marca-oscuro',
  ].join(' ');
}

export default function Sidebar({ abierto, onCerrar }) {
  const { esAdmin } = useAuth();

  return (
    <>
      {abierto && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-marca-oscuro/40 backdrop-blur-sm lg:hidden"
          aria-label="Cerrar menú"
          onClick={onCerrar}
        />
      )}

      <aside
        className={[
          'fixed top-0 left-0 z-50 flex h-full w-64 flex-col border-r border-violeta-100 bg-gradient-to-b from-white to-violeta-50/50 shadow-xl transition-transform duration-300 lg:sticky lg:z-auto lg:translate-x-0 lg:shadow-none',
          abierto ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <div className="border-b border-violeta-100 bg-gradient-to-r from-marca-oscuro/5 to-violeta-100/30 p-5">
          <div className="flex items-center gap-3">
            <img
              src={LOGO_URL}
              alt="Alerta Violeta"
              className="h-11 w-11 rounded-full object-cover ring-2 ring-violeta-300/50"
            />
            <div>
              <p className="font-bold text-marca-oscuro">Alerta Violeta</p>
              <p className="text-xs text-violeta-600">Panel de cuidado</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label="Menú lateral">
          {enlaces.map((item) => (
            <NavLink key={item.to} to={item.to} className={claseNav} onClick={onCerrar}>
              <span>{item.icon}</span>
              {item.label}
              {item.destacado && (
                <span className="ml-auto rounded-full bg-violeta-200 px-2 py-0.5 text-[10px] font-bold text-marca-oscuro">
                  Hub
                </span>
              )}
            </NavLink>
          ))}
          {esAdmin && (
            <NavLink to="/admin" className={claseNav} onClick={onCerrar}>
              <span>⚙️</span> Administración
            </NavLink>
          )}
        </nav>

        <div className="border-t border-violeta-100 p-4">
          <NavLink
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl border border-violeta-200 bg-white py-2.5 text-sm font-semibold text-marca-oscuro shadow-sm transition hover:border-violeta-400 hover:bg-violeta-50 hover:shadow-md"
            onClick={onCerrar}
          >
            ← Volver al inicio
          </NavLink>
        </div>
      </aside>
    </>
  );
}
