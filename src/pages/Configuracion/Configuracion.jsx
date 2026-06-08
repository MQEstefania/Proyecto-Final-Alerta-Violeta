/**
 * Preferencias de la aplicación
 */

import React, { useEffect, useState } from 'react';
import { useToast } from '../../context/ToastContext';
import * as storage from '../../services/storageService';
import { KEY_PREFERENCIAS } from '../../utils/constants';
import PageHeader from '../../components/ui/PageHeader';

export default function ConfiguracionPage() {
  const toast = useToast();
  const prefsIniciales = storage.get(KEY_PREFERENCIAS, {});

  const [preferencias, setPref] = useState({
    altoContraste: !!prefsIniciales.altoContraste,
    idiomaInterfaz: prefsIniciales.idiomaInterfaz || 'es',
    notificarSimulos: prefsIniciales.notificarSimulosClaseUx !== false,
  });

  useEffect(() => {
    aplicarTema(preferencias);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const aplicarTema = (prefObj) => {
    if (prefObj.altoContraste) document.body.classList.add('theme-alto-contraste');
    else document.body.classList.remove('theme-alto-contraste');
    storage.save(KEY_PREFERENCIAS, prefObj);
  };

  const guardar = () => {
    aplicarTema(preferencias);
    toast.exito('Preferencias guardadas correctamente.');
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Personalización"
        titulo="Configuración"
        subtitulo="Ajusta la experiencia de la plataforma según tus necesidades de accesibilidad y preferencias."
      />

      <section className="card-elevada space-y-6 p-6 md:p-8">
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-violeta-600">
            Accesibilidad
          </h2>
          <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-violeta-100 bg-violeta-50/50 p-4 transition hover:border-violeta-300">
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 rounded border-violeta-300 text-marca-oscuro focus:ring-violeta-400"
              checked={preferencias.altoContraste}
              onChange={(e) => setPref({ ...preferencias, altoContraste: e.target.checked })}
            />
            <div>
              <span className="font-semibold text-marca-oscuro">Alto contraste</span>
              <p className="mt-1 text-sm text-violeta-700/70">
                Activa un tema con mayor contraste para mejorar la legibilidad.
              </p>
            </div>
          </label>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-violeta-600">Idioma</h2>
          <label className="label-campo" htmlFor="idioma-select">
            Idioma de la interfaz
          </label>
          <select
            id="idioma-select"
            className="input-campo max-w-xs"
            value={preferencias.idiomaInterfaz}
            onChange={(e) => setPref({ ...preferencias, idiomaInterfaz: e.target.value })}
          >
            <option value="es">Español</option>
            <option value="en">English (parcial)</option>
          </select>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-violeta-600">
            Notificaciones
          </h2>
          <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-violeta-100 p-4 transition hover:border-violeta-300">
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 rounded border-violeta-300 text-marca-oscuro focus:ring-violeta-400"
              checked={preferencias.notificarSimulos}
              onChange={(e) => setPref({ ...preferencias, notificarSimulos: e.target.checked })}
            />
            <div>
              <span className="font-semibold text-marca-oscuro">Alertas en pantalla</span>
              <p className="mt-1 text-sm text-violeta-700/70">
                Muestra mensajes de confirmación al realizar acciones importantes.
              </p>
            </div>
          </label>
        </div>

        <button type="button" className="btn-primario w-full sm:w-auto" onClick={guardar}>
          Guardar preferencias
        </button>
      </section>
    </div>
  );
}
