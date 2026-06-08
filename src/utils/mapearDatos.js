/**
 * Adapta respuestas del backend Spring (camelCase) al formato del frontend.
 */

export function separarNombreCompleto(nombreCompleto = '') {
  const partes = String(nombreCompleto).trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return { nombre: '', apellido: '' };
  if (partes.length === 1) return { nombre: partes[0], apellido: '' };
  return { nombre: partes[0], apellido: partes.slice(1).join(' ') };
}

export function unirNombreYApellido(nombre, apellido) {
  return `${String(nombre || '').trim()} ${String(apellido || '').trim()}`.trim();
}

/** Evita mostrar hash BCrypt o texto de contraseña en el campo teléfono */
export function sanitizarTelefono(valor) {
  if (valor == null) return '';
  const t = String(valor).trim();
  if (!t) return '';
  if (t.startsWith('$2a$') || t.startsWith('$2b$') || t.startsWith('$2y$')) return '';
  if (/^Alerta123$/i.test(t)) return '';
  if (t.length > 20 && !/^[\d+\s()-]{7,}$/.test(t)) return '';
  return t;
}

export function esTelefonoValido(telefono) {
  const t = sanitizarTelefono(telefono);
  return /^[\d+\s()-]{7,20}$/.test(t);
}

export function normalizarUsuariaApi(u) {
  if (!u) return null;
  const { nombre, apellido } = separarNombreCompleto(u.nombre);
  const fecha = u.fechaNacimiento ?? u.fecha_nacimiento ?? '';
  return {
    id_usuariaAV: u.id ?? u.id_usuariaAVF,
    id: u.id ?? u.id_usuariaAVF,
    nombre,
    apellido,
    email: u.email || '',
    telefono: sanitizarTelefono(u.telefono),
    ciudad: u.ciudad || '',
    ubicacion: u.ciudad || u.ubicacion || '',
    fecha_nacimiento: typeof fecha === 'string' ? fecha.slice(0, 10) : fecha,
    rol: u.rol || 'USUARIA',
  };
}

export function usuariaParaApi(parciales) {
  return {
    nombre: unirNombreYApellido(parciales.nombre, parciales.apellido),
    email: parciales.email,
    telefono: parciales.telefono,
    ciudad: parciales.ciudad || parciales.ubicacion,
    fechaNacimiento: parciales.fecha_nacimiento || parciales.fechaNacimiento || null,
    ...(parciales.contraseña || parciales.password
      ? { password: parciales.contraseña || parciales.password }
      : {}),
  };
}

export function normalizarContactoApi(c) {
  if (!c) return null;
  return {
    id_contactoAV: c.id ?? c.id_contactoAVF ?? c.id_contactoAV,
    nombre: c.nombreCompleto ?? c.nombre ?? '',
    telefono: c.telefono ?? '',
    relacion: c.parentesco ?? c.relacion ?? '',
  };
}

export function contactoParaApi(datos) {
  return {
    nombreCompleto: datos.nombre ?? datos.nombreCompleto ?? '',
    telefono: datos.telefono ?? '',
    parentesco: datos.relacion ?? datos.parentesco ?? '',
  };
}
