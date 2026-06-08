/**
 * Navbar — logo oficial + navegación responsiva
 */

import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ButtonLoader } from '../ui/Loader';

const LOGO_URL = '/images/logo-alerta-violeta.png';

function navClass({ isActive }) {
  return isActive
    ? 'rounded-xl bg-white/25 px-3 py-2 text-sm font-bold text-white shadow-sm'
    : 'rounded-xl px-3 py-2 text-sm font-medium text-white/90 transition-all duration-200 hover:bg-white/15 hover:text-white';
}

export default function NavbarAV() {
  const { usuario, sesion, logoutUsuario, esAdmin, estaAutenticada } = useAuth();
  const navegar = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cerrando, setCerrando] = useState(false);

  const salir = async () => {
    setCerrando(true);
    await logoutUsuario();
    setCerrando(false);
    navegar('/');
    setMenuAbierto(false);
  };

  const enlaces = [
    { to: '/', label: 'Inicio', fin: true },
    { to: '/explorar', label: '✦ Explorar', destacado: true },
    { to: '/nosotras', label: 'Nosotras' },
    { to: '/servicios', label: 'Servicios' },
    { to: '/contacto', label: 'Contacto' },
  ];

  if (estaAutenticada) {
    enlaces.push({ to: '/dashboard', label: 'Dashboard' }, { to: '/emergencia', label: '🚨 Emergencia' });
  }

  return (
    <header className="sticky top-0 z-50">
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-marca-oscuro"
        href="#contenido-principal"
      >
        Saltar al contenido
      </a>

      <nav
        className="border-b border-violeta-900/20 bg-gradient-to-r from-marca-oscuro via-violeta-900 to-violeta-800 shadow-nav"
        aria-label="Navegación principal"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 lg:px-6">
          <Link
            to="/"
            className="group flex items-center gap-3 no-underline transition-transform duration-300 hover:scale-[1.02]"
            onClick={() => setMenuAbierto(false)}
          >
            <img
              src={LOGO_URL}
              alt="Logo Alerta Violeta"
              className="h-12 w-12 rounded-full object-cover shadow-md ring-2 ring-white/30 transition group-hover:ring-white/60 md:h-14 md:w-14"
            />
            <span className="hidden text-lg font-bold tracking-tight text-white sm:inline">
              Alerta Violeta
            </span>
          </Link>

          <button
            type="button"
            className="rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-white lg:hidden"
            onClick={() => setMenuAbierto(!menuAbierto)}
            aria-expanded={menuAbierto}
            aria-label="Abrir menú"
          >
            {menuAbierto ? '✕' : '☰'}
          </button>

          <div
            className={`w-full lg:flex lg:w-auto lg:items-center lg:justify-between lg:gap-4 ${
              menuAbierto ? 'block' : 'hidden'
            }`}
          >
            <ul className="flex flex-col gap-1 py-3 lg:flex-row lg:items-center lg:py-0">
              {enlaces.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.fin}
                    className={({ isActive }) =>
                      `${navClass({ isActive })} ${item.destacado ? '!bg-violeta-500/40' : ''}`
                    }
                    onClick={() => setMenuAbierto(false)}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-2 border-t border-white/15 pt-3 lg:flex-row lg:items-center lg:border-0 lg:pt-0">
              {estaAutenticada ? (
                <>
                  <span className="truncate px-2 text-sm text-white/90 lg:max-w-[140px]">
                    Hola, <strong>{sesion?.nombre || usuario?.nombre}</strong>
                  </span>
                  {esAdmin && (
                    <Link
                      to="/admin"
                      className="rounded-full bg-amber-400/25 px-3 py-1 text-center text-xs font-bold text-amber-100"
                    >
                      Admin
                    </Link>
                  )}
                  <Link
                    to="/perfil"
                    className="rounded-xl border border-white/35 px-4 py-2 text-center text-sm text-white transition hover:bg-white/15"
                  >
                    Perfil
                  </Link>
                  <button
                    type="button"
                    className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-marca-oscuro shadow transition hover:bg-violeta-50"
                    onClick={salir}
                    disabled={cerrando}
                  >
                    {cerrando ? <ButtonLoader texto="Saliendo" /> : 'Cerrar sesión'}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="rounded-xl border border-white/40 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-white/15"
                    onClick={() => setMenuAbierto(false)}
                  >
                    Ingresar
                  </Link>
                  <Link
                    to="/registro"
                    className="rounded-xl bg-white px-4 py-2 text-center text-sm font-bold text-marca-oscuro shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                    onClick={() => setMenuAbierto(false)}
                  >
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
