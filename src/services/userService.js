/**
 * Usuarias — API REST con respaldo mock
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';
import { normalizarUsuariaApi, usuariaParaApi } from '../utils/mapearDatos';
import * as Auth from './authService';

export async function registrarUsuaria(datosUsuario) {
  if (USAR_API_REAL) {
    return Auth.registro({
      nombre: datosUsuario.nombre,
      email: datosUsuario.email,
      telefono: datosUsuario.telefono,
      ciudad: datosUsuario.ciudad || datosUsuario.ubicacion,
      fecha_nacimiento: datosUsuario.fecha_nacimiento,
      contraseña: datosUsuario.contraseña,
    });
  }
  const api = await import('./apiService');
  return api.postData('/api/usuarios', datosUsuario);
}

export async function obtenerUsuariaPorId(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.get(`/usuarias/${id}`);
      const res = parsearRespuesta(resp);
      if (res.success && res.data) {
        return { ...res, data: normalizarUsuariaApi(res.data) };
      }
      return res;
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
    }
  }
  const api = await import('./apiService');
  return api.getData(`/api/usuarias/${id}`);
}

export async function actualizarPerfilUsuario(id, parches) {
  const body = usuariaParaApi(parches);
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.put(`/usuarias/${id}`, body);
      const res = parsearRespuesta(resp);
      if (res.success && res.data) {
        return { ...res, data: normalizarUsuariaApi(res.data) };
      }
      return res;
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/usuarias', id, parches);
}

export async function listarUsuarias() {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.get('/usuarias');
      const res = parsearRespuesta(resp);
      if (res.success) {
        return { ...res, data: (res.data || []).map(normalizarUsuariaApi) };
      }
      return res;
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/usuarias');
}

export async function eliminarCuentaUsuaria(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.delete(`/usuarias/${id}`);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.deleteData('/api/usuarias', id);
}
