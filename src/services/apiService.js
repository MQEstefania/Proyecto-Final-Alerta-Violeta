/**
 * apiService.js
 * ----------------------------
 * CAPA CENTRAL QUE SIMULA UNA API REST.
 *
 * FASE 1 (actual): LocalStorage + Promesas + delays.
 * FASE 2 (futura): reemplazar el cuerpo de cada método por fetch() / axios contra Java + SQL Server.
 *
 * Esta capa DEBE parecer respuestas reales HTTP:
 * - success
 * - message
 * - data (o data anidada según endpoint)
 * - status simulado
 *
 * IMPORTANTE PARA ESTUDIANTES:
 * Una Promise representa trabajo asíncrono. `setTimeout` imita esperar a una red real.
 */

import * as storage from './storageService';
import {
  KEY_CONTACTOS,
  KEY_REPORTES,
  KEY_RECURSOS,
  KEY_SESSION,
  KEY_SOLICITUDES_PROF,
  KEY_USUARIAS,
  ROL_ADMIN,
  ROL_USUARIA,
} from '../utils/constants';
import { generateLocalId, isValidEmail } from '../utils/helpers';
import { contactosMockInicial } from '../mocks/contactosMock';
import { reportesMockInicial } from '../mocks/reportesMock';
import { recursosMockInicial } from '../mocks/recursosMock';
import { usuariosMockInicial } from '../mocks/usuariosMock';
import { profesionalesMock } from '../mocks/profesionalesMock';
import { zonasSegurasMock } from '../mocks/zonasMock';

/**
 * Probabilidad de error simulado (para demostrar manejo de reject en UI).
 * Si quieres desactivarlo temporalmente pon 0 en desarrollo local.
 */
const SIMULATE_ERROR_RATE = 0.05;

/** Latencia en milisegundos aleatoria */
function randomLatencyMs() {
  const min = 450;
  const max = 1200;
  return Math.round(min + Math.random() * (max - min));
}

/**
 * Envuelve un executor en delay + probabilidad error 503 ficticio.
 * @param {() => Promise<any>} executor
 */
function withLatency(executor) {
  return new Promise((resolve, reject) => {
    const ms = randomLatencyMs();
    setTimeout(() => {
      if (SIMULATE_ERROR_RATE > 0 && Math.random() < SIMULATE_ERROR_RATE) {
        reject({
          success: false,
          status: 503,
          message: 'Servicio simulado no disponible (inténtalo de nuevo)',
        });
        return;
      }
      Promise.resolve()
        .then(() => executor())
        .then(resolve)
        .catch((e) =>
          reject(
            typeof e === 'object' && e !== null && 'success' in e
              ? e
              : { success: false, status: 500, message: e?.message || 'Error desconocido' },
          ),
        );
    }, ms);
  });
}

function ok(body, status = 200, message = 'Petición realizada correctamente') {
  return Promise.resolve({
    success: true,
    status,
    message,
    ...body,
  });
}

function bad(status, message) {
  return Promise.reject({
    success: false,
    status,
    message,
  });
}

// --- Seeds LocalStorage -----------------------------------------------

function seedUsuariasIfEmpty() {
  let lista = storage.get(KEY_USUARIAS, []);
  if (!Array.isArray(lista) || lista.length === 0) {
    lista = [...usuariosMockInicial];
    storage.save(KEY_USUARIAS, lista);
    return lista;
  }
  let changed = false;
  usuariosMockInicial.forEach((demo) => {
    if (!lista.some((u) => u.email?.toLowerCase() === demo.email.toLowerCase())) {
      lista.push(demo);
      changed = true;
    }
  });
  if (changed) storage.save(KEY_USUARIAS, lista);
  return lista;
}

function seedReportesIfEmpty() {
  let lista = storage.get(KEY_REPORTES, []);
  if (!Array.isArray(lista) || lista.length === 0) {
    lista = [...reportesMockInicial];
    storage.save(KEY_REPORTES, lista);
  }
  return lista;
}

