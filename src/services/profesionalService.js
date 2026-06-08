/**
 * Profesionales — API REST (solicitudes siguen en mock local)
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';

export async function listarProfesionales() {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.get('/profesionales');
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API profesionales no disponible, usando mock:', e.message);
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/profesionales');
}

// ==========================
// Admin CRUD (API real)
// ==========================

export async function crearProfesional(payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/profesionales', payload);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/profesionales', payload);
}

export async function editarProfesional(id, payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.put(`/profesionales/${id}`, payload);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/profesionales', id, payload);
}

export async function eliminarProfesional(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.delete(`/profesionales/${id}`);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.deleteData('/api/profesionales', id);
}

export async function solicitarAyuda(payload) {
  const api = await import('./apiService');
  return api.postData('/api/solicitudes-profesionales', payload);
}

export async function actualizarSolicitudProfesional(id_solicitudAV, estadoYNotas) {
  const api = await import('./apiService');
  return api.updateData('/api/solicitudes-profesionales', id_solicitudAV, estadoYNotas);
}

export async function listarSolicitudes(filters = {}) {
  const qp = [];
  if (filters.id_usuariaAV) qp.push(`id_usuariaAV=${encodeURIComponent(filters.id_usuariaAV)}`);
  const suffix = qp.length ? `?${qp.join('&')}` : '';
  const api = await import('./apiService');
  return api.getData(`/api/solicitudes-profesionales${suffix}`);
}
