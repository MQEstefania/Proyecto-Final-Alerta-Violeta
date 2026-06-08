/**
 * Módulo Contacto institucional
 */

import React, { useState } from 'react';
import BotonVolverInicio from '../../components/ui/BotonVolverInicio';
import PageHeader from '../../components/ui/PageHeader';

export default function ContactoPage() {
  const [enviado, setEnviado] = useState(false);
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' });

  const enviar = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div className="mx-auto max-w-2xl space-y-8 animate-fade-in">
      <BotonVolverInicio />

      <PageHeader
        badge="Escríbenos"
        titulo="Contacto"
        subtitulo="CESDE Medellín · Proyecto académico Alerta Violeta. Tu mensaje nos ayuda a mejorar la plataforma."
      />

      {enviado ? (
        <div className="card-elevada py-12 text-center">
          <span className="text-5xl">💜</span>
          <p className="mt-4 text-lg font-bold text-marca-oscuro">¡Gracias por escribirnos!</p>
          <p className="mt-2 text-sm text-violeta-700/70">
            Tu mensaje fue registrado de forma simulada para la demo académica.
          </p>
        </div>
      ) : (
        <form className="card-elevada space-y-5 p-6 md:p-8" onSubmit={enviar}>
          <div>
            <label className="label-campo" htmlFor="contacto-nombre">
              Nombre
            </label>
            <input
              id="contacto-nombre"
              className="input-campo"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label-campo" htmlFor="contacto-email">
              Email
            </label>
            <input
              id="contacto-email"
              type="email"
              className="input-campo"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label-campo" htmlFor="contacto-mensaje">
              Mensaje
            </label>
            <textarea
              id="contacto-mensaje"
              rows={4}
              className="input-campo"
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn-primario w-full">
            Enviar mensaje
          </button>
        </form>
      )}

      <div className="rounded-2xl border border-violeta-100 bg-violeta-50/50 p-5 text-center text-sm text-violeta-800/75">
        <p>
          <strong className="text-marca-oscuro">Línea 123 Mujer:</strong>{' '}
          <a href="tel:123" className="font-bold text-violeta-700 underline">
            123
          </a>{' '}
          (24/7) — para emergencias reales.
        </p>
      </div>
    </div>
  );
}