function seedContactosIfEmpty() {
  let lista = storage.get(KEY_CONTACTOS, []);
  if (!Array.isArray(lista) || lista.length === 0) {
    lista = [...contactosMockInicial];
    storage.save(KEY_CONTACTOS, lista);
  }
  return lista;
}

function seedRecursosIfEmpty() {
  let lista = storage.get(KEY_RECURSOS, []);
  if (!Array.isArray(lista) || lista.length === 0) {
    lista = [...recursosMockInicial];
    storage.save(KEY_RECURSOS, lista);
  }
  return lista;
}

/**
 * GET simulado
 * FUTURA INTEGRACIÓN: fetch(BASE + endpoint, { method: 'GET', headers })
 * @param {string} endpoint
 */
export function getData(endpoint = '') {
  return withLatency(() => {
    const path = normalizePath(endpoint.split('?')[0]);
    const qs = endpoint.includes('?') ? endpoint.split('?')[1] || '' : '';
    const params = parseQuery(qs);

    switch (path) {
      case '/api/usuarios': {
        const lista = seedUsuariasIfEmpty();
        const filtrada =
          params.id_usuariaAV != null
            ? lista.filter((u) => String(u.id_usuariaAV) === String(params.id_usuariaAV))
            : lista;
        return ok({ data: filtrada });
      }

      case '/api/reportes': {
        const lista = seedReportesIfEmpty();
        let filtrada = lista;
        if (params.id_usuariaAV != null) {
          filtrada = filtrada.filter(
            (r) => String(r.id_usuariaAV) === String(params.id_usuariaAV),
          );
        }
        if (params.estado != null) {
          filtrada = filtrada.filter((r) => r.estado === params.estado);
        }
        return ok({ data: filtrada });
      }

      case '/api/profesionales': {
        return ok({ data: [...profesionalesMock] });
      }

      case '/api/zonas-seguras':
      case '/api/zonas_seguras': {
        return ok({ data: [...zonasSegurasMock] });
      }

      case '/api/contactos': {
        const lista = seedContactosIfEmpty();
        if (params.id_usuariaAV == null)
          return bad(400, 'Falta id_usuariaAV para filtrar contactos (demo).');
        const filtrados = lista.filter(
          (c) => String(c.id_usuariaAV) === String(params.id_usuariaAV),
        );
        return ok({ data: filtrados });
      }

      case '/api/recursos': {
        const lista = seedRecursosIfEmpty();
        return ok({ data: lista });
      }

      case '/api/solicitudes-profesionales': {
        const lista = Array.isArray(storage.get(KEY_SOLICITUDES_PROF, []))
          ? storage.get(KEY_SOLICITUDES_PROF, [])
          : [];
        const data = lista.filter((s) =>
          params.id_usuariaAV != null
            ? String(s.id_usuariaAV) === String(params.id_usuariaAV)
            : true,
        );
        return ok({ data });
      }

      /**
       * FUTURA INTEGRACIÓN:
       * Este endpoint será reemplazado por la verificación JWT en servidor.
       * GET /api/auth/me (solo referencia conceptual en este simulador)
       */
      case '/api/auth/session': {
        const session = storage.get(KEY_SESSION, null);
        if (!session?.token_simulado) return ok({ data: null, message: 'Sin sesión' });
        const { usuaria } = session;
        if (!usuaria) return ok({ data: null, message: 'Sesión inválida (mock)' });
        return ok({ data: session });
      }

      default:
        return bad(404, `GET no simulado: "${path}"`);
    }
  });
}

/**
 * POST simulado
 * @param {string} endpoint
 * @param {object} payload
 */
