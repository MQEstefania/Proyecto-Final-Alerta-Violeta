/**
 * Recursos de apoyo — API REST con respaldo mock
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';

export async function listarRecursos(tipo = '') {
  if (USAR_API_REAL) {
    try {
      const params = tipo ? { tipo } : {};
      const resp = await apiClient.get('/recursos', { params });
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API recursos no disponible, usando mock:', e.message);
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/recursos');
}

export async function crearRecurso(payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/recursos', {
        nombre: payload.titulo || payload.nombre,
        descripcion: payload.descripcion,
        tipoRecurso: payload.tipoRecurso || 'Educativo',
        enlace: payload.link || payload.enlace || '#',
      });
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/recursos', payload);
}

export async function editarRecurso(id, payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.put(`/recursos/${id}`, {
        nombre: payload.titulo || payload.nombre,
        descripcion: payload.descripcion,
        enlace: payload.link || payload.enlace,
      });
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/recursos', id, payload);
}

export async function eliminarRecurso(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.delete(`/recursos/${id}`);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.deleteData('/api/recursos', id);
}
