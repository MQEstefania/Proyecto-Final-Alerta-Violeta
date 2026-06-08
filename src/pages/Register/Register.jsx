/**
 * Registro de usuaria — formulario con identidad visual Alerta Violeta
 */

import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { isValidEmail } from '../../utils/helpers';
import * as UserSvc from '../../services/userService';
import AuthPageShell from '../../components/auth/AuthPageShell';
import { ButtonLoader } from '../../components/ui/Loader';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { usuario, refrescarSesion } = useAuth();

  const [formulario, setFormulario] = useState({
    nombre: '',
    apellido: '',
    fecha_nacimiento: '',
    email: '',
    contraseña: '',
    telefono: '',
    ubicacion: '',
  });
  const [campoErrores, setCampoErrores] = useState({});
  const [alertaTipo, setAlertaTipo] = useState('');
  const [mensajeGlobal, setMensajeGlobal] = useState('');
  const [cargando, setCargando] = useState(false);

  if (usuario) return <Navigate to="/dashboard" replace />;

  const actualizarCampo = (nombreCampo, valor) => {
    setFormulario((prev) => ({ ...prev, [nombreCampo]: valor }));
    setCampoErrores((pe) => ({ ...pe, [nombreCampo]: '' }));
    setAlertaTipo('');
    setMensajeGlobal('');
  };

  const validacionesLocalesPrevias = () => {
    const errores = {};
    if (!formulario.nombre.trim()) errores.nombre = 'El nombre es obligatorio';
    if (!formulario.apellido.trim()) errores.apellido = 'El apellido es obligatorio';
    if (!formulario.email.trim()) errores.email = 'El email es obligatorio';
    else if (!isValidEmail(formulario.email)) errores.email = 'Formato de email inválido';
    if (!formulario.contraseña) errores.contraseña = 'La contraseña es obligatoria';
    else if (formulario.contraseña.length < 6) errores.contraseña = 'Mínimo 6 caracteres';
    if (!formulario.fecha_nacimiento) errores.fecha_nacimiento = 'Indica tu fecha de nacimiento';
    if (!formulario.telefono.trim()) errores.telefono = 'El teléfono es obligatorio';
    if (!formulario.ubicacion.trim()) errores.ubicacion = 'Indica tu ciudad o región';
    return errores;
  };

  const crearCuenta = async (evt) => {
    evt.preventDefault();
    const err = validacionesLocalesPrevias();
    if (Object.keys(err).length > 0) {
      setCampoErrores(err);
      setAlertaTipo('danger');
      setMensajeGlobal('Revisa los campos marcados antes de continuar.');
      return;
    }
    setCargando(true);

    const payload = {
      nombre: `${formulario.nombre.trim()} ${formulario.apellido.trim()}`.trim(),
      fecha_nacimiento: formulario.fecha_nacimiento,
      email: formulario.email.trim(),
      contraseña: formulario.contraseña,
      telefono: formulario.telefono.trim(),
      ciudad: formulario.ubicacion.trim(),
    };

    try {
      const res = await UserSvc.registrarUsuaria(payload);
      if (!res.success) throw new Error(res.message || 'No se pudieron guardar tus datos');
      if (res.modoDemo) {
        throw new Error(
          res.message ||
            'El registro quedó solo en este navegador. Enciende el backend en el puerto 8080 y vuelve a registrarte.',
        );
      }
      setAlertaTipo('success');
      setMensajeGlobal(res.message || '¡Registro exitoso en la base de datos! Redirigiendo…');
      refrescarSesion();
      setTimeout(() => navigate('/dashboard'), 950);
    } catch (eObj) {
      const msg =
        typeof eObj === 'object' && eObj !== null && 'message' in eObj
          ? String(eObj.message)
          : eObj instanceof Error
            ? eObj.message
            : String(eObj);
      setAlertaTipo('danger');
      setMensajeGlobal(msg || 'Error al registrar');
    } finally {
      setCargando(false);
    }
  };

  const claseInput = (campo) =>
    `input-campo ${campoErrores[campo] ? 'input-campo-error' : ''}`;

  return (
    <AuthPageShell
      ancho="lg"
      titulo="Crear tu cuenta"
      subtitulo="Únete a Alerta Violeta como usuaria. Tus datos están alineados con el modelo UsuariaAV del proyecto académico."
    >
      {mensajeGlobal && (
        <div
          className={alertaTipo === 'success' ? 'alerta-exito mb-4' : 'alerta-error mb-4'}
          role="status"
        >
          {mensajeGlobal}
        </div>
      )}

      <form noValidate className="grid gap-4 sm:grid-cols-2" onSubmit={crearCuenta}>
        <div>
          <label className="label-campo" htmlFor="registro-nombre">
            Nombre
          </label>
          <input
            id="registro-nombre"
            className={claseInput('nombre')}
            value={formulario.nombre}
            onChange={(e) => actualizarCampo('nombre', e.target.value)}
          />
          {campoErrores.nombre && (
            <p className="mt-1 text-xs text-red-600">{campoErrores.nombre}</p>
          )}
        </div>

        <div>
          <label className="label-campo" htmlFor="registro-apellido">
            Apellido
          </label>
          <input
            id="registro-apellido"
            className={claseInput('apellido')}
            value={formulario.apellido}
            onChange={(e) => actualizarCampo('apellido', e.target.value)}
          />
          {campoErrores.apellido && (
            <p className="mt-1 text-xs text-red-600">{campoErrores.apellido}</p>
          )}
        </div>

        <div>
          <label className="label-campo" htmlFor="registro-fnac">
            Fecha de nacimiento
          </label>
          <input
            id="registro-fnac"
            type="date"
            className={claseInput('fecha_nacimiento')}
            value={formulario.fecha_nacimiento}
            onChange={(e) => actualizarCampo('fecha_nacimiento', e.target.value)}
          />
          {campoErrores.fecha_nacimiento && (
            <p className="mt-1 text-xs text-red-600">{campoErrores.fecha_nacimiento}</p>
          )}
        </div>

        <div>
          <label className="label-campo" htmlFor="registro-email">
            Email
          </label>
          <input
            id="registro-email"
            type="email"
            autoComplete="email"
            className={claseInput('email')}
            value={formulario.email}
            onChange={(e) => actualizarCampo('email', e.target.value)}
          />
          {campoErrores.email && (
            <p className="mt-1 text-xs text-red-600">{campoErrores.email}</p>
          )}
        </div>

        <div>
          <label className="label-campo" htmlFor="registro-pass">
            Contraseña
          </label>
          <input
            id="registro-pass"
            type="password"
            autoComplete="new-password"
            className={claseInput('contraseña')}
            value={formulario.contraseña}
            onChange={(e) => actualizarCampo('contraseña', e.target.value)}
          />
          {campoErrores.contraseña && (
            <p className="mt-1 text-xs text-red-600">{campoErrores.contraseña}</p>
          )}
        </div>

        <div>
          <label className="label-campo" htmlFor="registro-phone">
            Teléfono
          </label>
          <input
            id="registro-phone"
            type="tel"
            autoComplete="tel"
            className={claseInput('telefono')}
            value={formulario.telefono}
            onChange={(e) => actualizarCampo('telefono', e.target.value)}
          />
          {campoErrores.telefono && (
            <p className="mt-1 text-xs text-red-600">{campoErrores.telefono}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="label-campo" htmlFor="registro-region">
            Ubicación (ciudad o región)
          </label>
          <input
            id="registro-region"
            placeholder="Ej. Medellín, zona universitaria"
            className={claseInput('ubicacion')}
            value={formulario.ubicacion}
            onChange={(e) => actualizarCampo('ubicacion', e.target.value)}
          />
          {campoErrores.ubicacion && (
            <p className="mt-1 text-xs text-red-600">{campoErrores.ubicacion}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <button className="btn-primario w-full" disabled={cargando} type="submit">
            {cargando ? (
              <ButtonLoader texto="Creando cuenta…" />
            ) : (
              'Crear cuenta'
            )}
          </button>
          <p className="mt-4 text-center text-sm text-violeta-800/75">
            ¿Ya tienes cuenta?{' '}
            <Link
              to="/login"
              className="font-bold text-marca-oscuro underline decoration-violeta-300 underline-offset-2 hover:text-violeta-600"
            >
              Iniciar sesión
            </Link>
          </p>
        </div>
      </form>
    </AuthPageShell>
  );
}
