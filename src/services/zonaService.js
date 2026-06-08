/**
 * Zonas seguras e inseguras — API REST con respaldo mock
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';
import { normalizeUbicacionKey } from '../utils/helpers';

export async function listarZonasSeguras(ciudad = '') {
  if (USAR_API_REAL) {
    try {
      const params = ciudad ? { ciudad } : {};
      const resp = await apiClient.get('/zonas-seguras', { params });
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API zonas seguras no disponible, usando mock:', e.message);
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/zonas-seguras');
}

export async function listarZonasInseguras() {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.get('/zonas-inseguras');
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API zonas inseguras no disponible, usando mock:', e.message);
    }
  }
  const { zonasSegurasMock } = await import('../mocks/zonasMock');
  return {
    success: true,
    data: [
      { nombreZona: 'Comuna 13', comuna: 'Comuna 13', totalReportes: 18, nivelRiesgo: 5 },
      { nombreZona: 'Centro', comuna: 'Comuna 10', totalReportes: 11, nivelRiesgo: 4 },
    ],
  };
}

// ==========================
// Admin CRUD (API real)
// ==========================

export async function crearZonaSegura(payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/zonas-seguras', payload);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/zonas-seguras', payload);
}

export async function editarZonaSegura(id, payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.put(`/zonas-seguras/${id}`, payload);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/zonas-seguras', id, payload);
}

export async function eliminarZonaSegura(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.delete(`/zonas-seguras/${id}`);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.deleteData('/api/zonas-seguras', id);
}

export async function crearZonaInsegura(payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/zonas-inseguras', payload);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/zonas-inseguras', payload);
}

export async function editarZonaInsegura(id, payload) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.put(`/zonas-inseguras/${id}`, payload);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/zonas-inseguras', id, payload);
}

export async function eliminarZonaInsegura(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.delete(`/zonas-inseguras/${id}`);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.deleteData('/api/zonas-inseguras', id);
}

/**
 * Agrega zonas de riesgo desde reportes (sin tabla propia en BD académica).
 */
export function construirZonasDeRiesgoDesdeReportes(reportes = []) {
  const map = new Map();
  reportes.forEach((rep) => {
    const ubicacion = rep.ubicacion || rep.ubicacion_incidente;
    const key = normalizeUbicacionKey(ubicacion);
    if (!key) return;
    const prev = map.get(key) || {
      clave_original: String(ubicacion).trim(),
      conteo_incidentes: 0,
      tipos_detectados: new Set(),
      ultima_actualizacion: rep.fecha_hora || rep.fecha_incidente || '',
    };
    prev.conteo_incidentes += 1;
    const tipo = rep.tipo_incidente || rep.tipoViolencia || rep.tipo_violencia;
    if (tipo) prev.tipos_detectados.add(tipo);
    map.set(key, prev);
  });
  return Array.from(map.values()).map((z) => ({
    ubicacion_etiqueta: z.clave_original,
    nivel_riesgo:
      z.conteo_incidentes >= 4 ? 'alto' : z.conteo_incidentes >= 2 ? 'medio' : 'bajo',
    conteo_incidentes: z.conteo_incidentes,
    tipos_detectados: Array.from(z.tipos_detectados),
    ultima_actualizacion: z.ultima_actualizacion,
  }));
}

/** Nombre legible de zona segura (API o mock) */
export function etiquetaZonaSegura(z) {
  return z.nombreLugar || z.nombre_lugar || z.nombre || 'Lugar de apoyo';
}

export function direccionZonaSegura(z) {
  return z.direccion || z.direccion_aproximada || '—';
}
