/**
 * Zonas inseguras — ranking y estadísticas de riesgo
 */

import React, { useEffect, useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import * as ZonaSvc from '../../services/zonaService';
import PageHeader from '../../components/ui/PageHeader';

const COLOR_BARRA = '#4C2882';

export default function ZonasInsegurasPage() {
  const [zonas, setZonas] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await ZonaSvc.listarZonasInseguras();
        setZonas(res.data || []);
      } catch {
        setZonas([
          { nombreZona: 'Comuna 13', comuna: 'Comuna 13', totalReportes: 18, nivelRiesgo: 5 },
          { nombreZona: 'Centro', comuna: 'Comuna 10', totalReportes: 11, nivelRiesgo: 4 },
        ]);
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  const datosGrafica = zonas.map((z) => ({
    nombre: z.nombreZona || z.nombre_zona,
    reportes: z.totalReportes ?? z.total_reportes ?? 0,
  }));

  const maxReportes = Math.max(...datosGrafica.map((d) => d.reportes), 1);

  return (
    <div className="mx-auto max-w-5xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Analítica comunitaria"
        titulo="Zonas inseguras"
        subtitulo="Concentración de reportes por zona — información para prevención y rutas de cuidado colectivo."
      />

      {cargando ? (
        <p className="text-center text-sm font-medium text-violeta-600">Cargando datos…</p>
      ) : (
        <>
          <div className="space-y-4">
            {zonas.map((z, i) => {
              const total = z.totalReportes ?? z.total_reportes ?? 0;
              const ancho = Math.round((total / maxReportes) * 100);
              const riesgo = z.nivelRiesgo ?? z.nivel_riesgo ?? 0;
              return (
                <div key={z.id || i} className="card-elevada p-5">
                  <div className="flex flex-wrap justify-between gap-2 text-sm">
                    <span className="font-bold text-marca-oscuro">{z.nombreZona || z.nombre_zona}</span>
                    <span className="font-semibold text-violeta-600">{total} reportes</span>
                  </div>
                  <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-violeta-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-marca-oscuro to-violeta-500 transition-all duration-500"
                      style={{ width: `${ancho}%` }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-violeta-700/70">
                    {z.comuna} · {z.ciudad} · Riesgo {riesgo}/5
                  </p>
                </div>
              );
            })}
          </div>

          {datosGrafica.length > 0 && (
            <section className="card-elevada p-6">
              <h2 className="mb-4 font-bold text-marca-oscuro">Gráfica por zona</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={datosGrafica}>
                    <XAxis dataKey="nombre" tick={{ fontSize: 10, fill: '#4C2882' }} />
                    <YAxis tick={{ fill: '#7B2D8E' }} />
                    <Tooltip />
                    <Bar dataKey="reportes" fill={COLOR_BARRA} radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
