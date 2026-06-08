/**
 * Usuarios de demostración — alineados con database/INSTALAR_BASE_DATOS.sql
 */

import { ROL_ADMIN, ROL_USUARIA } from '../utils/constants';

export const usuariosMockInicial = [
  {
    id_usuariaAV: 'seed_admin_1',
    nombre: 'Administradora',
    apellido: 'Principal',
    fecha_nacimiento: '1990-01-15',
    email: 'admin@alertavioleta.edu',
    contraseña: 'Alerta123',
    telefono: '3000000001',
    ubicacion: 'Medellín',
    fecha_registro: new Date().toISOString(),
    rol: ROL_ADMIN,
    bloqueada: false,
  },
  {
    id_usuariaAV: 'seed_maria_1',
    nombre: 'María',
    apellido: 'López',
    fecha_nacimiento: '1998-03-15',
    email: 'maria@gmail.com',
    contraseña: 'Alerta123',
    telefono: '3001112233',
    ubicacion: 'Medellín',
    fecha_registro: new Date().toISOString(),
    rol: ROL_USUARIA,
    bloqueada: false,
  },
];
