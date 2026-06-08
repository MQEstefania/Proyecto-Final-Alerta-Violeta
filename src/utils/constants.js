/**
 * Constantes centralizadas — Alerta Violeta
 */

export const LS_PREFIX = 'av_';

/** Sesión JWT + datos de usuario */
export const KEY_SESSION = `${LS_PREFIX}sesion`;

/** Alias usado por apiClient */
export const CLAVE_TOKEN = KEY_SESSION;

export const KEY_USUARIAS = `${LS_PREFIX}usuarias`;
export const KEY_REPORTES = `${LS_PREFIX}reportes`;
export const KEY_CONTACTOS = `${LS_PREFIX}contactos`;
export const KEY_RECURSOS = `${LS_PREFIX}recursos`;
export const KEY_SOLICITUDES_PROF = `${LS_PREFIX}solicitudes_profesionales`;
export const KEY_PREFERENCIAS = `${LS_PREFIX}preferencias`;

/** Roles alineados con JWT del backend */
export const ROL_USUARIA = 'USUARIA';
export const ROL_ADMIN = 'ADMINISTRADOR';
export const ROL_PROFESIONAL = 'PROFESIONAL';

/** Modo API: true = Spring Boot, false = mocks LocalStorage */
export const USAR_API_REAL = import.meta.env.VITE_USAR_API !== 'false';

export const TIPOS_VIOLENCIA = [
  'Fisica',
  'Psicologica',
  'Sexual',
  'Economica',
  'Acoso',
  'Otra',
];

export const NIVELES_URGENCIA = ['Baja', 'Media', 'Alta', 'Critica'];

export const TIPOS_RECURSO = [
  { clave: 'Psicologico', titulo: 'Atención psicológica', icono: '🧠' },
  { clave: 'Social', titulo: 'Atención social', icono: '🤝' },
  { clave: 'Legal', titulo: 'Atención legal', icono: '⚖️' },
  { clave: 'Educativo', titulo: 'Material educativo', icono: '📖' },
];
