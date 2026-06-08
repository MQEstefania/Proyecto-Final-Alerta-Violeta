/**
 * profesionalesMock.js
 * Listado tipo Profesional_ApoyoAV (solo lectura en la demo; las “solicitudes” van a LocalStorage).
 * FUTURA INTEGRACIÓN: GET /api/profesionales
 */

export const profesionalesMock = [
  {
    id_profesionalAV: 'prof_1',
    nombre: 'Dra. Carmen',
    apellido: 'Ríos',
    email: 'carmen.rios.demo@salud.mx',
    telefono: '+52 55 1111 1111',
    profesion: 'Psicología clínica',
  },
  {
    id_profesionalAV: 'prof_2',
    nombre: 'Laura',
    apellido: 'Morales',
    email: 'laura.morales.demo@soporte.mx',
    telefono: '+52 55 2222 2222',
    profesion: 'Trabajo social',
  },
  {
    id_profesionalAV: 'prof_3',
    nombre: 'Ana Paula',
    apellido: 'Vega',
    email: 'ana.vega.demo@legal.mx',
    telefono: '+52 55 3333 3333',
    profesion: 'Abogacía — orientación gratuita',
  },
];