export function postData(endpoint = '', payload = {}) {
  return withLatency(() => {
    const path = normalizePath(endpoint.split('?')[0]);

    /** Simula POST /api/auth/login (no estaba listado inicialmente pero acerca el flujo a backend real). */
    if (path === '/api/auth/login') {
      const lista = seedUsuariasIfEmpty();
      const email = String(payload.email || '')
        .trim()
        .toLowerCase();
      const tipo = String(payload.tipoUsuario || 'USUARIA').toUpperCase();
      const encontrada = lista.find((u) => u.email.toLowerCase() === email);
      if (!encontrada) {
        return bad(
          401,
          'Email no encontrado en demo local. Prueba: maria@gmail.com o admin@alertavioleta.edu con Alerta123',
        );
      }
      if (encontrada.contraseña !== String(payload.contraseña || '')) {
        return bad(401, 'Contraseña incorrecta. En demo local la clave es: Alerta123');
      }
      if (encontrada.bloqueada) {
        return bad(403, 'Esta cuenta está bloqueada. Contacte a soporte.');
      }
      const rolUsuario = encontrada.rol || ROL_USUARIA;
      if (tipo === ROL_ADMIN && rolUsuario !== ROL_ADMIN) {
        return bad(401, 'Este email no es de administrador. Elige rol Usuaria o usa admin@alertavioleta.edu');
      }
      /** Token ficticio: en JWT real llegarían claims firmados por el servidor. */
      const token_simulado = `fake_jwt.${btoa(
        encodeURIComponent(encontrada.id_usuariaAV + ':' + new Date().toISOString()),
      )}.${Math.random().toString(36).slice(2)}`;
      const { contraseña, ...safeUsuario } = encontrada;
      const sessionObj = {
        token_simulado,
        usuaria: safeUsuario,
        permisos: safeUsuario.rol === ROL_ADMIN ? ['administrar'] : [],
      };
      storage.save(KEY_SESSION, sessionObj);
      return ok({
        message: 'Inicio de sesión correctamente simulado',
        data: sessionObj,
      });
    }

    /** Cierra sesión del lado cliente (JWT real usaría blacklist o tiempo de vida corto del token). */
    if (path === '/api/auth/logout') {
      storage.remove(KEY_SESSION);
      return ok({
        message: 'Sesión cerrada correctamente',
        data: {},
      });
    }

    /** Simula POST /api/auth/registro (respaldo cuando Spring Boot no está en :8080) */
    if (path === '/api/auth/registro') {
      const lista = seedUsuariasIfEmpty();
      const email = String(payload.email || '')
        .trim()
        .toLowerCase();
      const contraseña = String(payload.contraseña || payload.password || '');
      if (!payload.nombre?.trim?.()) return bad(400, 'El nombre es obligatorio');
      if (!isValidEmail(email)) return bad(400, 'email inválido');
      if (contraseña.length < 6) return bad(400, 'contraseña demasiado corta (demo: mínimo 6)');
      if (!payload.telefono?.trim?.()) return bad(400, 'El teléfono es obligatorio');
      const ciudad = String(payload.ciudad || payload.ubicacion || '').trim();
      if (!ciudad) return bad(400, 'Indica tu ciudad o región');
      const existe = lista.some((u) => u.email.toLowerCase() === email);
      if (existe) return bad(409, 'Ya existe una usuaria con ese email');
      const partesNombre = payload.nombre.trim().split(/\s+/);
      const nombre = partesNombre[0] || payload.nombre.trim();
      const apellido = partesNombre.slice(1).join(' ') || '';
      const nueva = {
        id_usuariaAV: generateLocalId('usu'),
        nombre,
        apellido,
        fecha_nacimiento: payload.fecha_nacimiento || payload.fechaNacimiento || '',
        email,
        contraseña,
        telefono: payload.telefono.trim(),
        ubicacion: ciudad,
        fecha_registro: new Date().toISOString(),
        rol: ROL_USUARIA,
        bloqueada: false,
      };
      lista.push(nueva);
      storage.save(KEY_USUARIAS, lista);
      const token_simulado = `fake_jwt.${btoa(
        encodeURIComponent(nueva.id_usuariaAV + ':' + new Date().toISOString()),
      )}.${Math.random().toString(36).slice(2)}`;
      const { contraseña: _c, ...safeUsuario } = nueva;
      const sessionObj = {
        token_simulado,
        usuaria: safeUsuario,
        permisos: [],
      };
      storage.save(KEY_SESSION, sessionObj);
      return ok({
        message: 'Registro exitoso (modo demo local). Para guardar en SQL Server, inicia el backend.',
        data: sessionObj,
      });
    }

    if (path === '/api/usuarios') {
      const lista = seedUsuariasIfEmpty();
      if (!payload.nombre?.trim?.() || !payload.apellido?.trim?.())
        return bad(400, 'nombre y apellido son obligatorios');
      if (!isValidEmail(payload.email)) return bad(400, 'email inválido');
      if ((payload.contraseña || '').length < 6)
        return bad(400, 'contraseña demasiado corta (demo: mínimo 6)');
      const existe = lista.some((u) => u.email.toLowerCase() === payload.email.trim().toLowerCase());
      if (existe) return bad(409, 'Ya existe una usuaria con ese email');
      const nueva = {
        id_usuariaAV: generateLocalId('usu'),
        nombre: payload.nombre.trim(),
        apellido: payload.apellido.trim(),
        fecha_nacimiento: payload.fecha_nacimiento || '',
        email: payload.email.trim().toLowerCase(),
        contraseña: String(payload.contraseña || ''),
        telefono: payload.telefono || '',
        ubicacion: payload.ubicacion || '',
        fecha_registro: payload.fecha_registro || new Date().toISOString(),
        rol: payload.rol || ROL_USUARIA,
        bloqueada: Boolean(payload.bloqueada ?? false),
      };
      lista.push(nueva);
      storage.save(KEY_USUARIAS, lista);
      const { contraseña, ...safe } = nueva;
      return ok({
        message: 'Usuaria creada correctamente',
        data: safe,
      });
    }

    if (path === '/api/reportes') {
      if (!payload.id_usuariaAV) return bad(401, 'Sesión incompleta (id_usuariaAV)');
      if (!payload.ubicacion?.trim?.()) return bad(400, 'Ubicación requerida');
      if (!payload.descripcion?.trim?.()) return bad(400, 'Descripción requerida');
      const lista = seedReportesIfEmpty();
      const nueva = {
        id_reporteemeAV: generateLocalId('rep'),
        id_usuariaAV: payload.id_usuariaAV,
        id_zonaseguraAV: payload.id_zonaseguraAV ?? null,
        fecha_hora: payload.fecha_hora || new Date().toISOString(),
        ubicacion: payload.ubicacion.trim(),
        descripcion: payload.descripcion.trim(),
        tipo_incidente: payload.tipo_incidente || 'sin_clasificar',
        estado: payload.estado || 'pendiente',
      };
      lista.push(nueva);
      storage.save(KEY_REPORTES, lista);
      return ok({ message: 'Reporte creado correctamente', data: nueva });
    }

    if (path === '/api/contactos') {
      if (!payload.id_usuariaAV) return bad(401, 'Sesión incompleta');
      if (!payload.nombre?.trim?.() || !payload.telefono?.trim?.())
        return bad(400, 'Nombre y teléfono obligatorios');
      const lista = seedContactosIfEmpty();
      const nueva = {
        id_contactoAV: generateLocalId('con'),
        id_usuariaAV: payload.id_usuariaAV,
        nombre: payload.nombre.trim(),
        telefono: payload.telefono.trim(),
        relacion: payload.relacion || '',
      };
      lista.push(nueva);
      storage.save(KEY_CONTACTOS, lista);
      return ok({ message: 'Contacto registrado correctamente', data: nueva });
    }

    /** Simula envío de alerta física cuando el usuario pulsa Emergencia */
    if (path === '/api/alertas-emergencia') {
      return ok({
        message:
          'Alerta ACK simulado. Producción enviaría la señal a servicios/coordinadores y guardaría trazabilidad.',
        data: {
          id_alerta_fake: generateLocalId('alg'),
          servidor_simulado_en_ms: randomLatencyMs(),
        },
      });
    }

    if (path === '/api/solicitudes-profesionales') {
      /** @type {any[]} */
      const lista = storage.get(KEY_SOLICITUDES_PROF, []);
      const nueva = {
        id_solicitudAV: generateLocalId('sol'),
        id_profesionalAV: payload.id_profesionalAV,
        id_usuariaAV: payload.id_usuariaAV,
        estado: payload.estado || 'pendiente',
        fecha_creacion: new Date().toISOString(),
        notas: payload.notas || '',
      };
      lista.push(nueva);
      storage.save(KEY_SOLICITUDES_PROF, lista);
      return ok({
        message: 'Solicitud registrada correctamente',
        data: nueva,
      });
    }

    if (path === '/api/recursos') {
      seedRecursosIfEmpty();
      if (!payload.titulo?.trim?.())
        return bad(400, 'Título obligatorio para un recurso de apoyo.');
      /** @type {any[]} */
      const lista = storage.get(KEY_RECURSOS, []);
      const nueva = {
        id_recursoAV: generateLocalId('rec'),
        titulo: payload.titulo.trim(),
        descripcion: payload.descripcion || '',
        link: payload.link || '#',
      };
      lista.push(nueva);
      storage.save(KEY_RECURSOS, lista);
      return ok({ message: 'Recurso creado', data: nueva });
    }

    return bad(404, `POST no simulado: "${path}"`);
  });
}

