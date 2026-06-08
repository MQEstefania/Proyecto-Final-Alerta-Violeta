/**
 * Layout público — fondo suave y ancho amplio para inicio
 */

import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import NavbarAV from '../Navbar/Navbar';
import FooterAV from '../Footer/Footer';

export default function MainLayout() {
  const { pathname } = useLocation();
  const esInicio = pathname === '/';
  const esAuth = pathname === '/login' || pathname === '/registro';

  return (
    <div className="flex min-h-screen flex-col bg-gradient-suave">
      <NavbarAV />
      <main id="contenido-principal" tabIndex={-1} className="flex-grow-1">
        <div
          className={`mx-auto w-full px-4 py-6 md:px-6 md:py-8 ${
            esInicio ? 'max-w-7xl' : esAuth ? 'max-w-4xl' : 'max-w-6xl'
          }`}
        >
          <Outlet />
        </div>
      </main>
      <FooterAV />
    </div>
  );
}
