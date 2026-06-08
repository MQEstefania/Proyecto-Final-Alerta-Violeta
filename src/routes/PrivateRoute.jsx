/**
 * Protege rutas que requieren sesión activa
 */

import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function PrivateRoute() {
  const { estaAutenticada } = useAuth();
  const loc = useLocation();

  if (!estaAutenticada) {
    return <Navigate to="/login" replace state={{ from: loc }} />;
  }

  return <Outlet />;
}
