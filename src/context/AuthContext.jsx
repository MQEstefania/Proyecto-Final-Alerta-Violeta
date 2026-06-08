/**
 * Contexto de autenticación — sesión JWT + roles
 */

import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import * as Auth from '../services/authService';
import { ROL_ADMIN, ROL_PROFESIONAL } from '../utils/constants';

const AuthCtx = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(() => Auth.obtenerSesionLocal());

  const usuario = sesion?.usuaria ?? null;
  const estaAutenticada = Auth.haySesionActiva();
  const esAdmin = Auth.esAdministradora(sesion);
  const esProfesional = (sesion?.rol || usuario?.rol) === ROL_PROFESIONAL;

  const refrescarSesion = useCallback(() => {
    setSesion(Auth.obtenerSesionLocal());
  }, []);

  const loginUsuario = useCallback(async (email, contraseña, tipoUsuario = 'USUARIA') => {
    const res = await Auth.login({ email, contraseña, tipoUsuario });
    if (res.success) setSesion(Auth.obtenerSesionLocal());
    return res;
  }, []);

  const logoutUsuario = useCallback(async () => {
    await Auth.logout();
    setSesion(null);
  }, []);

  const valores = useMemo(
    () => ({
      usuario,
      sesion,
      refrescarSesion,
      estaAutenticada,
      esAdmin,
      esProfesional,
      loginUsuario,
      logoutUsuario,
    }),
    [usuario, sesion, refrescarSesion, estaAutenticada, esAdmin, esProfesional, loginUsuario, logoutUsuario],
  );

  return <AuthCtx.Provider value={valores}>{children}</AuthCtx.Provider>;
}
