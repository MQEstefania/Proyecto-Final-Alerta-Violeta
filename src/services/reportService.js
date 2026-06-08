/**
 * Servicio unificado de reportes — API REST con respaldo mock
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';

function mapearParaApi(datos) {
  return {
    tipoViolencia: datos.tipo_violencia,
    otraViolencia: datos.otra_violencia || null,
    descripcion: datos.descripcion,
    ubicacion: datos.ubicacion,
    ciudad: datos.ciudad,
    fechaIncidente: datos.fecha_incidente,
    nivelUrgencia: datos.nivel_urgencia,
  };
}

export async function listarReportes() {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.get('/reportes/mis-reportes');
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API reportes no disponible, usando mock:', e.message);
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/reportes');
}

/** Admin: lista TODOS los reportes (requiere rol ADMINISTRADOR) */
export async function listarReportesAdmin() {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.get('/reportes');
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/reportes');
}

export async function crearReporte(datos) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/reportes', mapearParaApi(datos));
      return parsearRespuesta(resp);
    } catch (e) {
      return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/reportes', datos);
}

export async function eliminarReporte(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.delete(`/reportes/${id}`);
      return parsearRespuesta(resp);
    } catch (e) {
      return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.deleteData('/api/reportes', id);
}
