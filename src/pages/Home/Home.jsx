/**
 * Inicio — Hero moderno con identidad Alerta Violeta (logo + imágenes de referencia)
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SeccionExplorar from '../../components/home/SeccionExplorar';

const IMG_HERO = '/images/hero-manos.png';
const IMG_REDES = '/images/redes-solidaridad.png';

export default function HomePage() {
  const { estaAutenticada, sesion, usuario } = useAuth();
  const nombre = sesion?.nombre || usuario?.nombre;
  const primerNombre = nombre?.split(' ')[0];

  return (
    <div className="animate-fade-in">
      {/* ========== HERO ========== */}
      <section className="relative -mx-3 overflow-hidden rounded-[2rem] bg-mesh-hero shadow-card sm:-mx-0 md:rounded-[2.5rem]">
        <div className="absolute inset-0 bg-gradient-to-br from-marca-oscuro/95 via-violeta-900/90 to-violeta-700/85" />
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-violeta-500/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-marca-magenta/20 blur-3xl" />

        <div className="relative grid items-center gap-8 p-6 md:grid-cols-2 md:gap-10 md:p-10 lg:p-14">
          {/* Texto */}
          <div className="order-2 md:order-1">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-violeta-100 backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
              Redes de cuidado · VBG
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Transformamos la tecnología en{' '}
              <span className="bg-gradient-to-r from-violeta-200 to-white bg-clip-text text-transparent">
                redes de cuidado
              </span>
              .
            </h1>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/90 lg:text-lg">
              <p>
                <strong className="font-bold text-white">Alerta Violeta</strong> conecta mujeres,
                profesionales y comunidades para construir espacios más seguros, humanos y solidarios
                frente a las violencias basadas en género.
              </p>
              <p className="text-white/85">
                Este es un entorno donde la tecnología se convierte en apoyo, escucha y
                acompañamiento. Aquí podrás acceder a orientación profesional, reportar situaciones de
                riesgo y encontrar recursos pensados desde la protección y el bienestar colectivo.
              </p>
            </div>

            <blockquote className="mt-6 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-sm">
              <p className="text-sm font-medium italic text-violeta-100 md:text-base">
                “Porque ninguna mujer debería sentirse sola frente a la violencia.”
              </p>
            </blockquote>

            {/* Botones — misma funcionalidad, nuevo estilo */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {estaAutenticada ? (
                <>
                  <Link to="/dashboard" className="btn-primario">
                    Hola, {primerNombre} — Ir al panel
                  </Link>
                  <Link to="/emergencia" className="btn-emergencia">
                    🚨 Emergencia
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/registro" className="btn-primario">
                    Crear cuenta gratuita
                  </Link>
                  <Link to="/login" className="btn-secundario !border-white/50 !text-white hover:!bg-white/20 hover:!text-white">
                    Ya tengo cuenta
                  </Link>
                </>
              )}
              <a href="#explorar" className="btn-ghost-hero text-center sm:text-left">
                Explorar la plataforma
                <span className="inline-block transition group-hover:translate-y-0.5">↓</span>
              </a>
            </div>
          </div>

          {/* Imágenes */}
          <div className="order-1 md:order-2">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-violeta-400/40 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] shadow-cardHover ring-4 ring-white/20">
                <img
                  src={IMG_HERO}
                  alt="Manos unidas con lazo violeta — símbolo de apoyo y solidaridad"
                  className="h-56 w-full object-cover sm:h-64 md:h-full md:min-h-[380px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-marca-oscuro/50 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-4 -left-4 hidden overflow-hidden rounded-2xl shadow-card ring-2 ring-white/40 sm:block md:-left-8">
                <img
                  src={IMG_REDES}
                  alt="Red de mujeres unidas — solidaridad feminista"
                  className="h-28 w-40 object-cover transition duration-500 hover:scale-105"
                />
              </div>

              <div className="absolute -right-2 top-4 animate-float rounded-2xl border border-white/30 bg-white/95 px-4 py-3 shadow-card backdrop-blur-md md:-right-6">
                <p className="text-xs font-bold uppercase tracking-wide text-marca-oscuro">Línea nacional</p>
                <p className="text-2xl font-black text-violeta-700">123</p>
                <p className="text-[10px] text-violeta-600">Mujer · 24/7</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== QUÉ PUEDES HACER ========== */}
      <section className="mt-16 lg:mt-20" aria-labelledby="titulo-que-hacer">
        <div className="mb-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-violeta-600">Tu camino</span>
          <h2 id="titulo-que-hacer" className="mt-2 text-2xl font-bold text-marca-oscuro md:text-3xl">
            ¿Qué puedes hacer en <span className="texto-gradiente">Alerta Violeta</span>?
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icono: '🛡️',
              titulo: 'Protegerte y reportar',
              texto: 'Registra situaciones de riesgo y activa el botón de emergencia con un solo clic.',
              color: 'from-violeta-600 to-violeta-400',
            },
            {
              icono: '🩺',
              titulo: 'Recibir acompañamiento',
              texto: 'Agenda citas con profesionales de apoyo psicológico, social y legal.',
              color: 'from-marca-oscuro to-violeta-700',
            },
            {
              icono: '📊',
              titulo: 'Conocer y prevenir',
              texto: 'Explora zonas seguras, recursos educativos y datos para la prevención comunitaria.',
              color: 'from-violeta-500 to-marca-magenta',
            },
          ].map((card) => (
            <article
              key={card.titulo}
              className="group card-elevada relative overflow-hidden"
            >
              <div
                className={`absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r ${card.color} opacity-80 transition group-hover:opacity-100`}
              />
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violeta-100 text-3xl transition duration-300 group-hover:scale-110 group-hover:bg-violeta-200">
                {card.icono}
              </div>
              <h3 className="text-xl font-bold text-marca-oscuro">{card.titulo}</h3>
              <p className="mt-3 text-sm leading-relaxed text-violeta-800/75">{card.texto}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ========== EXPLORAR ========== */}
      <div className="mt-20 rounded-[2rem] border border-violeta-100 bg-gradient-to-b from-white to-violeta-50/80 p-6 shadow-suave md:p-10">
        <SeccionExplorar />
      </div>

      {/* ========== CTA FINAL ========== */}
      <section className="relative mt-16 overflow-hidden rounded-[2rem] bg-gradient-marca p-8 text-center shadow-card md:p-14">
        <div className="absolute inset-0 bg-[url('/images/hero-manos.png')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="relative">
          <h2 className="text-2xl font-bold text-white md:text-3xl">¿Lista para comenzar?</h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-white/90">
            Únete a Alerta Violeta y forma parte de una red que cuida, escucha y acompaña.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/explorar" className="btn-primario !from-white !to-violeta-100 !text-marca-oscuro hover:!shadow-xl">
              Explorar todos los módulos
            </Link>
            {!estaAutenticada && (
              <Link to="/registro" className="btn-secundario">
                Registrarme ahora
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
