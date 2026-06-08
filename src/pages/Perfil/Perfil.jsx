/**
 * Perfil — edición de usuaria e historial de reportes
 */

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as AuthHelpers from '../../services/authService';
import * as ReportSvc from '../../services/reportService';
import * as UserSvc from '../../services/userService';
import { useAuth } from '../../context/AuthContext';
import { isValidEmail } from '../../utils/helpers';
import PageHeader from '../../components/ui/PageHeader';
import { ButtonLoader } from '../../components/ui/Loader';
import { etiquetaTipoViolencia } from '../../utils/validators';
import { esTelefonoValido, sanitizarTelefono } from '../../utils/mapearDatos';

export default function PerfilPage() {
  const navegar = useNavigate();
  const { usuario, refrescarSesion, logoutUsuario, sesion } = useAuth();

  const [formulario, setFormulario] = useState({
    nombre: usuario?.nombre || '',
    apellido: usuario?.apellido || '',
    email: usuario?.email || '',
    telefono: usuario?.telefono || '',
    ubicacion: usuario?.ubicacion || usuario?.ciudad || '',
    fecha_nacimiento: usuario?.fecha_nacimiento?.slice?.(0, 10) || '',
    claveTemporalNoPersistidaClienteUX: '',
  });
  const [mensaje, setMsg] = useState({ tipo: '', texto: '' });
  const [cargandoPerf, setCargandoPerf] = useState(false);
  const [misReportes, setMisRepo] = useState([]);
  const [cargaHistoricos, setCargaHistoricos] = useState(true);

  useEffect(() => {
    if (!usuario?.id_usuariaAV) return;
    (async () => {
      try {
        const res = await UserSvc.obtenerUsuariaPorId(usuario.id_usuariaAV);
        if (!res.success || !res.data) return;
        const u = res.data;
        AuthHelpers.sincronizarSesionUsuario(u);
        refrescarSesion();
        setFormulario((antes) => ({
          ...antes,
          nombre: u.nombre || '',
          apellido: u.apellido || '',
          email: u.email || sesion?.email || '',
          telefono: u.telefono || '',
          ubicacion: u.ubicacion || u.ciudad || '',
          fecha_nacimiento: u.fecha_nacimiento?.slice?.(0, 10) || '',
        }));
      } catch {
        setFormulario((antes) => ({
          ...antes,
          nombre: usuario?.nombre || '',
          apellido: usuario?.apellido || '',
          email: usuario?.email || sesion?.email || '',
          telefono: usuario?.telefono || '',
          ubicacion: usuario?.ubicacion || usuario?.ciudad || '',
          fecha_nacimiento: usuario?.fecha_nacimiento?.slice?.(0, 10) || '',
        }));
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario?.id_usuariaAV]);

  useEffect(() => {
    if (!usuario?.id_usuariaAV) return;
    (async () => {
      setCargaHistoricos(true);
      try {
        const res = await ReportSvc.listarReportes({ id_usuariaAV: usuario.id_usuariaAV });
        if (!res.success) throw new Error(res.message);
        setMisRepo((res.data || []).filter((r) => !r.esEmergencia && !r.es_emergencia));
      } catch {
        setMisRepo([]);
      } finally {
        setCargaHistoricos(false);
      }
    })();
  }, [usuario?.id_usuariaAV]);

  const guardarCambios = async (evtPrevent) => {
    evtPrevent.preventDefault();
    setMsg({ tipo: '', texto: '' });
    if (!formulario.nombre.trim()) {
      setMsg({ tipo: 'warning', texto: 'El nombre es obligatorio.' });
      return;
    }
    if (!isValidEmail(formulario.email)) {
      setMsg({ tipo: 'warning', texto: 'Ingresa un email válido.' });
      return;
    }
    const telLimpio = sanitizarTelefono(formulario.telefono);
    if (!esTelefonoValido(telLimpio)) {
      setMsg({
        tipo: 'warning',
        texto: 'El teléfono debe tener solo números (7 a 20 dígitos). No uses la contraseña aquí.',
      });
      return;
    }
    if (
      (formulario.claveTemporalNoPersistidaClienteUX || '').length > 0 &&
      telLimpio === formulario.claveTemporalNoPersistidaClienteUX.trim()
    ) {
      setMsg({ tipo: 'warning', texto: 'El teléfono no puede ser igual a la contraseña.' });
      return;
    }
    setCargandoPerf(true);

    const parciales = {
      nombre: formulario.nombre.trim(),
      apellido: formulario.apellido.trim(),
      email: formulario.email.trim(),
      telefono: telLimpio,
      ubicacion: formulario.ubicacion.trim(),
      ciudad: formulario.ubicacion.trim(),
      fecha_nacimiento: formulario.fecha_nacimiento,
    };
    if ((formulario.claveTemporalNoPersistidaClienteUX || '').length > 0) {
      if (formulario.claveTemporalNoPersistidaClienteUX.length < 6) {
        setMsg({ tipo: 'warning', texto: 'La contraseña nueva debe tener mínimo 6 caracteres.' });
        setCargandoPerf(false);
        return;
      }
      parciales.contraseña = formulario.claveTemporalNoPersistidaClienteUX;
    }

    try {
      const act = await UserSvc.actualizarPerfilUsuario(usuario.id_usuariaAV, parciales);
      if (!act.success) throw new Error(act.message);
      AuthHelpers.sincronizarSesionUsuario(act.data);
      refrescarSesion();
      setFormulario((f) => ({ ...f, claveTemporalNoPersistidaClienteUX: '' }));
      setMsg({ tipo: 'success', texto: act.message || 'Perfil actualizado correctamente.' });
    } catch (errObj) {
      const txt = errObj instanceof Error ? errObj.message : String(errObj?.message || errObj);
      setMsg({ tipo: 'danger', texto: txt });
    } finally {
      setCargandoPerf(false);
    }
  };

  const solicitarEliminacion = async () => {
    if (
      !window.confirm(
        'Esta acción eliminará tu cuenta en este entorno de prueba. ¿Deseas continuar?',
      )
    )
      return;
    try {
      const resElim = await UserSvc.eliminarCuentaUsuaria(usuario.id_usuariaAV);
      if (!resElim.success) throw new Error(resElim.message);
      await logoutUsuario();
      navegar('/');
    } catch {
      setMsg({ tipo: 'danger', texto: 'No se pudo eliminar la cuenta.' });
    }
  };

  const alertaClase =
    mensaje.tipo === 'success'
      ? 'alerta-exito'
      : mensaje.tipo === 'danger'
        ? 'alerta-error'
        : 'rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800';

  return (
    <div className="mx-auto max-w-4xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Tu espacio personal"
        titulo="Mi perfil"
        subtitulo="Actualiza tus datos de contacto y revisa un resumen de tus reportes registrados en la plataforma."
      />

      {mensaje.texto && (
        <div className={alertaClase} role="alert">
          {mensaje.texto}
        </div>
      )}

      <section className="card-elevada overflow-hidden">
        <div className="border-b border-violeta-100 bg-gradient-to-r from-violeta-50 to-white px-6 py-4">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-marca-oscuro to-violeta-600 text-2xl text-white">
              💜
            </span>
            <div>
              <h2 className="font-bold text-marca-oscuro">
                {sesion?.nombre || `${formulario.nombre} ${formulario.apellido}`.trim()}
              </h2>
              <p className="text-xs text-violeta-600">
                ID: {usuario?.id_usuariaAV}
                {usuario?.rol && (
                  <span className="ml-2 rounded-full bg-violeta-200 px-2 py-0.5 font-bold text-marca-oscuro">
                    {usuario.rol}
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>

        <form className="grid gap-4 p-6 sm:grid-cols-2 md:p-8" noValidate onSubmit={guardarCambios}>
          <div>
            <label className="label-campo" htmlFor="perfil-nombre">
              Nombre
            </label>
            <input
              id="perfil-nombre"
              className="input-campo"
              value={formulario.nombre}
              onChange={(e) => setFormulario({ ...formulario, nombre: e.target.value })}
            />
          </div>
          <div>
            <label className="label-campo" htmlFor="perfil-apellido">
              Apellido
            </label>
            <input
              id="perfil-apellido"
              className="input-campo"
              value={formulario.apellido}
              onChange={(e) => setFormulario({ ...formulario, apellido: e.target.value })}
            />
          </div>
          <div>
            <label className="label-campo" htmlFor="mail-perfil">
              Email
            </label>
            <input
              id="mail-perfil"
              type="email"
              autoComplete="email"
              className="input-campo"
              value={formulario.email}
              onChange={(e) => setFormulario({ ...formulario, email: e.target.value })}
            />
          </div>
          <div>
            <label className="label-campo" htmlFor="fecha-naci-perfil">
              Fecha de nacimiento
            </label>
            <input
              id="fecha-naci-perfil"
              type="date"
              className="input-campo"
              value={formulario.fecha_nacimiento}
              onChange={(e) => setFormulario({ ...formulario, fecha_nacimiento: e.target.value })}
            />
          </div>
          <div>
            <label className="label-campo" htmlFor="tel-perfil">
              Teléfono
            </label>
            <input
              id="tel-perfil"
              name="usuaria-telefono"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="Ej: 3001234567"
              className="input-campo"
              value={formulario.telefono}
              onChange={(e) => setFormulario({ ...formulario, telefono: e.target.value })}
            />
            <p className="mt-1 text-xs text-violeta-600">Solo números. No escribas tu contraseña aquí.</p>
          </div>
          <div className="sm:col-span-2">
            <label className="label-campo" htmlFor="ubicacion-perfil">
              Ubicación habitual
            </label>
            <textarea
              id="ubicacion-perfil"
              rows={3}
              autoComplete="street-address"
              className="input-campo"
              value={formulario.ubicacion}
              onChange={(e) => setFormulario({ ...formulario, ubicacion: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="label-campo" htmlFor="clave-nuevo-perfil">
              Contraseña nueva (opcional)
            </label>
            <input
              id="clave-nuevo-perfil"
              type="password"
              autoComplete="new-password"
              className="input-campo"
              value={formulario.claveTemporalNoPersistidaClienteUX}
              onChange={(e) =>
                setFormulario({ ...formulario, claveTemporalNoPersistidaClienteUX: e.target.value })
              }
            />
          </div>

          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:flex-wrap">
            <button className="btn-primario" type="submit" disabled={cargandoPerf}>
              {cargandoPerf ? <ButtonLoader texto="Guardando…" /> : 'Guardar cambios'}
            </button>
            <button
              type="button"
              className="btn-secundario"
              onClick={() => logoutUsuario()?.then(() => navegar('/'))}
            >
              Cerrar sesión
            </button>
            <button
              type="button"
              className="rounded-2xl border-2 border-red-200 bg-red-50 px-6 py-3 text-sm font-bold text-red-800 transition hover:border-red-300 hover:bg-red-100"
              onClick={solicitarEliminacion}
            >
              Eliminar cuenta
            </button>
          </div>
        </form>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-marca-oscuro">Historial de reportes</h2>
          <Link to="/reportes" className="text-sm font-bold text-violeta-600 hover:text-marca-oscuro">
            Ver todos →
          </Link>
        </div>

        {cargaHistoricos ? (
          <p className="text-sm text-violeta-600" aria-busy role="status">
            Cargando historial…
          </p>
        ) : misReportes.length === 0 ? (
          <div className="card-elevada py-10 text-center">
            <p className="font-medium text-marca-oscuro">Sin reportes aún</p>
            <p className="mt-2 text-sm text-violeta-700/70">
              Cuando registres un caso en Reportes, aparecerá aquí.
            </p>
            <Link to="/reportes" className="btn-primario mt-4 inline-flex text-sm">
              Ir a Reportes
            </Link>
          </div>
        ) : (
          <ul className="space-y-3">
            {[...misReportes].reverse().slice(0, 5).map((r) => {
              const id = r.id_reporteemeAV || r.id_reporteAVF || r.id;
              const tipo = r.tipoViolencia || r.tipo_violencia;
              return (
                <li
                  key={id}
                  className="card-elevada flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <span className="badge-estado bg-violeta-200 text-marca-oscuro">
                      {r.estado || 'Pendiente'}
                    </span>
                    <p className="mt-2 font-semibold text-marca-oscuro">
                      {etiquetaTipoViolencia(tipo)}
                    </p>
                    <p className="line-clamp-2 text-sm text-violeta-800/75">{r.descripcion}</p>
                  </div>
                  <p className="text-xs text-violeta-600 shrink-0">{r.ubicacion}</p>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
