/**
 * Archivo de “tipos” en comentarios JSDoc (sin TypeScript, pedagógico).
 * Estos typedef describen el modelo de datos obligatorio del proyecto.
 */

/**
 * @typedef {Object} UsuariaAV
 * @property {string} id_usuariaAV
 * @property {string} nombre
 * @property {string} apellido
 * @property {string} fecha_nacimiento ISO o string de input date
 * @property {string} email
 * @property {string} contraseña
 * @property {string} telefono
 * @property {string} ubicacion
 * @property {string} fecha_registro
 * @property {string} [rol]
 * @property {boolean} [bloqueada]
 */

/**
 * @typedef {Object} Reporte_EmergenciaAV
 * @property {string} id_reporteemeAV
 * @property {string} id_usuariaAV
 * @property {string|null} id_zonaseguraAV
 * @property {string} fecha_hora
 * @property {string} ubicacion
 * @property {string} descripcion
 * @property {string} tipo_incidente
 * @property {string} estado
 */

/**
 * @typedef {Object} Profesional_ApoyoAV
 * @property {string} id_profesionalAV
 * @property {string} nombre
 * @property {string} apellido
 * @property {string} email
 * @property {string} telefono
 * @property {string} profesion
 */

/**
 * @typedef {Object} Recurso_ApoyoAV
 * @property {string} id_recursoAV
 * @property {string} titulo
 * @property {string} descripcion
 * @property {string} link
 */

/**
 * @typedef {Object} Contacto_EmergenciaAV
 * @property {string} id_contactoAV
 * @property {string} id_usuariaAV
 * @property {string} nombre
 * @property {string} telefono
 * @property {string} relacion
 */

export {};
