/**
 * Emergencia — botón de pánico con identidad Alerta Violeta
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Emergency from '../../services/emergencyService';
import * as ContactsSvc from '../../services/contactService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/ui/Modal';
import PageHeader from '../../components/ui/PageHeader';
import { ButtonLoader } from '../../components/ui/Loader';

export default function EmergenciaPage() {
  const { sesion } = useAuth();
  const toast = useToast();

  const [contactos, setContactos] = useState([]);
  const [ubicacion, setUbicacion] = useState('');
  const [modalConfirmar, setModalConfirmar] = useState(false);
  const [modalResultado, setModalResultado] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    ContactsSvc.listarContactosPorUsuaria()
      .then((d) => setContactos(d.success ? d.data || [] : []))
      .catch(() => setContactos([]));
  }, []);

  const activar = async () => {
    setModalConfirmar(false);
    setCargando(true);
    try {
      const ack = await Emergency.enviarAlertaEmergenciaSimulada({ ubicacion });
      setResultado(ack);
      toast.exito('Emergencia registrada. Estás en nuestras prioridades de atención.');
      setModalResultado(true);
    } catch (e) {
      toast.error(e.message || 'No se pudo registrar la emergencia');
    } finally {
      setCargando(false);
    }
  };

  return (
    <>
      <section className="mx-auto max-w-2xl space-y-6 animate-fade-in">
        <PageHeader
          badge="Prioridad crítica"
          titulo="Botón de emergencia"
          subtitulo="Al activar se registra una alerta con urgencia crítica en el sistema y se simula la notificación a tus contactos de confianza."
        />

        {/* Aviso línea 123 */}
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-red-200 bg-gradient-to-br from-red-50 via-white to-red-50/80 p-6 shadow-card">
          <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-red-200/40 blur-2xl" />
          <div className="relative flex flex-col items-center text-center sm:flex-row sm:text-left sm:gap-6">
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-red-800 text-4xl text-white shadow-lg animate-pulse-soft">
              🚨
            </span>
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-red-800">
                Si estás en peligro inmediato
              </p>
              <p className="mt-2 text-sm leading-relaxed text-red-900/80">
                Llama a la <strong>Línea 123 Mujer</strong> marcando{' '}
                <a href="tel:123" className="text-2xl font-black text-red-700 underline">
                  123
                </a>{' '}
                (24/7). Este botón complementa, no reemplaza, la atención institucional.
              </p>
            </div>
          </div>
        </div>

        <div className="card-elevada p-5">
          <label className="label-campo" htmlFor="ubicacion-emerg">
            Ubicación aproximada (opcional)
          </label>
          <input
            id="ubicacion-emerg"
            className="input-campo"
            placeholder="Barrio, dirección o referencia"
            value={ubicacion}
            onChange={(e) => setUbicacion(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="group relative w-full overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-red-600 via-red-700 to-rose-800 py-6 text-lg font-extrabold text-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-cardHover disabled:opacity-60"
          onClick={() => setModalConfirmar(true)}
          disabled={cargando}
        >
          <span className="absolute inset-0 bg-white/10 opacity-0 transition group-hover:opacity-100" />
          <span className="relative">
            {cargando ? <ButtonLoader texto="Registrando alerta…" /> : '🚨 ACTIVAR EMERGENCIA'}
          </span>
        </button>

        <article className="card-elevada p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-marca-oscuro">
              Contactos de confianza
            </h2>
            <Link
              to="/contactos"
              className="text-xs font-bold text-violeta-600 transition hover:text-marca-oscuro"
            >
              Gestionar →
            </Link>
          </div>
          {contactos.length === 0 ? (
            <p className="mt-3 text-sm text-violeta-700/70">
              Aún no tienes contactos.{' '}
              <Link to="/contactos" className="font-semibold text-marca-oscuro underline">
                Agrégalos aquí
              </Link>{' '}
              para que puedan ser notificados en una emergencia simulada.
            </p>
          ) : (
            <ul className="mt-4 space-y-2">
              {contactos.map((c) => (
                <li
                  key={c.id || c.id_contactoAVF}
                  className="flex items-center justify-between rounded-xl border border-violeta-100 bg-violeta-50/80 px-4 py-3 transition hover:border-violeta-300 hover:bg-violeta-50"
                >
                  <span className="font-semibold text-marca-oscuro">
                    {c.nombreCompleto || c.nombre}
                  </span>
                  <a
                    href={`tel:${c.telefono}`}
                    className="rounded-full bg-white px-3 py-1 text-sm font-bold text-violeta-700 shadow-sm transition hover:bg-violeta-100"
                  >
                    {c.telefono}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </article>
      </section>

      <Modal
        abierto={modalConfirmar}
        onCerrar={() => setModalConfirmar(false)}
        titulo="¿Activar emergencia?"
        variante="emergencia"
        pie={
          <div className="flex flex-wrap justify-end gap-3">
            <button type="button" className="btn-secundario" onClick={() => setModalConfirmar(false)}>
              Cancelar
            </button>
            <button type="button" className="btn-emergencia" onClick={activar}>
              Sí, activar ahora
            </button>
          </div>
        }
      >
        <p className="text-sm leading-relaxed text-violeta-800">
          Hola <strong className="text-marca-oscuro">{sesion?.nombre}</strong>, se registrará una
          alerta inmediata con urgencia crítica. En el entorno académico esta acción es simulada; en
          producción conectaría con líneas oficiales de apoyo.
        </p>
      </Modal>

      <Modal
        abierto={modalResultado}
        onCerrar={() => setModalResultado(false)}
        titulo="Alerta registrada"
        pie={
          <button type="button" className="btn-primario w-full sm:w-auto" onClick={() => setModalResultado(false)}>
            Entendido
          </button>
        }
      >
        <div className="space-y-3 text-sm">
          <p className="alerta-exito">
            ✓ {resultado?.message || 'Tu emergencia fue registrada correctamente.'}
          </p>
          {resultado?.data?.mensajeSimulado && (
            <p className="text-violeta-800/80">{resultado.data.mensajeSimulado}</p>
          )}
          <p className="rounded-xl border border-violeta-100 bg-violeta-50 p-4 font-semibold text-marca-oscuro">
            Línea 123 Mujer:{' '}
            <a href="tel:123" className="text-violeta-600 underline">
              123
            </a>
          </p>
        </div>
      </Modal>
    </>
  );
}
