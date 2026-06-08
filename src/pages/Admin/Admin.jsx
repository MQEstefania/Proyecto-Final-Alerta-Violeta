/**
 * Panel de administración
 */

import React, { useEffect, useState } from 'react';
import * as ReportSvc from '../../services/reportService';
import * as ProfSvc from '../../services/profesionalService';
import * as UserSvc from '../../services/userService';
import * as Zonas from '../../services/zonaService';
import * as Recursos from '../../services/resourceService';
import { ROL_ADMIN, ROL_USUARIA } from '../../utils/constants';
import PageHeader from '../../components/ui/PageHeader';
import MensajeBanner from '../../components/ui/MensajeBanner';

const TABS = [
  { id: 'usuarias', label: 'Usuarias' },
  { id: 'reportes', label: 'Reportes' },
  { id: 'recursos', label: 'Recursos' },
  { id: 'zonas_seguras', label: 'Zonas seguras' },
  { id: 'zonas_inseguras', label: 'Zonas inseguras' },
  { id: 'profesionales', label: 'Profesionales' },
  { id: 'solicitudes', label: 'Solicitudes' },
];

const idReporte = (r) => r?.id ?? r?.id_reporteAVF ?? r?.id_reporteemeAV;
const estadoReporte = (r) => r?.estado || 'Pendiente';

