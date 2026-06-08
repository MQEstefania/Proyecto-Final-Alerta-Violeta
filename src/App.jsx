/**
 * Raíz SPA — proveedor autenticación + rutas navegabilidad navegador.
 */

import React from 'react';
import AppRouter from './routes/AppRouter';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import PreferenceBootstrap from './components/Layout/PreferenceBootstrap';

export default function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <PreferenceBootstrap />
        <AppRouter />
      </ToastProvider>
    </AuthProvider>
  );
}
