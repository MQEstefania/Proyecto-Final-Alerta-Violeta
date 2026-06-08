/**
 * Autenticación — API Spring Boot con respaldo mock si el servidor no está disponible
 */

import apiClient from './apiClient';
import * as storage from './storageService';
import { KEY_SESSION, ROL_ADMIN, USAR_API_REAL } from '../utils/constants';
import { esErrorDeRed, esTokenDemo } from './apiHelper';

/** Normaliza sesión para compatibilidad con componentes existentes */
function guardarSesion(authData, emailFallback = '', modoDemo = false) {
  const rol = authData.rol || authData.usuaria?.rol || 'USUARIA';
  const token = authData.token || authData.token_simulado;
  const sesion = {
    token,
    modoDemo: modoDemo || esTokenDemo(token),
    rol,
    id: authData.id ?? authData.usuaria?.id_usuariaAV ?? authData.usuaria?.id,
    nombre: authData.nombre || authData.usuaria?.nombre || 'Usuaria',
    email: authData.email || authData.usuaria?.email || emailFallback,
    usuaria: {
      id_usuariaAV: rol === 'USUARIA' ? authData.id ?? authData.usuaria?.id_usuariaAV : null,
      id: authData.id ?? authData.usuaria?.id_usuariaAV,
      nombre: authData.nombre || authData.usuaria?.nombre,
      apellido: authData.usuaria?.apellido,
      rol,
      email: authData.email || authData.usuaria?.email || emailFallback,
    },
  };
  storage.save(KEY_SESSION, sesion);
  return sesion;
}

function respuestaApi(resp) {
  const cuerpo = resp.data;
  if (cuerpo && typeof cuerpo.success === 'boolean') {
    if (!cuerpo.success) throw new Error(cuerpo.message || 'Error en la operación');
    return { success: true, message: cuerpo.message, data: cuerpo.data };
  }
  return { success: true, message: 'OK', data: cuerpo };
}

/** Login contra mocks LocalStorage (mismos usuarios que el script SQL) */
async function loginMockLocal(email, contraseña, tipoUsuario) {
  const { postData } = await import('./apiService');
  const res = await postData('/api/auth/login', { email, contraseña, tipoUsuario });
  if (!res.success) return res;

  const payload = res.data?.data || res.data || {};
  const u = payload.usuaria || payload;
  const rol = u.rol || tipoUsuario || 'USUARIA';

  const authData = {
    token: payload.token_simulado || payload.token || `mock.${Date.now()}`,
    rol,
    id: u.id_usuariaAV || u.id,
    nombre: u.apellido ? `${u.nombre} ${u.apellido}`.trim() : u.nombre,
    email: u.email || email,
    usuaria: u,
  };
  guardarSesion(authData, email, true);
  return {
    success: true,
    message:
      'Sesión iniciada solo en este navegador (no SQL Server). Para datos reales, inicia el backend y vuelve a iniciar sesión.',
    data: authData,
    modoDemo: true,
  };
}

export async function login({ email, contraseña, tipoUsuario = 'USUARIA' }) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/auth/login', {
        email,
        password: contraseña,
        tipoUsuario,
      });
      const res = respuestaApi(resp);
      guardarSesion({ ...res.data, email }, email);
      return { success: true, message: res.message, data: res.data };
    } catch (error) {
      if (esErrorDeRed(error)) {
        console.warn('Backend no disponible, usando demo local:', error.message);
        return loginMockLocal(email, contraseña, tipoUsuario);
      }
      const msg = error.message || 'Credenciales incorrectas';
      if (msg.toLowerCase().includes('credenciales')) {
        return {
          success: false,
          message:
            'Credenciales incorrectas. Usa maria@gmail.com / Alerta123 (usuaria) con el backend encendido, o reinicia npm run dev.',
        };
      }
      return { success: false, message: msg };
    }
  }

  return loginMockLocal(email, contraseña, tipoUsuario);
}

export async function registro(datos) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/auth/registro', {
        nombre: datos.nombre,
        email: datos.email,
        telefono: datos.telefono,
        ciudad: datos.ciudad,
        fechaNacimiento: datos.fecha_nacimiento,
        password: datos.contraseña || datos.password,
      });
      const res = respuestaApi(resp);
      guardarSesion({ ...res.data, email: datos.email }, datos.email);
      return { success: true, message: res.message, data: res.data };
    } catch (error) {
      if (esErrorDeRed(error)) {
        return {
          success: false,
          message:
            'No se pudo conectar con el servidor (puerto 8080). La cuenta NO se guardó en SQL Server. Inicia Spring Boot (IntelliJ → AlertaVioletaApplication) y registra de nuevo.',
        };
      }
      if (error.status === 403) {
        return {
          success: false,
          message:
            'El servidor rechazó la petición (403). Reinicia el backend en IntelliJ para aplicar CORS (puerto 5174) y vuelve a intentar.',
        };
      }
      return { success: false, message: error.message };
    }
  }

  const { postData } = await import('./apiService');
  return postData('/api/auth/registro', datos);
}

export async function logout() {
  storage.remove(KEY_SESSION);
  return { success: true };
}

export function obtenerSesionLocal() {
  return storage.get(KEY_SESSION, null);
}

export function haySesionActiva() {
  const s = obtenerSesionLocal();
  return !!(s?.token && s?.id);
}

export function esAdministradora(sesion) {
  const rol = sesion?.rol || sesion?.usuaria?.rol || '';
  return rol === ROL_ADMIN;
}

export function esProfesional(sesion) {
  return (sesion?.rol || sesion?.usuaria?.rol) === 'PROFESIONAL';
}

export function sincronizarSesionUsuario(usuariaActualizada) {
  const base = obtenerSesionLocal();
  if (!base?.token) return false;
  const nombreDisplay =
    usuariaActualizada.apellido
      ? `${usuariaActualizada.nombre} ${usuariaActualizada.apellido}`.trim()
      : usuariaActualizada.nombre || base.nombre;
  const fusionado = {
    ...base,
    nombre: nombreDisplay,
    email: usuariaActualizada.email || base.email,
    usuaria: { ...base.usuaria, ...usuariaActualizada, id_usuariaAV: usuariaActualizada.id_usuariaAV ?? base.usuaria?.id_usuariaAV },
  };
  storage.save(KEY_SESSION, fusionado);
  return true;
}
