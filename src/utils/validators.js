/**
 * Validaciones de formularios — mensajes en español
 */

const ETIQUETAS_TIPO = {
  Fisica: 'Física',
  Psicologica: 'Psicológica',
  Sexual: 'Sexual',
  Economica: 'Económica',
  Acoso: 'Acoso',
  Otra: 'Otra',
};

export function etiquetaTipoViolencia(valor) {
  return ETIQUETAS_TIPO[valor] || valor;
}

/**
 * Valida el formulario de reporte de violencia.
 * @returns {{ valido: boolean, errores: Record<string, string> }}
 */
export function validarFormularioReporte(datos) {
  const errores = {};

  if (!datos.tipo_violencia?.trim()) {
    errores.tipo_violencia = 'Selecciona el tipo de violencia.';
  }

  if (datos.tipo_violencia === 'Otra' && !datos.otra_violencia?.trim()) {
    errores.otra_violencia = 'Describe el tipo de violencia cuando seleccionas "Otra".';
  }

  if (!datos.descripcion?.trim()) {
    errores.descripcion = 'La descripción es obligatoria.';
  } else if (datos.descripcion.trim().length < 15) {
    errores.descripcion = 'Describe con al menos 15 caracteres para dar contexto.';
  }

  if (!datos.ubicacion?.trim()) {
    errores.ubicacion = 'Indica la ubicación del incidente.';
  }

  if (!datos.ciudad?.trim()) {
    errores.ciudad = 'Indica la ciudad.';
  }

  if (!datos.fecha_incidente) {
    errores.fecha_incidente = 'Indica la fecha del incidente.';
  } else {
    const hoy = new Date();
    hoy.setHours(23, 59, 59, 999);
    const fecha = new Date(datos.fecha_incidente);
    if (fecha > hoy) {
      errores.fecha_incidente = 'La fecha no puede ser futura.';
    }
  }

  if (!datos.nivel_urgencia?.trim()) {
    errores.nivel_urgencia = 'Selecciona el nivel de urgencia.';
  }

  return {
    valido: Object.keys(errores).length === 0,
    errores,
  };
}
