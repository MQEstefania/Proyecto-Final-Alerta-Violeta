/**
 * Módulo Nosotras — misión y enfoque feminista
 */

import React from 'react';
import BotonVolverInicio from '../../components/ui/BotonVolverInicio';
import PageHeader from '../../components/ui/PageHeader';

export default function NosotrasPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 animate-fade-in">
      <BotonVolverInicio />

      <PageHeader
        badge="Quiénes somos"
        titulo="Nosotras"
        subtitulo="Alerta Violeta es una plataforma académica con enfoque feminista, social y preventivo. Acompaña a mujeres en situación de violencia basada en género (VBG), facilitando rutas de apoyo, reporte seguro y conexión con profesionales."
      />

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            icono: '💜',
            titulo: 'Misión',
            texto: 'Prevenir, informar y conectar a mujeres con redes de apoyo psicológico, social y legal.',
          },
          {
            icono: '🌱',
            titulo: 'Visión',
            texto: 'Comunidades más seguras donde las mujeres accedan a herramientas digitales de cuidado.',
          },
          {
            icono: '🤝',
            titulo: 'Valores',
            texto: 'Empatía, confidencialidad, interseccionalidad y acción comunitaria.',
          },
        ].map((card) => (
          <article key={card.titulo} className="card-elevada p-6 text-center md:text-left">
            <span className="text-3xl">{card.icono}</span>
            <h2 className="mt-3 text-lg font-bold text-marca-oscuro">{card.titulo}</h2>
            <p className="mt-2 text-sm leading-relaxed text-violeta-800/75">{card.texto}</p>
          </article>
        ))}
      </section>

      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-marca-oscuro/5 via-violeta-50 to-white p-8 shadow-card">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-marca-magenta/10 blur-2xl" />
        <h2 className="relative text-xl font-bold text-marca-oscuro">Enfoque de género</h2>
        <p className="relative mt-3 text-sm leading-relaxed text-violeta-800/80">
          Reconocemos que la VBG es una expresión de desigualdad estructural. Por eso el diseño de la
          plataforma prioriza lenguaje inclusivo, rutas claras de emergencia y datos para la toma de
          decisiones institucionales — siempre desde la perspectiva de las sobrevivientes.
        </p>
        <p className="relative mt-4 text-xs font-semibold uppercase tracking-wider text-violeta-600">
          CESDE Medellín · Desarrollo de Software
        </p>
      </section>
    </div>
  );
}
