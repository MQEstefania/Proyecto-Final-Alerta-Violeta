/**
 * Formulario de reporte de violencia — identidad Alerta Violeta
 */

import React, { useState } from 'react';
import { TIPOS_VIOLENCIA, NIVELES_URGENCIA } from '../../utils/constants';
import { validarFormularioReporte } from '../../utils/validators';
import { ButtonLoader } from '../ui/Loader';

const ESTADO_INICIAL = {
  tipo_violencia: 'Psicologica',
  otra_violencia: '',
  descripcion: '',
  ubicacion: '',
  ciudad: '',
  fecha_incidente: new Date().toISOString().slice(0, 10),
  nivel_urgencia: 'Media',
};

function Campo({ id, label, error, children, requerido }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="label-campo">
        {label}
        {requerido && <span className="text-red-500"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function claseInput(error) {
  return `input-campo ${error ? 'input-campo-error' : ''}`;
}

export default function FormularioReporte({ onExito, ciudadDefault = '' }) {
  const [form, setForm] = useState({ ...ESTADO_INICIAL, ciudad: ciudadDefault });
  const [errores, setErrores] = useState({});
  const [enviando, setEnviando] = useState(false);

  const actualizar = (campo, valor) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErrores((prev) => ({ ...prev, [campo]: '' }));
  };

  const enviar = async (e) => {
    e.preventDefault();
    const { valido, errores: err } = validarFormularioReporte(form);
    setErrores(err);
    if (!valido) return;

    setEnviando(true);
    try {
      await onExito(form);
      setForm({ ...ESTADO_INICIAL, ciudad: ciudadDefault || form.ciudad });
      setErrores({});
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={enviar} noValidate aria-labelledby="titulo-form-reporte">
      <div className="border-b border-violeta-100 pb-4">
        <h2 id="titulo-form-reporte" className="text-xl font-bold text-marca-oscuro">
          Nuevo reporte
        </h2>
        <p className="mt-1 text-sm text-violeta-800/75">
          Tu información es confidencial. Completa todos los campos marcados con asterisco (*).
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Campo id="tipo_violencia" label="Tipo de violencia" error={errores.tipo_violencia} requerido>
          <select
            id="tipo_violencia"
            className={claseInput(errores.tipo_violencia)}
            value={form.tipo_violencia}
            onChange={(e) => actualizar('tipo_violencia', e.target.value)}
          >
            {TIPOS_VIOLENCIA.map((t) => (
              <option key={t} value={t}>
                {t === 'Fisica'
                  ? 'Física'
                  : t === 'Psicologica'
                    ? 'Psicológica'
                    : t === 'Economica'
                      ? 'Económica'
                      : t}
              </option>
            ))}
          </select>
        </Campo>

        <Campo id="nivel_urgencia" label="Nivel de urgencia" error={errores.nivel_urgencia} requerido>
          <select
            id="nivel_urgencia"
            className={claseInput(errores.nivel_urgencia)}
            value={form.nivel_urgencia}
            onChange={(e) => actualizar('nivel_urgencia', e.target.value)}
          >
            {NIVELES_URGENCIA.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </Campo>
      </div>

      {form.tipo_violencia === 'Otra' && (
        <Campo id="otra_violencia" label="Especifica el tipo" error={errores.otra_violencia} requerido>
          <input
            id="otra_violencia"
            type="text"
            className={claseInput(errores.otra_violencia)}
            placeholder="Describe el tipo de violencia"
            value={form.otra_violencia}
            onChange={(e) => actualizar('otra_violencia', e.target.value)}
          />
        </Campo>
      )}

      <Campo id="descripcion" label="Descripción del incidente" error={errores.descripcion} requerido>
        <textarea
          id="descripcion"
          rows={4}
          className={claseInput(errores.descripcion)}
          placeholder="Relata lo ocurrido con el detalle que te sientas cómoda compartiendo…"
          value={form.descripcion}
          onChange={(e) => actualizar('descripcion', e.target.value)}
        />
        <p className="text-xs text-violeta-600">{form.descripcion.length} caracteres (mínimo 15)</p>
      </Campo>

      <div className="grid gap-5 md:grid-cols-2">
        <Campo id="ubicacion" label="Ubicación del incidente" error={errores.ubicacion} requerido>
          <input
            id="ubicacion"
            type="text"
            className={claseInput(errores.ubicacion)}
            placeholder="Barrio, dirección o referencia"
            value={form.ubicacion}
            onChange={(e) => actualizar('ubicacion', e.target.value)}
          />
        </Campo>

        <Campo id="ciudad" label="Ciudad" error={errores.ciudad} requerido>
          <input
            id="ciudad"
            type="text"
            className={claseInput(errores.ciudad)}
            placeholder="Ej. Medellín"
            value={form.ciudad}
            onChange={(e) => actualizar('ciudad', e.target.value)}
          />
        </Campo>
      </div>

      <Campo id="fecha_incidente" label="Fecha del incidente" error={errores.fecha_incidente} requerido>
        <input
          id="fecha_incidente"
          type="date"
          className={`${claseInput(errores.fecha_incidente)} max-w-xs`}
          value={form.fecha_incidente}
          max={new Date().toISOString().slice(0, 10)}
          onChange={(e) => actualizar('fecha_incidente', e.target.value)}
        />
      </Campo>

      <div className="flex flex-col gap-3 rounded-2xl border border-violeta-100 bg-violeta-50/50 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-violeta-800/75">
          Al enviar, tu reporte quedará en estado <strong className="text-marca-oscuro">Pendiente</strong>{' '}
          para revisión del equipo de apoyo.
        </p>
        <button type="submit" className="btn-primario shrink-0" disabled={enviando}>
          {enviando ? <ButtonLoader texto="Enviando reporte…" /> : 'Enviar reporte'}
        </button>
      </div>
    </form>
  );
}
