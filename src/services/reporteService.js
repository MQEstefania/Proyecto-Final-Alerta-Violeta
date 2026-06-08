/**
 * Servicio de reportes — consume API REST
 */

import apiClient from './apiClient';

function parsear(resp) {
  const c = resp.data;
  if (!c.success) throw new Error(c.message);
  return { success: true, data: c.data, message: c.message };
}

export async function listarMisReportes() {
  const resp = await apiClient.get('/reportes/mis-reportes');
  return parsear(resp);
}

export async function crearReporte(datos) {
  const resp = await apiClient.post('/reportes', {
    tipoViolencia: datos.tipo_violencia || datos.tipoViolencia,
    otraViolencia: datos.otra_violencia || datos.otraViolencia || null,
    descripcion: datos.descripcion,
    ubicacion: datos.ubicacion,
    ciudad: datos.ciudad,
    fechaIncidente: datos.fecha_incidente || datos.fechaIncidente,
    nivelUrgencia: datos.nivel_urgencia || datos.nivelUrgencia,
  });
  return parsear(resp);
}

export async function listarTodosAdmin() {
  const resp = await apiClient.get('/reportes');
  return parsear(resp);
}

/** Compatibilidad con Dashboard anterior */
export async function listarReportes(filtros = {}) {
  try {
    if (filtros.id_usuariaAV) return listarMisReportes();
    return listarMisReportes();
  } catch (e) {
    const { getData } = await import('./apiService');
    return getData('/api/reportes', filtros);
  }
}
