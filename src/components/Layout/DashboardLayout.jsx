/**
 * Layout dashboard — sidebar + header con identidad marca
 */

import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import FooterAV from '../Footer/Footer';
import { useAuth } from '../../context/AuthContext';
import { ButtonLoader } from '../ui/Loader';
import ApiEstado from '../ui/ApiEstado';

const LOGO_URL = '/images/logo-alerta-violeta.png';

export default function DashboardLayout() {
  const { sesion, logoutUsuario, esAdmin } = useAuth();
  const navegar = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [cerrando, setCerrando] = useState(false);

  const salir = async () => {
    setCerrando(true);
    await logoutUsuario();
    setCerrando(false);
    navegar('/');
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-suave">
      <div className="flex flex-1">
        <Sidebar abierto={menuAbierto} onCerrar={() => setMenuAbierto(false)} />

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 border-b border-violeta-100/80 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-xl">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="rounded-xl border border-violeta-200 bg-violeta-50 px-3 py-2 text-sm font-semibold text-marca-oscuro transition hover:bg-violeta-100 lg:hidden"
                  onClick={() => setMenuAbierto(true)}
                >
                  ☰ Menú
                </button>
                <Link to="/dashboard" className="hidden items-center gap-2 sm:flex">
                  <img
                    src={LOGO_URL}
                    alt=""
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-violeta-200"
                  />
                  <span className="text-sm font-bold text-marca-oscuro">Panel</span>
                </Link>
              </div>

              <p className="hidden truncate text-sm text-violeta-800 md:block">
                <span className="text-violeta-500">Bienvenida,</span>{' '}
                <strong>{sesion?.nombre}</strong>
                {esAdmin && (
                  <span className="ml-2 rounded-full bg-gradient-to-r from-marca-oscuro to-violeta-600 px-2 py-0.5 text-xs text-white">
                    Admin
                  </span>
                )}
              </p>

              <div className="flex items-center gap-2">
                <ApiEstado />
                <Link
                  to="/explorar"
                  className="hidden rounded-full bg-violeta-100 px-4 py-1.5 text-sm font-semibold text-marca-oscuro transition hover:bg-violeta-200 sm:inline-flex"
                >
                  ✦ Explorar
                </Link>
                <Link to="/emergencia" className="btn-emergencia !px-4 !py-2 text-sm">
                  🚨 SOS
                </Link>
                <button
                  type="button"
                  onClick={salir}
                  disabled={cerrando}
                  className="rounded-full border-2 border-violeta-200 px-4 py-1.5 text-sm font-semibold text-marca-oscuro transition hover:border-violeta-400 hover:bg-violeta-50"
                >
                  {cerrando ? <ButtonLoader texto="" /> : 'Salir'}
                </button>
              </div>
            </div>
          </header>

          <main id="contenido-principal" className="flex-1 p-4 md:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>

      <FooterAV />
    </div>
  );
}