/**
 * PUT/PATCH simulado
 */
export function updateData(endpoint = '', id, payload = {}) {
  return withLatency(() => {
    const base = normalizePath(endpoint.split('?')[0]);

    if (base === '/api/usuarios') {
      const lista = seedUsuariasIfEmpty();
      const idx = lista.findIndex((u) => String(u.id_usuariaAV) === String(id));
      if (idx === -1) return bad(404, 'Usuaria no encontrada');
      const vieja = lista[idx];
      if (payload.email && !isValidEmail(payload.email))
        return bad(400, 'Email inválido al actualizar');
      const actualizada = {
        ...vieja,
        ...payload,
        id_usuariaAV: vieja.id_usuariaAV,
      };
      if (payload.email)
        actualizada.email = String(payload.email).trim().toLowerCase();
      lista[idx] = actualizada;
      storage.save(KEY_USUARIAS, lista);
      const { contraseña, ...safe } = actualizada;
      return ok({
        message: 'Usuaria actualizada correctamente',
        data: safe,
      });
    }

    if (base === '/api/reportes') {
      const lista = seedReportesIfEmpty();
      const idx = lista.findIndex((r) => String(r.id_reporteemeAV) === String(id));
      if (idx === -1) return bad(404, 'Reporte no encontrado');
      const actualizado = {
        ...lista[idx],
        ...payload,
        id_reporteemeAV: lista[idx].id_reporteemeAV,
        id_usuariaAV: lista[idx].id_usuariaAV,
      };
      lista[idx] = actualizado;
      storage.save(KEY_REPORTES, lista);
      return ok({
        message: 'Reporte actualizado',
        data: actualizado,
      });
    }

    if (base === '/api/contactos') {
      const lista = seedContactosIfEmpty();
      const idx = lista.findIndex((c) => String(c.id_contactoAV) === String(id));
      if (idx === -1) return bad(404, 'Contacto no encontrado');
      const nuevo = {
        ...lista[idx],
        ...payload,
        id_contactoAV: lista[idx].id_contactoAV,
      };
      lista[idx] = nuevo;
      storage.save(KEY_CONTACTOS, lista);
      return ok({
        message: 'Contacto actualizado correctamente',
        data: nuevo,
      });
    }

    if (base === '/api/recursos') {
      seedRecursosIfEmpty();
      /** @type {any[]} */
      const lista = storage.get(KEY_RECURSOS, []);
      const idx = lista.findIndex((r) => String(r.id_recursoAV) === String(id));
      if (idx === -1) return bad(404, 'Recurso no encontrado');
      lista[idx] = {
        ...lista[idx],
        ...payload,
        id_recursoAV: lista[idx].id_recursoAV,
      };
      storage.save(KEY_RECURSOS, lista);
      return ok({
        message: 'Recurso actualizado correctamente',
        data: lista[idx],
      });
    }

    if (base === '/api/solicitudes-profesionales') {
      /** @type {any[]} */
      const lista = storage.get(KEY_SOLICITUDES_PROF, []);
      const idx = lista.findIndex((s) => String(s.id_solicitudAV) === String(id));
      if (idx === -1) return bad(404, 'Solicitud no encontrada');
      lista[idx] = {
        ...lista[idx],
        ...payload,
        id_solicitudAV: lista[idx].id_solicitudAV,
      };
      storage.save(KEY_SOLICITUDES_PROF, lista);
      return ok({
        message: 'Solicitud actualizada correctamente',
        data: lista[idx],
      });
    }

    return bad(404, `PUT no simulado: "${base}"`);
  });
}

