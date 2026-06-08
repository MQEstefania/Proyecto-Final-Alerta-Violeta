/**
 * Gestión de citas — usuaria (agendar) y profesional (confirmar)
 */

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import * as CitaSvc from '../../services/citaService';
import apiClient from '../../services/apiClient';
import PageHeader from '../../components/ui/PageHeader';
import MensajeBanner from '../../components/ui/MensajeBanner';
import { ButtonLoader } from '../../components/ui/Loader';

export default function CitasPage() {
  const { esProfesional } = useAuth();
  const [citas, setCitas] = useState([]);
  const [profesionales, setProfesionales] = useState([]);
  const [form, setForm] = useState({
    idProfesional: '',
    motivo: '',
    modalidad: 'Virtual',
    fecha: '',
    hora: '',
  });
  const [mensaje, setMensaje] = useState('');
  const [tipoMsg, setTipoMsg] = useState('info');
  const [cargando, setCargando] = useState(false);

  const cargarCitas = async () => {
    try {
      const res = esProfesional
        ? await CitaSvc.listarCitasProfesional()
        : await CitaSvc.listarMisCitas();
      setCitas(res.data || []);
    } catch (e) {
      setMensaje(e.message);
      setTipoMsg('error');
    }
  };

  useEffect(() => {
    cargarCitas();
    if (!esProfesional) {
      apiClient
        .get('/profesionales')
        .then((r) => setProfesionales(r.data?.data || []))
        .catch(() => setProfesionales([]));
    }
  }, [esProfesional]);

  const agendar = async (e) => {
    e.preventDefault();
    setCargando(true);
    setMensaje('');
    try {
      await CitaSvc.agendarCita({
        idProfesional: Number(form.idProfesional),
        motivo: form.motivo,
        modalidad: form.modalidad,
        fecha: form.fecha,
        hora: form.hora,
      });
      setMensaje('Cita agendada correctamente.');
      setTipoMsg('success');
      setForm({ idProfesional: '', motivo: '', modalidad: 'Virtual', fecha: '', hora: '' });
      cargarCitas();
    } catch (err) {
      setMensaje(err.message);
      setTipoMsg('error');
    } finally {
      setCargando(false);
    }
  };

  const cancelar = async (id) => {
    await CitaSvc.cancelarCita(id);
    setMensaje('Cita cancelada.');
    setTipoMsg('info');
    cargarCitas();
  };

  const confirmar = async (id) => {
    try {
      const res = await CitaSvc.confirmarCita(id);
      if (!res.success) throw new Error(res.message || 'No se pudo confirmar');
      setMensaje('Cita confirmada correctamente.');
      setTipoMsg('success');
      cargarCitas();
    } catch (err) {
      setMensaje(err.message);
      setTipoMsg('error');
    }
  };

  const badgeEstado = (estado) => {
    const mapa = {
      Pendiente: 'bg-amber-100 text-amber-800',
      Confirmada: 'bg-emerald-100 text-emerald-800',
      Cancelada: 'bg-violeta-100 text-violeta-700',
    };
    return mapa[estado] || 'bg-violeta-100 text-marca-oscuro';
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Acompañamiento"
        titulo={esProfesional ? 'Citas asignadas' : 'Mis citas'}
        subtitulo={
          esProfesional
            ? 'Revisa las solicitudes de las usuarias y confirma las citas pendientes.'
            : 'Agenda atención psicológica, social o legal con profesionales de la red Alerta Violeta.'
        }
      />

      <MensajeBanner mensaje={mensaje} tipo={tipoMsg} onCerrar={() => setMensaje('')} />

      {!esProfesional && (
        <form className="card-elevada grid gap-4 p-6 md:grid-cols-2 md:p-8" onSubmit={agendar}>
          <div className="md:col-span-2">
            <label className="label-campo">Profesional</label>
            <select
              className="input-campo"
              value={form.idProfesional}
              onChange={(e) => setForm({ ...form, idProfesional: e.target.value })}
              required
            >
              <option value="">Seleccionar profesional…</option>
              {profesionales.map((p) => (
                <option key={p.id || p.id_profesionalAVF} value={p.id || p.id_profesionalAVF}>
                  {p.nombreCompleto || p.nombre_completo} — {p.especialidad}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-campo">Fecha</label>
            <input
              type="date"
              className="input-campo"
              value={form.fecha}
              onChange={(e) => setForm({ ...form, fecha: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label-campo">Hora</label>
            <input
              type="time"
              className="input-campo"
              value={form.hora}
              onChange={(e) => setForm({ ...form, hora: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="label-campo">Modalidad</label>
            <select
              className="input-campo"
              value={form.modalidad}
              onChange={(e) => setForm({ ...form, modalidad: e.target.value })}
            >
              <option value="Virtual">Virtual</option>
              <option value="Presencial">Presencial</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="label-campo">Motivo de consulta</label>
            <textarea
              className="input-campo"
              rows={3}
              value={form.motivo}
              onChange={(e) => setForm({ ...form, motivo: e.target.value })}
              required
            />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="btn-primario" disabled={cargando}>
              {cargando ? <ButtonLoader texto="Agendando…" /> : 'Agendar cita'}
            </button>
          </div>
        </form>
      )}

      <section className="card-elevada overflow-hidden p-0">
        <div className="border-b border-violeta-100 bg-violeta-50/50 px-6 py-4">
          <h2 className="font-bold text-marca-oscuro">
            {esProfesional ? 'Solicitudes de citas' : 'Citas programadas'}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="tabla-marca">
            <thead>
              <tr>
                {esProfesional && <th>Usuaria</th>}
                {esProfesional && <th>Motivo</th>}
                <th>Fecha</th>
                <th>Hora</th>
                <th>Modalidad</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {citas.length === 0 ? (
                <tr>
                  <td colSpan={esProfesional ? 7 : 5} className="py-10 text-center text-violeta-600">
                    {esProfesional
                      ? 'No tienes citas asignadas por ahora'
                      : 'No tienes citas agendadas'}
                  </td>
                </tr>
              ) : (
                citas.map((c) => (
                  <tr key={c.id || c.id_citaAVF}>
                    {esProfesional && (
                      <td className="text-sm">#{c.idUsuaria || c.id_usuariaAVF}</td>
                    )}
                    {esProfesional && (
                      <td className="max-w-xs truncate text-sm" title={c.motivo}>
                        {c.motivo}
                      </td>
                    )}
                    <td>{c.fecha}</td>
                    <td>{String(c.hora).slice(0, 5)}</td>
                    <td>{c.modalidad}</td>
                    <td>
                      <span className={`badge-estado ${badgeEstado(c.estado)}`}>{c.estado}</span>
                    </td>
                    <td className="space-x-2">
                      {esProfesional && c.estado === 'Pendiente' && (
                        <button
                          type="button"
                          className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
                          onClick={() => confirmar(c.id || c.id_citaAVF)}
                        >
                          Confirmar
                        </button>
                      )}
                      {!esProfesional && c.estado !== 'Cancelada' && (
                        <button
                          type="button"
                          className="text-xs font-bold text-red-600 underline hover:text-red-800"
                          onClick={() => cancelar(c.id || c.id_citaAVF)}
                        >
                          Cancelar
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