export default function AdminPage() {
  const [tabActual, setTab] = useState('usuarias');
  const [usuarias, setUsuariasArr] = useState([]);
  const [reportTotales, setReportTotalesGlob] = useState([]);
  const [solGlobal, setSolicitudesGlobArr] = useState([]);
  const [recursos, setRecursos] = useState([]);
  const [zonasSeguras, setZonasSeguras] = useState([]);
  const [zonasInseguras, setZonasInseguras] = useState([]);
  const [profesionales, setProfesionales] = useState([]);
  const [mensajeCabecera, setMsgCab] = useState('');

  const [zsCrear, setZsCrear] = useState({
    nombreLugar: '',
    direccion: '',
    ciudad: '',
    descripcion: '',
    telefono: '',
  });
  const [zsEditId, setZsEditId] = useState(null);
  const [zsEdit, setZsEdit] = useState(null);

  const [ziCrear, setZiCrear] = useState({
    nombreZona: '',
    comuna: '',
    ciudad: '',
    nivelRiesgo: 3,
    totalReportes: 0,
    descripcion: '',
  });
  const [ziEditId, setZiEditId] = useState(null);
  const [ziEdit, setZiEdit] = useState(null);

  const recargar = async () => {
    try {
      const usu = await UserSvc.listarUsuarias();
      if (!usu.success) throw new Error(usu.message);
      setUsuariasArr((usu.data || []).map((u) => ({ ...u, contraseña: undefined })));

      const rep = await ReportSvc.listarReportesAdmin();
      setReportTotalesGlob(rep.success ? rep.data || [] : []);

      const sol = await ProfSvc.listarSolicitudes({});
      setSolicitudesGlobArr(sol.success ? sol.data || [] : []);

      const rec = await Recursos.listarRecursos();
      setRecursos(rec.success ? rec.data || [] : []);

      const zs = await Zonas.listarZonasSeguras('');
      setZonasSeguras(zs.success ? zs.data || [] : []);

      const zi = await Zonas.listarZonasInseguras();
      setZonasInseguras(zi.success ? zi.data || [] : []);

      const pr = await ProfSvc.listarProfesionales();
      setProfesionales(pr.success ? pr.data || [] : []);
    } catch {
      setMsgCab('Error al recargar el panel.');
    }
  };

  useEffect(() => {
    recargar();
  }, []);

  const toggleBloqueo = async (usuarioObj) => {
    const actualizo = await UserSvc.actualizarPerfilUsuario(usuarioObj.id_usuariaAV, {
      bloqueada: Boolean(!usuarioObj.bloqueada),
    });
    setMsgCab(actualizo.success ? 'Estado de cuenta actualizado.' : 'Error al actualizar.');
    recargar();
  };

  const moverRol = async (uObjEle, siguienteRol) => {
    const act = await UserSvc.actualizarPerfilUsuario(uObjEle.id_usuariaAV, { rol: siguienteRol });
    setMsgCab(act.success ? 'Rol actualizado.' : 'Error al cambiar rol.');
    recargar();
  };

  const removerUsuaria = async (id) => {
    if (!window.confirm('¿Eliminar esta usuaria?')) return;
    UserSvc.eliminarCuentaUsuaria(id)
      .then(() => recargar())
      .catch(() => setMsgCab('No se pudo eliminar la usuaria.'));
  };

  const removerReporte = async (id) => {
    if (!window.confirm('¿Eliminar este reporte?')) return;
    ReportSvc.eliminarReporte(id)
      .then(() => recargar())
      .catch(() => setMsgCab('Error al eliminar reporte.'));
  };

  const eliminarRecurso = async (id) => {
    if (!window.confirm('¿Eliminar este recurso?')) return;
    const res = await Recursos.eliminarRecurso(id);
    setMsgCab(res.success ? 'Recurso eliminado.' : res.message || 'Error al eliminar recurso.');
    recargar();
  };

  const eliminarZonaSegura = async (id) => {
    if (!window.confirm('¿Eliminar esta zona segura?')) return;
    const res = await Zonas.eliminarZonaSegura(id);
    setMsgCab(res.success ? 'Zona segura eliminada.' : res.message || 'Error al eliminar zona segura.');
    recargar();
  };

  const eliminarZonaInsegura = async (id) => {
    if (!window.confirm('¿Eliminar esta zona insegura?')) return;
    const res = await Zonas.eliminarZonaInsegura(id);
    setMsgCab(res.success ? 'Zona insegura eliminada.' : res.message || 'Error al eliminar zona insegura.');
    recargar();
  };

  const guardarZonaSeguraNueva = async (e) => {
    e.preventDefault();
    if (!zsCrear.nombreLugar.trim() || !zsCrear.direccion.trim() || !zsCrear.ciudad.trim()) {
      setMsgCab('Completa: nombre del lugar, dirección y ciudad.');
      return;
    }
    const res = await Zonas.crearZonaSegura({
      nombreLugar: zsCrear.nombreLugar.trim(),
      direccion: zsCrear.direccion.trim(),
      ciudad: zsCrear.ciudad.trim(),
      descripcion: (zsCrear.descripcion || '').trim(),
      telefono: (zsCrear.telefono || '').trim(),
    });
    setMsgCab(res.success ? 'Zona segura creada.' : res.message || 'Error al crear zona segura.');
    if (res.success) {
      setZsCrear({ nombreLugar: '', direccion: '', ciudad: '', descripcion: '', telefono: '' });
    }
    recargar();
  };

  const iniciarEdicionZonaSegura = (z) => {
    const id = z.id_zonaSeguraAVF || z.id;
    setZsEditId(id);
    setZsEdit({
      nombreLugar: z.nombreLugar || z.nombre_lugar || z.nombre || '',
      direccion: z.direccion || '',
      ciudad: z.ciudad || '',
      descripcion: z.descripcion || '',
      telefono: z.telefono || '',
    });
  };

  const guardarEdicionZonaSegura = async () => {
    if (!zsEditId || !zsEdit) return;
    const res = await Zonas.editarZonaSegura(zsEditId, {
      nombreLugar: (zsEdit.nombreLugar || '').trim(),
      direccion: (zsEdit.direccion || '').trim(),
      ciudad: (zsEdit.ciudad || '').trim(),
      descripcion: (zsEdit.descripcion || '').trim(),
      telefono: (zsEdit.telefono || '').trim(),
    });
    setMsgCab(res.success ? 'Zona segura actualizada.' : res.message || 'Error al actualizar zona segura.');
    if (res.success) {
      setZsEditId(null);
      setZsEdit(null);
    }
    recargar();
  };

  const guardarZonaInseguraNueva = async (e) => {
    e.preventDefault();
    if (!ziCrear.nombreZona.trim() || !ziCrear.comuna.trim() || !ziCrear.ciudad.trim()) {
      setMsgCab('Completa: nombre de zona, comuna y ciudad.');
      return;
    }
    const res = await Zonas.crearZonaInsegura({
      nombreZona: ziCrear.nombreZona.trim(),
      comuna: ziCrear.comuna.trim(),
      ciudad: ziCrear.ciudad.trim(),
      nivelRiesgo: Number(ziCrear.nivelRiesgo || 1),
      totalReportes: Number(ziCrear.totalReportes || 0),
      descripcion: (ziCrear.descripcion || '').trim(),
    });
    setMsgCab(res.success ? 'Zona insegura creada.' : res.message || 'Error al crear zona insegura.');
    if (res.success) {
      setZiCrear({ nombreZona: '', comuna: '', ciudad: '', nivelRiesgo: 3, totalReportes: 0, descripcion: '' });
    }
    recargar();
  };

  const iniciarEdicionZonaInsegura = (z) => {
    const id = z.id_zonaInseguraAVF || z.id;
    setZiEditId(id);
    setZiEdit({
      nombreZona: z.nombreZona || z.nombre_zona || z.nombre || '',
      comuna: z.comuna || '',
      ciudad: z.ciudad || '',
      nivelRiesgo: z.nivelRiesgo ?? z.nivel_riesgo ?? 3,
      totalReportes: z.totalReportes ?? z.total_reportes ?? 0,
      descripcion: z.descripcion || '',
    });
  };

  const guardarEdicionZonaInsegura = async () => {
    if (!ziEditId || !ziEdit) return;
    const res = await Zonas.editarZonaInsegura(ziEditId, {
      nombreZona: (ziEdit.nombreZona || '').trim(),
      comuna: (ziEdit.comuna || '').trim(),
      ciudad: (ziEdit.ciudad || '').trim(),
      nivelRiesgo: Number(ziEdit.nivelRiesgo || 1),
      totalReportes: Number(ziEdit.totalReportes || 0),
      descripcion: (ziEdit.descripcion || '').trim(),
    });
    setMsgCab(res.success ? 'Zona insegura actualizada.' : res.message || 'Error al actualizar zona insegura.');
    if (res.success) {
      setZiEditId(null);
      setZiEdit(null);
    }
    recargar();
  };

  const eliminarProfesional = async (id) => {
    if (!window.confirm('¿Eliminar este profesional?')) return;
    const res = await ProfSvc.eliminarProfesional(id);
    setMsgCab(res.success ? 'Profesional eliminado.' : res.message || 'Error al eliminar profesional.');
    recargar();
  };

  const marcarSolicitud = async (id_solicitud, nuevoEstado) => {
    const act = await ProfSvc.actualizarSolicitudProfesional(id_solicitud, {
      estado: nuevoEstado,
      notas: 'Actualización desde panel admin.',
    });
    setMsgCab(act.success ? 'Solicitud actualizada.' : 'Error.');
    recargar();
  };

  const stats = {
    usuarias: usuarias.length,
    bloqueadas: usuarias.filter((u) => u.bloqueada).length,
    admins: usuarias.filter((u) => u.rol === ROL_ADMIN).length,
    reportes: reportTotales.length,
    solicitudes: solGlobal.length,
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Administración"
        titulo="Panel de control"
        subtitulo="Gestión de usuarias, reportes y solicitudes a profesionales. Entorno académico con datos locales o API."
      />

      <MensajeBanner mensaje={mensajeCabecera} tipo="info" onCerrar={() => setMsgCab('')} />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: 'Usuarias', valor: stats.usuarias },
          { label: 'Bloqueadas', valor: stats.bloqueadas },
          { label: 'Admins', valor: stats.admins },
          { label: 'Reportes', valor: stats.reportes },
          { label: 'Solicitudes', valor: stats.solicitudes },
        ].map((k) => (
          <div key={k.label} className="kpi-card text-center">
            <p className="text-2xl font-extrabold text-marca-oscuro">{k.valor}</p>
            <p className="text-xs font-bold uppercase text-violeta-600">{k.label}</p>
          </div>
        ))}
      </section>

      <nav className="flex flex-wrap gap-2 rounded-2xl border border-violeta-100 bg-white p-2 shadow-suave">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={tabActual === t.id ? 'tab-pill tab-pill-activa' : 'tab-pill'}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <section aria-live="polite">
        {tabActual === 'usuarias' && (
          <div className="card-elevada overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="tabla-marca">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarias.map((u) => (
                    <tr key={u.id_usuariaAV}>
                      <td className="font-medium">
                        {u.nombre} {u.apellido}
                      </td>
                      <td className="text-xs">{u.email}</td>
                      <td>
                        <select
                          className="input-campo py-1.5 text-xs"
                          value={u.rol || ROL_USUARIA}
                          onChange={(e) => moverRol(u, e.target.value)}
                        >
                          {[ROL_ADMIN, ROL_USUARIA].map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <span
                          className={`badge-estado ${u.bloqueada ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}
                        >
                          {u.bloqueada ? 'Bloqueada' : 'Activa'}
                        </span>
                      </td>
                      <td>
                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            className="btn-sm-outline"
                            onClick={() => toggleBloqueo(u)}
                          >
                            {u.bloqueada ? 'Desbloquear' : 'Bloquear'}
                          </button>
                          <button
                            type="button"
                            className="btn-sm-peligro"
                            onClick={() => removerUsuaria(u.id_usuariaAV)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tabActual === 'reportes' && (
          <div className="card-elevada overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="tabla-marca">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Usuaria</th>
                    <th>Ubicación</th>
                    <th>Estado</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {reportTotales.map((r) => (
                    <tr key={idReporte(r)}>
                      <td className="max-w-[120px] truncate text-xs font-mono">
                        {String(idReporte(r) ?? '').slice(0, 12)}…
                      </td>
                      <td className="text-xs">{r.idUsuaria || r.id_usuariaAVF || r.id_usuariaAV}</td>
                      <td>{r.ubicacion || r.ubicacion_incidente || '—'}</td>
                      <td>
                        <span className="badge-estado bg-violeta-200 text-marca-oscuro">{estadoReporte(r)}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-sm-peligro"
                          onClick={() => removerReporte(idReporte(r))}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tabActual === 'recursos' && (
          <div className="card-elevada overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="tabla-marca">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Título</th>
                    <th>Tipo</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {recursos.map((r) => (
                    <tr key={r.id_recursoAV || r.id}>
                      <td className="text-xs font-mono">{r.id_recursoAV || r.id}</td>
                      <td className="font-medium">{r.nombre || r.titulo}</td>
                      <td className="text-xs">{r.tipoRecurso || r.tipo_recurso || '—'}</td>
                      <td>
                        <button type="button" className="btn-sm-peligro" onClick={() => eliminarRecurso(r.id_recursoAV || r.id)}>
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="px-6 py-4 text-xs text-violeta-600">
              Para editar con formulario completo usa la pantalla de <b>Recursos</b>. Aquí dejamos acciones rápidas.
            </p>
          </div>
        )}

        {tabActual === 'zonas_seguras' && (
          <div className="card-elevada overflow-hidden p-0">
            <div className="border-b border-violeta-100 bg-gradient-to-r from-violeta-50 to-white px-6 py-4">
              <h3 className="font-bold text-marca-oscuro">CRUD Zonas seguras</h3>
              <p className="text-xs text-violeta-700/80">Crear, editar o eliminar lugares de apoyo.</p>
            </div>

            <div className="px-6 py-5">
              <form className="grid gap-3 md:grid-cols-2" onSubmit={guardarZonaSeguraNueva}>
                <div>
                  <label className="label-campo">Nombre del lugar</label>
                  <input className="input-campo" value={zsCrear.nombreLugar} onChange={(e) => setZsCrear({ ...zsCrear, nombreLugar: e.target.value })} />
                </div>
                <div>
                  <label className="label-campo">Ciudad</label>
                  <input className="input-campo" value={zsCrear.ciudad} onChange={(e) => setZsCrear({ ...zsCrear, ciudad: e.target.value })} />
                </div>
                <div className="md:col-span-2">
                  <label className="label-campo">Dirección</label>
                  <input className="input-campo" value={zsCrear.direccion} onChange={(e) => setZsCrear({ ...zsCrear, direccion: e.target.value })} />
                </div>
                <div>
                  <label className="label-campo">Teléfono</label>
                  <input className="input-campo" value={zsCrear.telefono} onChange={(e) => setZsCrear({ ...zsCrear, telefono: e.target.value })} />
                </div>
                <div>
                  <label className="label-campo">Descripción</label>
                  <input className="input-campo" value={zsCrear.descripcion} onChange={(e) => setZsCrear({ ...zsCrear, descripcion: e.target.value })} />
                </div>
                <div className="md:col-span-2">
                  <button className="btn-primario" type="submit">Crear zona segura</button>
                </div>
              </form>
            </div>

            <div className="overflow-x-auto">
              <table className="tabla-marca">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Lugar</th>
                    <th>Ciudad</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {zonasSeguras.map((z) => (
                    <tr key={z.id_zonaSeguraAVF || z.id}>
                      <td className="text-xs font-mono">{z.id_zonaSeguraAVF || z.id}</td>
                      <td className="font-medium">{z.nombreLugar || z.nombre_lugar || z.nombre}</td>
                      <td className="text-xs">{z.ciudad || '—'}</td>
                      <td className="min-w-[180px]">
                        {zsEditId === (z.id_zonaSeguraAVF || z.id) ? (
                          <div className="flex flex-wrap gap-2">
                            <button type="button" className="btn-sm-exito" onClick={guardarEdicionZonaSegura}>Guardar</button>
                            <button type="button" className="btn-sm-outline" onClick={() => { setZsEditId(null); setZsEdit(null); }}>Cancelar</button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            <button type="button" className="btn-sm-outline" onClick={() => iniciarEdicionZonaSegura(z)}>Editar</button>
                            <button type="button" className="btn-sm-peligro" onClick={() => eliminarZonaSegura(z.id_zonaSeguraAVF || z.id)}>Eliminar</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {zsEdit && (
              <div className="border-t border-violeta-100 px-6 py-5">
                <h4 className="mb-3 font-bold text-marca-oscuro">Editar zona segura</h4>
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="label-campo">Nombre del lugar</label>
                    <input className="input-campo" value={zsEdit.nombreLugar} onChange={(e) => setZsEdit({ ...zsEdit, nombreLugar: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-campo">Ciudad</label>
                    <input className="input-campo" value={zsEdit.ciudad} onChange={(e) => setZsEdit({ ...zsEdit, ciudad: e.target.value })} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="label-campo">Dirección</label>
                    <input className="input-campo" value={zsEdit.direccion} onChange={(e) => setZsEdit({ ...zsEdit, direccion: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-campo">Teléfono</label>
                    <input className="input-campo" value={zsEdit.telefono} onChange={(e) => setZsEdit({ ...zsEdit, telefono: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-campo">Descripción</label>
                    <input className="input-campo" value={zsEdit.descripcion} onChange={(e) => setZsEdit({ ...zsEdit, descripcion: e.target.value })} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tabActual === 'zonas_inseguras' && (
          <div className="card-elevada overflow-hidden p-0">
            <div className="border-b border-violeta-100 bg-gradient-to-r from-violeta-50 to-white px-6 py-4">
              <h3 className="font-bold text-marca-oscuro">CRUD Zonas inseguras</h3>
              <p className="text-xs text-violeta-700/80">Crear, editar o eliminar zonas de mayor riesgo.</p>
            </div>

            <div className="px-6 py-5">
              <form className="grid gap-3 md:grid-cols-2" onSubmit={guardarZonaInseguraNueva}>
                <div>
                  <label className="label-campo">Nombre de zona</label>
                  <input className="input-campo" value={ziCrear.nombreZona} onChange={(e) => setZiCrear({ ...ziCrear, nombreZona: e.target.value })} />
                </div>
                <div>
                  <label className="label-campo">Comuna</label>
                  <input className="input-campo" value={ziCrear.comuna} onChange={(e) => setZiCrear({ ...ziCrear, comuna: e.target.value })} />
                </div>
                <div>
                  <label className="label-campo">Ciudad</label>
                  <input className="input-campo" value={ziCrear.ciudad} onChange={(e) => setZiCrear({ ...ziCrear, ciudad: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="label-campo">Nivel riesgo (1-5)</label>
                    <input type="number" min="1" max="5" className="input-campo" value={ziCrear.nivelRiesgo} onChange={(e) => setZiCrear({ ...ziCrear, nivelRiesgo: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-campo">Total reportes</label>
                    <input type="number" min="0" className="input-campo" value={ziCrear.totalReportes} onChange={(e) => setZiCrear({ ...ziCrear, totalReportes: e.target.value })} />
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="label-campo">Descripción</label>
                  <input className="input-campo" value={ziCrear.descripcion} onChange={(e) => setZiCrear({ ...ziCrear, descripcion: e.target.value })} />
                </div>
                <div className="md:col-span-2">
                  <button className="btn-primario" type="submit">Crear zona insegura</button>
                </div>
              </form>
            </div>

            <div className="overflow-x-auto">
              <table className="tabla-marca">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Zona</th>
                    <th>Comuna</th>
                    <th>Riesgo</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {zonasInseguras.map((z) => (
                    <tr key={z.id_zonaInseguraAVF || z.id}>
                      <td className="text-xs font-mono">{z.id_zonaInseguraAVF || z.id}</td>
                      <td className="font-medium">{z.nombreZona || z.nombre_zona || z.nombre}</td>
                      <td className="text-xs">{z.comuna || '—'}</td>
                      <td className="text-xs">{z.nivelRiesgo || z.nivel_riesgo || '—'}</td>
                      <td>
                        {ziEditId === (z.id_zonaInseguraAVF || z.id) ? (
                          <div className="flex flex-wrap gap-2">
                            <button type="button" className="btn-sm-exito" onClick={guardarEdicionZonaInsegura}>Guardar</button>
                            <button type="button" className="btn-sm-outline" onClick={() => { setZiEditId(null); setZiEdit(null); }}>Cancelar</button>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            <button type="button" className="btn-sm-outline" onClick={() => iniciarEdicionZonaInsegura(z)}>Editar</button>
                            <button type="button" className="btn-sm-peligro" onClick={() => eliminarZonaInsegura(z.id_zonaInseguraAVF || z.id)}>Eliminar</button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {ziEdit && (
              <div className="border-t border-violeta-100 px-6 py-5">
                <h4 className="mb-3 font-bold text-marca-oscuro">Editar zona insegura</h4>
                <div className="grid gap-3 md:grid-cols-2">
                  <div>
                    <label className="label-campo">Nombre de zona</label>
                    <input className="input-campo" value={ziEdit.nombreZona} onChange={(e) => setZiEdit({ ...ziEdit, nombreZona: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-campo">Comuna</label>
                    <input className="input-campo" value={ziEdit.comuna} onChange={(e) => setZiEdit({ ...ziEdit, comuna: e.target.value })} />
                  </div>
                  <div>
                    <label className="label-campo">Ciudad</label>
                    <input className="input-campo" value={ziEdit.ciudad} onChange={(e) => setZiEdit({ ...ziEdit, ciudad: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label-campo">Nivel riesgo (1-5)</label>
                      <input type="number" min="1" max="5" className="input-campo" value={ziEdit.nivelRiesgo} onChange={(e) => setZiEdit({ ...ziEdit, nivelRiesgo: e.target.value })} />
                    </div>
                    <div>
                      <label className="label-campo">Total reportes</label>
                      <input type="number" min="0" className="input-campo" value={ziEdit.totalReportes} onChange={(e) => setZiEdit({ ...ziEdit, totalReportes: e.target.value })} />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="label-campo">Descripción</label>
                    <input className="input-campo" value={ziEdit.descripcion} onChange={(e) => setZiEdit({ ...ziEdit, descripcion: e.target.value })} />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {tabActual === 'profesionales' && (
          <div className="card-elevada overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="tabla-marca">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Profesión</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {profesionales.map((p) => (
                    <tr key={p.id_profesionalAVF || p.id}>
                      <td className="text-xs font-mono">{p.id_profesionalAVF || p.id}</td>
                      <td className="font-medium">{p.nombreCompleto || p.nombre_completo || p.nombre}</td>
                      <td className="text-xs">{p.email}</td>
                      <td className="text-xs">{p.profesion || '—'}</td>
                      <td>
                        <button
                          type="button"
                          className="btn-sm-peligro"
                          onClick={() => eliminarProfesional(p.id_profesionalAVF || p.id)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="px-6 py-4 text-xs text-violeta-600">
              Falta UI de editar/crear aquí (se puede añadir). El backend ya soporta CRUD para admin.
            </p>
          </div>
        )}

        {tabActual === 'solicitudes' && (
          <div className="card-elevada overflow-hidden p-0">
            <div className="overflow-x-auto">
              <table className="tabla-marca">
                <thead>
                  <tr>
                    <th>Solicitud</th>
                    <th>Usuaria</th>
                    <th>Profesional</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {solGlobal.map((sol) => (
                    <tr key={sol.id_solicitudAV}>
                      <td className="text-xs font-mono">{String(sol.id_solicitudAV).slice(0, 12)}…</td>
                      <td className="text-xs">{sol.id_usuariaAV}</td>
                      <td>{sol.id_profesionalAV}</td>
                      <td>
                        <span className="badge-estado bg-violeta-100 text-marca-oscuro">{sol.estado}</span>
                      </td>
                      <td>
                        <div className="flex flex-col gap-1">
                          <button
                            type="button"
                            className="btn-sm-exito"
                            onClick={() => marcarSolicitud(sol.id_solicitudAV, 'atendido')}
                          >
                            Atendido
                          </button>
                          <button
                            type="button"
                            className="btn-sm-outline"
                            onClick={() => marcarSolicitud(sol.id_solicitudAV, 'completado')}
                          >
                            Completado
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
