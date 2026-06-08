/**
 * zonasMock.js
 * Zonas seguras ficticias (datos para cards y futuro mapa).
 *
 * IMPORTANTE DEL PROYECTO:
 * - Las zonas de RIESGO no tienen tabla propia en esta fase.
 * - Se construyen dinámicamente a partir de los reportes agrupados por ubicación.
 *
 * Aquí posteriormente se conectará OpenStreetMap para ubicar estos puntos en un mapa interactivo.
 */

export const zonasSegurasMock = [
  {
    id_zonaseguraAV: 'zs_1',
    nombre: 'Refugio comunitario “Violeta”',
    direccion_aproximada: 'Zona centro (dato ficticio)',
    horario_atencion: '24/7 línea telefónica',
    telefono: '+52 55 9000 0000',
  },
  {
    id_zonaseguraAV: 'zs_2',
    nombre: 'Punto seguro Biblioteca Esperanza',
    direccion_aproximada: 'Col. Ejemplo Norte',
    horario_atencion: 'Lunes a viernes 9:00–18:00',
    telefono: '+52 55 9000 0001',
  },
];
