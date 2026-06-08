/**
 * Citas — API REST con respaldo mock
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';

export async function listarMisCitas(esProfesional = false) {
  if (USAR_API_REAL) {
    try {
      const ruta = esProfesional ? '/citas/profesional' : '/citas/mis-citas';
      const resp = await apiClient.get(ruta);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API citas no disponible, usando mock:', e.message);
    }
  }
  const api = await import('./apiService');
  return api.getData('/api/citas');
}

export async function listarCitasProfesional() {
  return listarMisCitas(true);
}

export async function confirmarCita(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.patch(`/citas/${id}/estado`, { estado: 'Confirmada' });
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/citas', id, { estado: 'Confirmada' });
}

export async function agendarCita(datos) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/citas', {
        idProfesional: datos.id_profesionalAVF || datos.idProfesional,
        motivo: datos.motivo,
        modalidad: datos.modalidad,
        fecha: datos.fecha,
        hora: datos.hora,
      });
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/citas', datos);
}

export async function cancelarCita(id) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.patch(`/citas/${id}/cancelar`);
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) return { success: false, message: e.message };
    }
  }
  const api = await import('./apiService');
  return api.updateData('/api/citas', id, { estado: 'Cancelada' });
}