/** DELETE simulado */
export function deleteData(endpoint = '', id) {
  return withLatency(() => {
    const base = normalizePath(endpoint.split('?')[0]);

    if (base === '/api/usuarios') {
      const lista = seedUsuariasIfEmpty();
      const filtro = lista.filter((u) => String(u.id_usuariaAV) !== String(id));
      if (filtro.length === lista.length) return bad(404, 'Usuario no existe');
      storage.save(KEY_USUARIAS, filtro);
      let session = storage.get(KEY_SESSION, null);
      if (session?.usuaria && String(session.usuaria.id_usuariaAV) === String(id)) {
        storage.remove(KEY_SESSION);
      }
      return ok({
        message: 'Usuaria eliminada (simulación)',
        data: { id_usuariaAV: id },
      });
    }

    if (base === '/api/reportes') {
      const antes = seedReportesIfEmpty();
      const después = antes.filter((r) => String(r.id_reporteemeAV) !== String(id));
      if (después.length === antes.length) return bad(404, 'Reporte no encontrado');
      storage.save(KEY_REPORTES, después);
      return ok({
        message: 'Reporte eliminado correctamente',
        data: { id_reporteemeAV: id },
      });
    }

    if (base === '/api/contactos') {
      const antes = seedContactosIfEmpty();
      const después = antes.filter((c) => String(c.id_contactoAV) !== String(id));
      if (después.length === antes.length) return bad(404, 'Contacto no encontrado');
      storage.save(KEY_CONTACTOS, después);
      return ok({
        message: 'Contacto eliminado correctamente',
        data: { id_contactoAV: id },
      });
    }

    if (base === '/api/recursos') {
      seedRecursosIfEmpty();
      /** @type {any[]} */
      const lista = storage.get(KEY_RECURSOS, []);
      const después = lista.filter((r) => String(r.id_recursoAV) !== String(id));
      if (después.length === lista.length) return bad(404, 'No encontrado');
      storage.save(KEY_RECURSOS, después);
      return ok({
        message: 'Recurso eliminado correctamente',
        data: { id_recursoAV: id },
      });
    }

    return bad(404, `DELETE no simulado: "${base}"`);
  });
}

/** Normalización de rutas locales */
function normalizePath(p) {
  if (!p) return '/';
  const trimmed = String(p).trim();
  const withSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withSlash.replace(/\/+$/, '') || '/';
}

/** Parser query string muy sencillo (sin dependencias externas). */
function parseQuery(qs) {
  /** @type {Record<string,string>} */
  const params = {};
  String(qs)
    .split('&')
    .filter(Boolean)
    .forEach((pair) => {
      const [k, v = ''] = pair.split('=');
      if (k) params[decodeURIComponent(k)] = decodeURIComponent(v);
    });
  return params;
}
