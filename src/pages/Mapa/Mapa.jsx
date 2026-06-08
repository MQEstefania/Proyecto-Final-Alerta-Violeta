/**
 * Mapa de zonas — vista combinada seguras + riesgo (preview sin GIS)
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import * as ReportSvc from '../../services/reportService';
import * as ZonaSvc from '../../services/zonaService';
import PageHeader from '../../components/ui/PageHeader';
import MensajeBanner from '../../components/ui/MensajeBanner';
import { USAR_API_REAL } from '../../utils/constants';

function hashPos(id, max = 85) {
  const s = String(id || Math.random());
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h + s.charCodeAt(i) * (i + 1)) % 100;
  return 8 + (h % max);
}

function badgeRiesgo(nivel) {
  const mapa = {
    alto: 'bg-red-100 text-red-800 border-red-200',
    medio: 'bg-amber-100 text-amber-800 border-amber-200',
    bajo: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    moderado_visible: 'bg-orange-100 text-orange-800 border-orange-200',
  };
  return mapa[nivel] || 'bg-violeta-100 text-marca-oscuro border-violeta-200';
}

export default function MapaPage() {
  const [zonasSeguras, setZonasSeguras] = useState([]);
  const [reportes, setReportes] = useState([]);
  const [zonasApiInseguras, setZonasApiInseguras] = useState([]);
  const [mensaje, setMensaje] = useState('');
  const [carga, setCarga] = useState(true);

  useEffect(() => {
    (async () => {
      setCarga(true);
      setMensaje('');
      try {
        const [z, r, zi] = await Promise.all([
          ZonaSvc.listarZonasSeguras(),
          ReportSvc.listarReportes(),
          ZonaSvc.listarZonasInseguras(),
        ]);
        if (!z.success) throw new Error(z.message);
        setZonasSeguras(z.data || []);
        setReportes(r.success ? r.data || [] : []);
        setZonasApiInseguras(zi.success ? zi.data || [] : []);
      } catch (e) {
        setMensaje(e.message || 'Error al cargar el mapa');
      } finally {
        setCarga(false);
      }
    })();
  }, []);

  const zonasRiesgoDerivadas = useMemo(
    () => ZonaSvc.construirZonasDeRiesgoDesdeReportes(reportes),
    [reportes],
  );

  const totalRiesgo = zonasRiesgoDerivadas.length + zonasApiInseguras.length;

  return (
    <div className="mx-auto max-w-6xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Georreferencia (preview)"
        titulo="Mapa de zonas"
        subtitulo="Combina lugares seguros de apoyo con concentración de reportes por zona. En producción se integrará OpenStreetMap con coordenadas reales."
      >
        <div className="flex flex-wrap gap-2">
          <Link to="/zonas-seguras" className="btn-secundario text-sm">
            Zonas seguras
          </Link>
          <Link to="/zonas-inseguras" className="btn-secundario text-sm">
            Zonas inseguras
          </Link>
        </div>
      </PageHeader>

      <MensajeBanner mensaje={mensaje} tipo="error" onCerrar={() => setMensaje('')} />

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Mapa visual */}
        <div className="relative overflow-hidden rounded-[2rem] border border-violeta-200 bg-gradient-to-br from-violeta-100 via-white to-violeta-50 shadow-card lg:col-span-2">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(rgba(76,40,130,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(76,40,130,0.08) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div className="relative aspect-video min-h-[280px] w-full p-6 md:min-h-[360px]">
            {carga ? (
              <div className="flex h-full items-center justify-center">
                <p className="animate-pulse font-semibold text-violeta-600">Cargando capas…</p>
              </div>
            ) : (
              <>
                {zonasSeguras.map((z, i) => (
                  <div
                    key={z.id || z.id_zonaSeguraAVF || z.id_zonaseguraAV || i}
                    className="absolute flex flex-col items-center"
                    style={{ left: `${hashPos(z.id || i, 70)}%`, top: `${hashPos(z.nombre, 55)}%` }}
                    title={ZonaSvc.etiquetaZonaSegura(z)}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-lg text-white shadow-lg ring-4 ring-emerald-200/60 transition hover:scale-110">
                      🛡️
                    </span>
                    <span className="mt-1 max-w-[90px] truncate rounded-lg bg-white/90 px-2 py-0.5 text-[10px] font-bold text-emerald-800 shadow-sm">
                      {ZonaSvc.etiquetaZonaSegura(z)}
                    </span>
                  </div>
                ))}
                {zonasRiesgoDerivadas.map((z, i) => (
                  <div
                    key={z.ubicacion_etiqueta}
                    className="absolute flex flex-col items-center"
                    style={{
                      left: `${hashPos(z.ubicacion_etiqueta, 75)}%`,
                      top: `${hashPos(z.conteo_incidentes + i, 60)}%`,
                    }}
                    title={z.ubicacion_etiqueta}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full text-sm text-white shadow-lg ring-4 ${
                        z.nivel_riesgo === 'alto'
                          ? 'bg-red-600 ring-red-200/60'
                          : 'bg-amber-500 ring-amber-200/60'
                      }`}
                    >
                      ⚠
                    </span>
                  </div>
                ))}
                <p className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/85 px-4 py-2 text-center text-xs text-violeta-800/80 backdrop-blur-sm">
                  Vista ilustrativa · Los puntos representan zonas registradas (no coordenadas GPS reales).
                  {USAR_API_REAL ? ' Conectado a API.' : ' Modo datos locales.'}
                </p>
              </>
            )}
          </div>
        </div>

        {/* Leyenda */}
        <aside className="card-elevada flex flex-col gap-4 p-6">
          <h2 className="font-bold text-marca-oscuro">Leyenda</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white">
                🛡️
              </span>
              <span className="text-violeta-800/80">
                <strong className="text-marca-oscuro">Zona segura</strong> — lugares de apoyo
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white text-xs font-bold">
                ⚠
              </span>
              <span className="text-violeta-800/80">
                <strong className="text-marca-oscuro">Hotspot</strong> — reportes repetidos en la misma zona
              </span>
            </li>
          </ul>
          <div className="mt-auto grid grid-cols-2 gap-3 border-t border-violeta-100 pt-4">
            <div className="text-center">
              <p className="text-2xl font-extrabold text-emerald-700">{zonasSeguras.length}</p>
              <p className="text-xs text-violeta-600">Seguras</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-extrabold text-red-700">{totalRiesgo}</p>
              <p className="text-xs text-violeta-600">Riesgo</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Zonas seguras lista */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-marca-oscuro">Zonas seguras</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {zonasSeguras.map((z) => (
            <article key={z.id || z.id_zonaSeguraAVF || z.id_zonaseguraAV} className="card-elevada p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-lg">
                  🛡️
                </span>
                <div>
                  <h3 className="font-bold text-marca-oscuro">{ZonaSvc.etiquetaZonaSegura(z)}</h3>
                  <p className="mt-1 text-sm text-violeta-700/75">{ZonaSvc.direccionZonaSegura(z)}</p>
                  {z.telefono && (
                    <a href={`tel:${z.telefono}`} className="mt-2 inline-block text-sm font-semibold text-violeta-600">
                      ☎ {z.telefono}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Zonas de riesgo */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-marca-oscuro">Zonas de riesgo (derivadas de reportes)</h2>
        {zonasRiesgoDerivadas.length === 0 && zonasApiInseguras.length === 0 ? (
          <div className="card-elevada py-10 text-center text-sm text-violeta-700/70">
            Sin hotspots detectados. Los reportes con ubicaciones repetidas aparecerán aquí.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {zonasRiesgoDerivadas.map((z) => (
              <article
                key={z.ubicacion_etiqueta}
                className="card-elevada border-l-4 border-l-red-400 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-marca-oscuro">{z.ubicacion_etiqueta}</h3>
                  <span className={`badge-estado border ${badgeRiesgo(z.nivel_riesgo)}`}>
                    {z.nivel_riesgo}
                  </span>
                </div>
                <p className="mt-2 text-sm text-violeta-700/75">
                  <strong>{z.conteo_incidentes}</strong> incidente(s) registrados
                </p>
                {z.tipos_detectados?.length > 0 && (
                  <p className="mt-1 text-xs text-violeta-600">
                    Tipos: {z.tipos_detectados.join(', ')}
                  </p>
                )}
              </article>
            ))}
            {zonasApiInseguras.map((z, i) => (
              <article
                key={z.id || z.nombreZona || i}
                className="card-elevada border-l-4 border-l-amber-400 p-5"
              >
                <h3 className="font-bold text-marca-oscuro">{z.nombreZona || z.nombre_zona}</h3>
                <p className="mt-1 text-sm text-violeta-700/75">
                  {z.totalReportes ?? z.total_reportes ?? 0} reportes · Riesgo{' '}
                  {z.nivelRiesgo ?? z.nivel_riesgo}/5
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
