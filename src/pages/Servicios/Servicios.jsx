/**
 * Módulo Servicios — tarjetas hacia tipos de atención
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { TIPOS_RECURSO } from '../../utils/constants';
import BotonVolverInicio from '../../components/ui/BotonVolverInicio';
import PageHeader from '../../components/ui/PageHeader';

export default function ServiciosPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 animate-fade-in">
      <BotonVolverInicio />

      <PageHeader
        badge="Rutas de apoyo"
        titulo="Servicios de apoyo"
        subtitulo="Encuentra atención psicológica, social, legal y material educativo. También puedes agendar citas con profesionales desde el módulo de citas."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TIPOS_RECURSO.map((tipo) => (
          <Link
            key={tipo.clave}
            to={`/recursos?tipo=${tipo.clave}`}
            className="card-elevada group flex flex-col p-5 transition duration-300 hover:border-violeta-300"
          >
            <span className="text-3xl transition group-hover:scale-110">{tipo.icono}</span>
            <h2 className="mt-3 font-bold text-marca-oscuro group-hover:text-violeta-700">
              {tipo.titulo}
            </h2>
            <p className="mt-2 flex-1 text-sm text-violeta-700/70">Ver recursos y enlaces →</p>
          </Link>
        ))}
      </div>

      <section className="flex flex-wrap gap-3 rounded-[2rem] border border-violeta-100 bg-gradient-to-r from-violeta-50 to-white p-6 shadow-suave">
        <Link to="/profesionales" className="btn-primario">
          Ver profesionales
        </Link>
        <Link to="/citas" className="btn-secundario">
          Agendar cita
        </Link>
        <Link to="/zonas-seguras" className="btn-secundario">
          Zonas seguras
        </Link>
        <Link to="/emergencia" className="btn-emergencia">
          🚨 Emergencia
        </Link>
      </section>
    </div>
  );
}
