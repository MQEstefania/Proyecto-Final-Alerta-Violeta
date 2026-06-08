/**
 * storageService.js
 * ----------------------------
 * Encapsula TODO el acceso a LocalStorage.
 *
 * ¿Por qué LocalStorage?
 * - Permite persistir datos en el navegador sin backend.
 * - Los datos sobreviven a recargas de página en el mismo origen (dominio + protocolo + puerto).
 *
 * IMPORTANTE:
 * - No guardar información realmente sensible (contraseñas reales): aquí son datos de DEMOSTRACIÓN.
 */

/**
 * Intenta serializar un valor a JSON.
 * Si falla, muestra una advertencia en consola (no rompe la app silenciosamente).
 */
export function save(key, value) {
  try {
    const serialized = JSON.stringify(value);
    window.localStorage.setItem(key, serialized);
    return true;
  } catch (e) {
    console.warn('[storageService] save(): no se pudo guardar.', e);
    return false;
  }
}

/**
 * Lee un valor y lo parsea desde JSON.
 * @param {string} key Clave guardada previamente.
 * @param {any} defaultValue Si no existe la clave o el JSON es inválido.
 */
export function get(key, defaultValue = null) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return defaultValue;
    return JSON.parse(raw);
  } catch (e) {
    console.warn('[storageService] get(): JSON inválido o lectura bloqueada.', e);
    return defaultValue;
  }
}

/**
 * Elimina una clave puntual del almacenamiento local.
 */
export function remove(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (e) {
    console.warn('[storageService] remove(): error al eliminar clave.', e);
    return false;
  }
}

/**
 * Vacía todo el LocalStorage del sitio.
 * CUIDADO: borra cualquier otro dato de la aplicación guardado con la misma API.
 */
export function clear() {
  try {
    window.localStorage.clear();
    return true;
  } catch (e) {
    console.warn('[storageService] clear(): no se pudo limpiar LocalStorage.', e);
    return false;
  }
}
