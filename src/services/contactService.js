/**
 * Contactos de emergencia — API REST con respaldo mock
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';
import { normalizarContactoApi, contactoParaApi } from '../utils/mapearDatos';

function mapListaContactos(res) {
  if (!res?.success) return res;
  const lista = Array.isArray(res.data) ? res.data.map(normalizarContactoApi) : [];
  return { ...res, data: lista };
}

export async function listarContactosPorUsuaria() {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.get('/contactos');
      return mapListaContactos(parsearRespuesta(resp));
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API contactos no disponible, usando mock:', e.message);
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/contactos');
}

export async function crearContacto(datos) {
  const body = contactoParaApi(datos);
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/contactos', body);
      const res = parsearRespuesta(resp);
      if (res.success && res.data) {
        return { ...res, data: normalizarContactoApi(res.data) };
      }
      return res;
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/contactos', { ...datos, ...body });
}

export async function editarContacto(id, datos) {
  const body = contactoParaApi(datos);
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.put(`/contactos/${id}`, body);
      const res = parsearRespuesta(resp);
      if (res.success && res.data) {
        return { ...res, data: normalizarContactoApi(res.data) };
      }
      return res;
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/contactos', id, datos);
}

export async function eliminarContacto(id) {
  if (!id) {
    return { success: false, message: 'ID de contacto no válido' };
  }
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.delete(`/contactos/${id}`);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.deleteData('/api/contactos', id);
}
