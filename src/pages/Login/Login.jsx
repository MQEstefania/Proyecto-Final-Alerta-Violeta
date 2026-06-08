/**
 * Inicio de sesión — multi-rol con identidad visual Alerta Violeta
 */

import React, { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { isValidEmail } from '../../utils/helpers';
import { ButtonLoader } from '../../components/ui/Loader';
import AuthPageShell from '../../components/auth/AuthPageShell';

const TIPOS_USUARIO = [
  { valor: 'USUARIA', etiqueta: 'Usuaria' },
  { valor: 'PROFESIONAL', etiqueta: 'Profesional' },
  { valor: 'ADMINISTRADOR', etiqueta: 'Administrador' },
];

export default function LoginPage() {
  const { estaAutenticada, loginUsuario } = useAuth();
  const toast = useToast();
  const navegar = useNavigate();
  const ubicacionPrev = useLocation();

  const [email, setEmail] = useState('');
  const [contraseña, setContraseña] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('USUARIA');
  const [alertaTipo, setAlertaTipo] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [loading, setLoading] = useState(false);

  if (estaAutenticada) {
    return <Navigate to="/dashboard" replace />;
  }

  const enviarLogin = async (e) => {
    e.preventDefault();
    if (!email.trim() || !isValidEmail(email)) {
      setAlertaTipo('danger');
      setMensaje('Ingresa un email válido.');
      return;
    }
    if (!contraseña) {
      setAlertaTipo('danger');
      setMensaje('La contraseña es obligatoria.');
      return;
    }

    setLoading(true);
    setAlertaTipo('');
    setMensaje('');

    try {
      const res = await loginUsuario(email.trim(), contraseña, tipoUsuario);
      if (!res.success) throw new Error(res.message);

      toast.exito(res.message || '¡Bienvenida a Alerta Violeta!');
      const destino = ubicacionPrev.state?.from?.pathname || '/dashboard';
      navegar(destino);
    } catch (err) {
      toast.error(err.message || 'Credenciales incorrectas');
      setAlertaTipo('danger');
      setMensaje(err.message || 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPageShell
      titulo="Iniciar sesión"
      subtitulo="Accede a tu espacio seguro. Demo: maria@gmail.com o admin@alertavioleta.edu · clave Alerta123"
    >
      {alertaTipo && <div className="alerta-error mb-4" role="alert">{mensaje}</div>}

      <form onSubmit={enviarLogin} noValidate className="space-y-5">
        <div>
          <span className="label-campo">Tipo de usuario</span>
          <div className="flex flex-wrap gap-2">
            {TIPOS_USUARIO.map((t) => (
              <button
                key={t.valor}
                type="button"
                className={tipoUsuario === t.valor ? 'chip-tipo chip-tipo-activo' : 'chip-tipo'}
                onClick={() => setTipoUsuario(t.valor)}
              >
                {t.etiqueta}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label-campo" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            type="email"
            className="input-campo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.com"
            required
          />
        </div>

        <div>
          <label className="label-campo" htmlFor="login-clave">
            Contraseña
          </label>
          <input
            id="login-clave"
            type="password"
            className="input-campo"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        <button className="btn-primario w-full" disabled={loading} type="submit">
          {loading ? <ButtonLoader texto="Ingresando…" /> : 'Ingresar'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-violeta-800/75">
        ¿No tienes cuenta?{' '}
        <Link
          to="/registro"
          className="font-bold text-marca-oscuro underline decoration-violeta-300 underline-offset-2 transition hover:text-violeta-600"
        >
          Regístrate como usuaria
        </Link>
      </p>
    </AuthPageShell>
  );
}
