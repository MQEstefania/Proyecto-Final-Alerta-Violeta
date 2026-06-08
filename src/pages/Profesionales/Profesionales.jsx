/**
 * Profesionales de apoyo — listado y solicitudes
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as ProfSvc from '../../services/profesionalService';
import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/ui/PageHeader';
import MensajeBanner from '../../components/ui/MensajeBanner';
import { ButtonLoader } from '../../components/ui/Loader';

export default function ProfesionalesPage() {
  const { usuario } = useAuth();
  const [profesLista, setProfesLista] = useState([]);
  const [mensajeLateral, setMensaje] = useState('');
  const [misSols, setMisSols] = useState([]);
  const [busyMap, setBusyMap] = useState({});

  const recargos = async () => {
    try {
      const res = await ProfSvc.listarProfesionales();
      if (!res.success) throw new Error(res.message || 'Error al cargar');
      setProfesLista(res.data || []);

      const s = await ProfSvc.listarSolicitudes({ id_usuariaAV: usuario.id_usuariaAV });
      setMisSols(s.success ? s.data || [] : []);
    } catch (e) {
      setMensaje(e.message || String(e));
    }
  };

  useEffect(() => {
    recargos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const solicitudDesdeTarjeta = async (id_profesionalAV) => {
    setBusyMap({ ...busyMap, [id_profesionalAV]: true });
    setMensaje('');
    try {
      const alta = await ProfSvc.solicitarAyuda({
        id_profesionalAV,
        id_usuariaAV: usuario.id_usuariaAV,
      });
      if (!alta.success) throw new Error(alta.message || 'Error');
      setMensaje(alta.message || 'Solicitud enviada correctamente.');
      recargos();
    } catch (err) {
      setMensaje(typeof err.message === 'string' ? err.message : String(err));
    } finally {
      setBusyMap((prev) => {
        const { [id_profesionalAV]: _omit, ...rest } = prev;
        return rest;
      });
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Red de atención"
        titulo="Profesionales de apoyo"
        subtitulo="Psicólogas, trabajadoras sociales y profesionales aliadas listas para acompañarte. Solicita orientación desde aquí."
      >
        <Link to="/citas" className="btn-secundario text-sm">
          📅 Agendar cita
        </Link>
      </PageHeader>

      <MensajeBanner mensaje={mensajeLateral} tipo="success" onCerrar={() => setMensaje('')} />

      <section className="grid gap-4 md:grid-cols-2">
        {profesLista.map((p) => (
          <article key={p.id_profesionalAV || p.id} className="card-elevada flex flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violeta-100 to-violeta-200 text-xl">
                  🩺
                </span>
                <div>
                  <h2 className="font-bold text-marca-oscuro">
                    {p.nombreCompleto || `${p.nombre || ''} ${p.apellido || ''}`.trim()}
                  </h2>
                  <p className="text-xs font-bold uppercase tracking-wide text-violeta-600">
                    {p.especialidad || p.profesion}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-1 text-sm text-violeta-800/75">
              <a href={`mailto:${p.email}`} className="block font-medium text-violeta-700 hover:text-marca-oscuro">
                ✉ {p.email}
              </a>
              <a href={`tel:${p.telefono}`} className="block font-medium text-violeta-700 hover:text-marca-oscuro">
                ☎ {p.telefono}
              </a>
            </div>
            <button
              disabled={busyMap[p.id_profesionalAV]}
              className="btn-primario mt-auto w-full text-sm"
              type="button"
              onClick={() => solicitudDesdeTarjeta(p.id_profesionalAV || p.id)}
            >
              {busyMap[p.id_profesionalAV] ? (
                <ButtonLoader texto="Enviando…" />
              ) : (
                '🤝 Solicitar acompañamiento'
              )}
            </button>
          </article>
        ))}
      </section>

      <section className="card-elevada p-6">
        <h3 className="font-bold text-marca-oscuro">Mis solicitudes</h3>
        {!misSols.length ? (
          <p className="mt-3 text-sm text-violeta-700/70">
            Aún no has enviado solicitudes. Elige un profesional y pulsa el botón de acompañamiento.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-violeta-100">
            {misSols
              .slice()
              .reverse()
              .map((sol) => (
                <li
                  key={sol.id_solicitudAV}
                  className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0"
                >
                  <div>
                    <span className="badge-estado bg-violeta-200 text-marca-oscuro">{sol.estado}</span>
                    <p className="mt-1 text-xs text-violeta-600">Prof. #{sol.id_profesionalAV}</p>
                  </div>
                  <span className="text-xs text-violeta-500">
                    {sol.fecha_creacion ? new Date(sol.fecha_creacion).toLocaleString('es-CO') : ''}
                  </span>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}
