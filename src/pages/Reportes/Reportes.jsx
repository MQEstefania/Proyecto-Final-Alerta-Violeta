/**
 * Reportes — formulario moderno, validación e historial
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import * as ReportSvc from '../../services/reportService';
import FormularioReporte from '../../components/reportes/FormularioReporte';
import PageHeader from '../../components/ui/PageHeader';
import { SkeletonCard } from '../../components/ui/Loader';
import { etiquetaTipoViolencia } from '../../utils/validators';

function obtenerIdReporte(r) {
  return r.id ?? r.id_reporteAVF ?? r.id_reporteemeAV;
}

function badgeUrgencia(nivel) {
  const mapa = {
    Baja: 'bg-emerald-100 text-emerald-800',
    Media: 'bg-amber-100 text-amber-800',
    Alta: 'bg-orange-100 text-orange-800',
    Critica: 'bg-red-100 text-red-800',
  };
  return mapa[nivel] || 'bg-violeta-100 text-marca-oscuro';
}

function badgeEstado(estado) {
  const mapa = {
    Pendiente: 'bg-violeta-200 text-marca-oscuro',
    Atendida: 'bg-blue-100 text-blue-800',
    Cerrado: 'bg-violeta-50 text-violeta-700',
  };
  return mapa[estado] || 'bg-violeta-100 text-violeta-800';
}

export default function ReportesPage() {
  const { sesion, usuario } = useAuth();
  const toast = useToast();

  const [lista, setLista] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const ciudadUsuario = usuario?.ciudad || sesion?.usuaria?.ciudad || '';

  const recargar = useCallback(async () => {
    setCargando(true);
    try {
      const res = await ReportSvc.listarReportes();
      if (!res.success) throw new Error(res.message);
      const datos = (res.data || []).filter((r) => !r.esEmergencia && !r.es_emergencia);
      setLista(datos);
    } catch (e) {
      toast.error(e.message || 'No se pudo cargar el historial');
      setLista([]);
    } finally {
      setCargando(false);
    }
  }, [toast]);

  useEffect(() => {
    recargar();
  }, [recargar]);

  const handleCrear = async (datosForm) => {
    const res = await ReportSvc.crearReporte(datosForm);
    if (!res.success) {
      toast.error(res.message || 'No se pudo registrar el reporte');
      throw new Error(res.message);
    }
    toast.exito(res.message || '¡Reporte registrado correctamente! Tu caso está en revisión.');
    await recargar();
  };

  const listaFiltrada =
    filtroEstado === 'todos'
      ? lista
      : lista.filter((r) => (r.estado || '').toLowerCase() === filtroEstado.toLowerCase());

  return (
    <div className="mx-auto max-w-5xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Seguridad y acompañamiento"
        titulo="Reportes de violencia"
        subtitulo="Registra situaciones de violencia basada en género. Tu relato ayuda a activar rutas de apoyo y a construir estadísticas comunitarias de prevención."
      >
        <Link to="/emergencia" className="btn-emergencia text-sm">
          🚨 ¿Ayuda inmediata?
        </Link>
      </PageHeader>

      <section className="overflow-hidden rounded-[2rem] border border-violeta-100 bg-white shadow-card">
        <div className="border-b border-violeta-100 bg-gradient-to-r from-violeta-50 via-white to-violeta-50/50 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-marca-oscuro to-violeta-600 text-2xl text-white shadow-md">
              📋
            </span>
            <div>
              <p className="text-sm font-bold text-marca-oscuro">Formulario confidencial</p>
              <p className="text-xs text-violeta-700/70">Solo el equipo de apoyo revisará tu caso</p>
            </div>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <FormularioReporte onExito={handleCrear} ciudadDefault={ciudadUsuario} />
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-marca-oscuro">Tu historial</h2>
            <p className="text-sm text-violeta-700/70">
              {cargando ? 'Cargando…' : `${listaFiltrada.length} reporte(s)`}
            </p>
          </div>
          <select
            className="input-campo max-w-xs text-sm"
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            aria-label="Filtrar por estado"
          >
            <option value="todos">Todos los estados</option>
            <option value="Pendiente">Pendiente</option>
            <option value="Atendida">Atendida</option>
            <option value="Cerrado">Cerrado</option>
          </select>
        </div>

        {cargando ? (
          <div className="grid gap-4 md:grid-cols-2">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : listaFiltrada.length === 0 ? (
          <div className="card-elevada py-14 text-center">
            <span className="text-5xl">💜</span>
            <p className="mt-4 font-bold text-marca-oscuro">Aún no tienes reportes registrados</p>
            <p className="mt-2 text-sm text-violeta-700/70">
              Cuando envíes el formulario de arriba, aparecerán aquí.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {listaFiltrada.map((reporte) => {
              const id = obtenerIdReporte(reporte);
              const tipo = reporte.tipoViolencia || reporte.tipo_violencia;
              const urgencia = reporte.nivelUrgencia || reporte.nivel_urgencia;
              const estado = reporte.estado || 'Pendiente';
              const fecha =
                reporte.fechaIncidente || reporte.fecha_incidente || reporte.fecha_reporte;

              return (
                <article
                  key={id}
                  className="card-elevada group flex flex-col gap-3 p-5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`badge-estado ${badgeEstado(estado)}`}>{estado}</span>
                    <span className={`badge-estado ${badgeUrgencia(urgencia)}`}>{urgencia}</span>
                  </div>

                  <h3 className="font-bold text-marca-oscuro transition group-hover:text-violeta-700">
                    {etiquetaTipoViolencia(tipo)}
                  </h3>

                  <p className="line-clamp-3 text-sm leading-relaxed text-violeta-800/80">
                    {reporte.descripcion}
                  </p>

                  <ul className="space-y-1 border-t border-violeta-100 pt-3 text-xs text-violeta-700/80">
                    <li>
                      <strong className="text-marca-oscuro">Ubicación:</strong> {reporte.ubicacion}
                    </li>
                    <li>
                      <strong className="text-marca-oscuro">Ciudad:</strong> {reporte.ciudad}
                    </li>
                    <li>
                      <strong className="text-marca-oscuro">Fecha:</strong>{' '}
                      {fecha ? new Date(fecha).toLocaleDateString('es-CO') : '—'}
                    </li>
                  </ul>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
