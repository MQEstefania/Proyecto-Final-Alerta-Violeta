/**
 * Zonas seguras — lugares de apoyo y referencia
 */

import React, { useEffect, useState } from 'react';
import * as ZonaSvc from '../../services/zonaService';
import PageHeader from '../../components/ui/PageHeader';

export default function ZonasSegurasPage() {
  const [zonas, setZonas] = useState([]);
  const [ciudad, setCiudad] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargar() {
      setCargando(true);
      setError('');
      try {
        const res = await ZonaSvc.listarZonasSeguras(ciudad);
        setZonas(res.data || []);
      } catch (e) {
        setError(e.message);
        const { zonasSegurasMock } = await import('../../mocks/zonasMock');
        setZonas(zonasSegurasMock || []);
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, [ciudad]);

  const porCiudad = zonas.reduce((acc, z) => {
    const c = z.ciudad || 'Sin ciudad';
    acc[c] = (acc[c] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="mx-auto max-w-6xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Prevención"
        titulo="Zonas seguras"
        subtitulo="Organizaciones de apoyo, líneas de atención y centros de referencia en tu ciudad."
      >
        <input
          className="input-campo max-w-xs text-sm"
          placeholder="Filtrar por ciudad…"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
        />
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="kpi-card text-center">
          <p className="text-3xl font-extrabold text-marca-oscuro">{zonas.length}</p>
          <p className="text-xs font-semibold uppercase text-violeta-600">Lugares registrados</p>
        </div>
        {Object.entries(porCiudad)
          .slice(0, 2)
          .map(([c, n]) => (
            <div key={c} className="kpi-card text-center">
              <p className="text-3xl font-extrabold text-violeta-700">{n}</p>
              <p className="text-xs font-semibold uppercase text-violeta-600">{c}</p>
            </div>
          ))}
      </div>

      {cargando && (
        <p className="text-center text-sm font-medium text-violeta-600">Cargando zonas…</p>
      )}
      {error && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-800">
          Modo respaldo: {error}
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {zonas.map((z) => (
          <article key={z.id || z.id_zonaSeguraAVF} className="card-elevada group p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-lg">
              🛡️
            </div>
            <h2 className="font-bold text-marca-oscuro group-hover:text-violeta-700">
              {z.nombreLugar || z.nombre_lugar}
            </h2>
            <p className="mt-1 text-sm text-violeta-800/75">{z.direccion}</p>
            <p className="text-sm font-medium text-violeta-600">{z.ciudad}</p>
            {z.telefono && (
              <a
                href={`tel:${z.telefono}`}
                className="mt-3 inline-flex rounded-full bg-violeta-100 px-3 py-1 text-sm font-bold text-marca-oscuro transition hover:bg-violeta-200"
              >
                ☎ {z.telefono}
              </a>
            )}
            {z.descripcion && (
              <p className="mt-3 text-xs leading-relaxed text-violeta-700/70">{z.descripcion}</p>
            )}
          </article>
        ))}
      </div>

      {!cargando && zonas.length > 0 && (
        <section className="card-elevada overflow-hidden p-0">
          <div className="border-b border-violeta-100 px-6 py-3">
            <h2 className="font-bold text-marca-oscuro">Vista en tabla</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="tabla-marca">
              <thead>
                <tr>
                  <th>Lugar</th>
                  <th>Dirección</th>
                  <th>Ciudad</th>
                  <th>Teléfono</th>
                </tr>
              </thead>
              <tbody>
                {zonas.map((z) => (
                  <tr key={`t-${z.id || z.id_zonaSeguraAVF}`}>
                    <td className="font-medium">{z.nombreLugar || z.nombre_lugar}</td>
                    <td>{z.direccion}</td>
                    <td>{z.ciudad}</td>
                    <td>{z.telefono || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
