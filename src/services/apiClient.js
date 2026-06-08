/**
 * Cliente HTTP centralizado con Axios.
 * Interceptores: adjunta JWT y maneja errores comunes.
 */

import axios from 'axios';
import { KEY_SESSION } from '../utils/constants';
import * as storage from './storageService';
import { esTokenDemo } from './apiHelper';

const URL_BASE = import.meta.env.VITE_API_URL || '/api';

export const apiClient = axios.create({
  baseURL: URL_BASE,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

/** Adjunta token Bearer desde la sesión guardada en localStorage */
apiClient.interceptors.request.use((config) => {
  const sesion = storage.get(KEY_SESSION, null);
  const token = sesion?.token;
  if (token && !esTokenDemo(token)) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/** Normaliza mensajes de error para toasts (conserva status HTTP para no confundir 403 con red caída) */
apiClient.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    const datos = error.response?.data;
    const mensaje =
      datos?.message ||
      datos?.mensaje ||
      error.message ||
      'Error de conexión con el servidor';
    const err = new Error(mensaje);
    if (error.response?.status) err.status = error.response.status;
    return Promise.reject(err);
  },
);

export default apiClient;
