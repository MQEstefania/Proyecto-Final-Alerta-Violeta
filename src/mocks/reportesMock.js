/**
 * reportesMock.js
 * Algunos reportes de ejemplo para que el mapa de riesgo no arranque vacío.
 * FUTURA INTEGRACIÓN: GET /api/reportes
 */

export const reportesMockInicial = [
  {
    id_reporteemeAV: 'seed_rep_1',
    id_usuariaAV: 'seed_usuaria_1',
    id_zonaseguraAV: null,
    fecha_hora: new Date(Date.now() - 86400000).toISOString(),
    ubicacion: 'Av. Reforma esquina Insurgentes (ejemplo)',
    descripcion:
      'Reporte de demostración: zona con varias alertas registradas por la comunidad (datos ficticios).',
    tipo_incidente: 'acoso_calles',
    estado: 'pendiente',
  },
  {
    id_reporteemeAV: 'seed_rep_2',
    id_usuariaAV: 'seed_usuaria_1',
    id_zonaseguraAV: null,
    fecha_hora: new Date(Date.now() - 172800000).toISOString(),
    ubicacion: 'Parque ejemplo norte',
    descripcion:
      'Reporte ficticio sobre falta de iluminación. Sirve para probar agrupación de riesgos.',
    tipo_incidente: 'infraestructura',
    estado: 'en_revision',
  },
];
