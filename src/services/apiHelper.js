/**
 * Utilidades compartidas para llamadas API
 */

export function parsearRespuesta(resp) {
  const c = resp.data;
  if (c && typeof c.success === 'boolean') {
    if (!c.success) throw new Error(c.message || 'Error en la operación');
    return { success: true, data: c.data, message: c.message };
  }
  return { success: true, data: c, message: 'OK' };
}

/** Token del modo demo local (no válido para Spring Boot / SQL Server) */
export function esTokenDemo(token) {
  if (!token || typeof token !== 'string') return true;
  return token.startsWith('fake_jwt') || token.startsWith('mock.');
}

export function esErrorDeRed(error) {
  if (error?.status && error.status >= 400) return false;
  const msg = (error?.message || '').toLowerCase();
  if (/status code (401|403|404|409|422|500)/.test(msg)) return false;
  return (
    msg.includes('network error') ||
    msg.includes('network') ||
    msg.includes('conexión') ||
    msg.includes('connection') ||
    msg.includes('timeout') ||
    msg.includes('econnrefused') ||
    msg.includes('failed to fetch')
  );
}
