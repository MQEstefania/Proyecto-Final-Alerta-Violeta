/**
 * Recursos de apoyo / servicios
 */

import apiClient from './apiClient';

export async function listarRecursos(tipo = '') {
  const params = tipo ? { tipo } : {};
  const resp = await apiClient.get('/recursos', { params });
  const c = resp.data;
  if (!c.success) throw new Error(c.message);
  return { success: true, data: c.data };
}
