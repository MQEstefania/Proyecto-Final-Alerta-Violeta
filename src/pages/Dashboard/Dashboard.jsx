/**
 * Dashboard — panel principal con identidad Alerta Violeta
 */

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import * as ReportSvc from '../../services/reportService';
import GraficasDashboard from '../../components/charts/GraficasDashboard';
import { SkeletonCard } from '../../components/ui/Loader';

const ACCESOS_RAPIDOS = [
  { to: '/emergencia', icono: '🚨', titulo: 'Emergencia', color: 'from-red-600 to-rose-800' },
  { to: '/reportes', icono: '📋', titulo: 'Reportes', color: 'from-marca-oscuro to-violeta-700' },
  { to: '/citas', icono: '📅', titulo: 'Citas', color: 'from-violeta-700 to-violeta-500' },
  { to: '/zonas-seguras', icono: '🛡️', titulo: 'Zonas seguras', color: 'from-violeta-600 to-violeta-400' },
  { to: '/profesionales', icono: '🩺', titulo: 'Profesionales', color: 'from-marca-oscuro to-violeta-600' },
  { to: '/explorar', icono: '✦', titulo: 'Explorar más', color: 'from-violeta-800 to-marca-magenta' },
];

export default function DashboardPage() {
  const { usuario, sesion } = useAuth();
  const idUsuaria = usuario?.id_usuariaAV || sesion?.id;
  const nombre = sesion?.nombre || usuario?.nombre || 'Usuaria';

  const [reportes, setReportes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [errorLista, setErrorLista] = useState('');

  useEffect(() => {
    async function cargar() {
      setCargando(true);
      setErrorLista('');
      try {
        const res = await ReportSvc.listarReportes({ id_usuariaAV: idUsuaria });
        if (!res.success) throw new Error(res.message);
        setReportes(res.data || []);
      } catch (e) {
        setErrorLista(e.message || 'No se pudieron cargar los reportes');
      } finally {
        setCargando(false);
      }
    }
    if (idUsuaria) cargar();
  }, [idUsuaria]);

  const kpis = useMemo(() => {
    return reportes.reduce(
      (acc, r) => {
        acc.total++;
        if (r.estado === 'Pendiente' || r.estado === 'pendiente') acc.pendientes++;
        if (r.estado === 'Atendida') acc.atendidos++;
        if (r.es_emergencia || r.esEmergencia) acc.emergencias++;
        return acc;
      },
      { total: 0, pendientes: 0, atendidos: 0, emergencias: 0 },
    );
  }, [reportes]);

  return (
    <div className="mx-auto max-w-6xl space-y-8 animate-fade-in">
      {/* Bienvenida */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-marca-oscuro via-violeta-800 to-violeta-600 p-6 text-white shadow-card md:p-8">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-marca-magenta/25 blur-2xl" />
        <div className="absolute -bottom-8 left-1/4 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-violeta-100">
              Tu espacio seguro
            </span>
            <h1 className="mt-3 text-2xl font-extrabold md:text-3xl">
              Hola, {nombre.split(' ')[0]} 💜
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90">
              Resumen de tu actividad, accesos rápidos y analítica para acompañarte en tu proceso de
              cuidado y protección.
            </p>
          </div>
          <Link to="/emergencia" className="btn-emergencia shrink-0">
            🚨 Activar emergencia
          </Link>
        </div>
      </section>

      {/* Accesos rápidos */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-marca-oscuro">Accesos rápidos</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {ACCESOS_RAPIDOS.map((a) => (
            <Link
              key={a.to}
              to={a.to}
              className={`group flex flex-col items-center rounded-2xl bg-gradient-to-br ${a.color} p-4 text-center text-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-cardHover`}
            >
              <span className="text-2xl transition group-hover:scale-110">{a.icono}</span>
              <span className="mt-2 text-xs font-bold">{a.titulo}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* KPIs */}
      <section>
        <h2 className="mb-4 text-lg font-bold text-marca-oscuro">Resumen de actividad</h2>
        {cargando ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total reportes', valor: kpis.total, color: 'text-marca-oscuro' },
              { label: 'Pendientes', valor: kpis.pendientes, color: 'text-amber-600' },
              { label: 'Atendidos', valor: kpis.atendidos, color: 'text-emerald-600' },
              { label: 'Emergencias', valor: kpis.emergencias, color: 'text-red-600' },
            ].map((k) => (
              <div key={k.label} className="kpi-card">
                <p className="text-xs font-bold uppercase tracking-wide text-violeta-600">
                  {k.label}
                </p>
                <p className={`mt-2 text-4xl font-extrabold ${k.color}`}>{k.valor}</p>
              </div>
            ))}
          </div>
        )}
        {errorLista && (
          <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-800">
            {errorLista}
          </p>
        )}
      </section>

      {/* Analítica */}
      <section className="card-elevada p-6 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-marca-oscuro">Analítica de datos</h2>
            <p className="text-sm text-violeta-700/70">Visualización de tendencias y patrones</p>
          </div>
          <Link to="/explorar" className="btn-secundario !py-2 text-sm">
            ✦ Explorar módulos
          </Link>
        </div>
        <GraficasDashboard />
      </section>
    </div>
  );
}
