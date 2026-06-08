/**
 * Funciones auxiliares reutilizables (validación ligera y generación de ids).
 */

/**
 * Valida formato básico de email (uso pedagógico; en backend habría validación robusta).
 * @param {string} email
 */
export function isValidEmail(email) {
  if (!email || typeof email !== 'string') return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

/**
 * Identificadores únicos locales (no sustituyen ids de base de datos reales).
 */
export function generateLocalId(prefix) {
  const r = crypto.randomUUID ? crypto.randomUUID() : `id_${Date.now()}_${Math.random()}`;
  return `${prefix}_${r}`;
}

/**
 * Normaliza texto de ubicación para agrupar reportes similares en el mapa de riesgo simulado.
 * @param {string} ubicacion
 */
export function normalizeUbicacionKey(ubicacion) {
  if (!ubicacion) return '';
  return ubicacion.trim().toLowerCase();
}
