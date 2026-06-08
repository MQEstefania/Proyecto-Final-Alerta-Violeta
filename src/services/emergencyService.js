/**
 * Botón de emergencia — API REST con respaldo mock
 */

import apiClient from './apiClient';
import { USAR_API_REAL } from '../utils/constants';
import { parsearRespuesta, esErrorDeRed } from './apiHelper';

export async function enviarAlertaEmergenciaSimulada({ ubicacion }) {
  if (USAR_API_REAL) {
    try {
      const resp = await apiClient.post('/emergencias', { ubicacion: ubicacion || '' });
      return parsearRespuesta(resp);
    } catch (e) {
      if (!esErrorDeRed(e)) throw e;
      console.warn('API emergencias no disponible, usando mock:', e.message);
    }
  }
  const api = await import('./apiService');
  return api.postData('/api/emergencias', { ubicacion });
}
