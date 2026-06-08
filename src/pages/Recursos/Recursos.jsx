/**
 * Recursos de apoyo — listado y CRUD admin
 */

import React, { useEffect, useState } from 'react';
import * as Resources from '../../services/resourceService';
import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/ui/PageHeader';
import MensajeBanner from '../../components/ui/MensajeBanner';

function vaciarFormRecur() {
  return { titulo: '', descripcion: '', link: '#' };
}

export default function RecursosPage() {
  const { usuario, esAdmin } = useAuth();
  const [coleccion, setColeccion] = useState([]);
  const [msg, setMsg] = useState('');
  const [formCrear, setFormCrear] = useState(vaciarFormRecur());
  const [idEdicion, setIdEdicion] = useState(null);
  const [formEdicion, setFormEdicion] = useState(vaciarFormRecur());
  const editando = idEdicion !== null;

  const idRecurso = (rec) => rec?.id_recursoAV ?? rec?.id;

  const recargar = async () => {
    try {
      const res = await Resources.listarRecursos();
      if (!res.success) throw new Error(res.message);
      setColeccion(res.data || []);
    } catch {
      setMsg('No se pudieron cargar los recursos.');
      setColeccion([]);
    }
  };

  useEffect(() => {
    void usuario?.id_usuariaAV;
    recargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const adminCrear = async (e) => {
    e.preventDefault();
    if (!formCrear.titulo.trim()) return;
    try {
      const res = await Resources.crearRecurso({
        titulo: formCrear.titulo,
        descripcion: formCrear.descripcion,
        link: formCrear.link?.trim() ? formCrear.link : '#',
      });
      if (!res?.success) throw new Error(res?.message || 'Error al crear');
      setFormCrear(vaciarFormRecur());
      recargar();
      setMsg(res.message || 'Recurso creado.');
    } catch (err) {
      setMsg(err?.message || 'Error al crear');
    }
  };

  const guardarEdicion = async () => {
    try {
      const res = await Resources.editarRecurso(idEdicion, formEdicion);
      if (!res?.success) throw new Error(res?.message || 'Error al guardar');
      setIdEdicion(null);
      setFormEdicion(vaciarFormRecur());
      recargar();
      setMsg(res.message || 'Recurso actualizado.');
    } catch (err) {
      setMsg(err?.message || 'Error');
    }
  };

  const eliminar = async (id) => {
    if (!window.confirm('¿Eliminar este recurso?')) return;
    try {
      const res = await Resources.eliminarRecurso(id);
      if (!res?.success) throw new Error(res?.message || 'Error al eliminar');
      recargar();
      setMsg(res.message || 'Recurso eliminado.');
    } catch (err) {
      setMsg(err?.message || 'Error');
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Material educativo"
        titulo="Recursos de apoyo"
        subtitulo="Enlaces y material psicológico, social, legal y educativo para tu proceso de cuidado y prevención."
      >
        {esAdmin && (
          <span className="rounded-full bg-gradient-to-r from-marca-oscuro to-violeta-600 px-4 py-1.5 text-xs font-bold text-white">
            Modo administrador
          </span>
        )}
      </PageHeader>

      <MensajeBanner mensaje={msg} tipo="info" onCerrar={() => setMsg('')} />

      {esAdmin && !editando && (
        <section className="card-elevada p-6 md:p-8">
          <h2 className="mb-4 text-lg font-bold text-marca-oscuro">Crear recurso (admin)</h2>
          <form className="grid gap-4 sm:grid-cols-2" onSubmit={adminCrear}>
            <div>
              <label className="label-campo" htmlFor="admin-recur-titu">
                Título
              </label>
              <input
                id="admin-recur-titu"
                className="input-campo"
                required
                value={formCrear.titulo}
                onChange={(e) => setFormCrear({ ...formCrear, titulo: e.target.value })}
              />
            </div>
            <div>
              <label className="label-campo" htmlFor="admin-rec-link">
                Enlace URL
              </label>
              <input
                id="admin-rec-link"
                type="url"
                placeholder="https://…"
                className="input-campo"
                value={formCrear.link === '#' ? '' : formCrear.link}
                onChange={(e) => setFormCrear({ ...formCrear, link: e.target.value || '#' })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label-campo" htmlFor="admin-rec-desc">
                Descripción
              </label>
              <textarea
                id="admin-rec-desc"
                className="input-campo"
                rows={3}
                value={formCrear.descripcion}
                onChange={(e) => setFormCrear({ ...formCrear, descripcion: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <button className="btn-primario" type="submit">
                Publicar recurso
              </button>
            </div>
          </form>
        </section>
      )}
      {esAdmin && editando && (
        <p className="text-xs text-violeta-700/80">
          Estás editando un recurso. Para evitar confusión, el formulario de creación se ocultó temporalmente.
        </p>
      )}

      <section className="grid gap-4 md:grid-cols-2">
        {coleccion.length === 0 ? (
          <p className="text-sm text-violeta-700/70 md:col-span-2">
            No hay recursos disponibles por el momento.
          </p>
        ) : (
          coleccion.map((rec) => {
            const id = idRecurso(rec);
            return (
            <article key={id} className="card-elevada flex flex-col gap-3 p-5">
              {idEdicion === id ? (
                <div className="space-y-3">
                  <div>
                    <label className="label-campo" htmlFor="recur-edit-titulo">
                      Título
                    </label>
                    <input
                      id="recur-edit-titulo"
                      className="input-campo"
                      value={formEdicion.titulo}
                      onChange={(e) => setFormEdicion({ ...formEdicion, titulo: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label-campo" htmlFor="recur-edit-desc">
                      Descripción
                    </label>
                    <textarea
                      id="recur-edit-desc"
                      className="input-campo"
                      rows={3}
                      value={formEdicion.descripcion || ''}
                      onChange={(e) => setFormEdicion({ ...formEdicion, descripcion: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label-campo" htmlFor="recur-edit-link">
                      Enlace URL
                    </label>
                    <input
                      id="recur-edit-link"
                      className="input-campo"
                      placeholder="https://…"
                      value={formEdicion.link || ''}
                      onChange={(e) => setFormEdicion({ ...formEdicion, link: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button type="button" className="btn-sm-exito" onClick={guardarEdicion}>
                      Guardar
                    </button>
                    <button type="button" className="btn-sm-outline" onClick={() => setIdEdicion(null)}>
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <span className="text-2xl">📚</span>
                  <h2 className="text-lg font-bold text-marca-oscuro">{rec.titulo || rec.nombre}</h2>
                  <p className="flex-1 text-sm leading-relaxed text-violeta-800/75">{rec.descripcion}</p>
                  <a
                    className="btn-secundario inline-flex text-sm"
                    href={(rec.enlace || rec.link)?.startsWith('http') ? rec.enlace || rec.link : '#'}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Abrir recurso →
                  </a>
                  {esAdmin && (
                    <div className="flex flex-wrap gap-2 border-t border-violeta-100 pt-3">
                      <button
                        type="button"
                        className="btn-sm-outline"
                        onClick={() => {
                          setIdEdicion(id);
                          setFormEdicion({
                            titulo: rec.titulo || rec.nombre || '',
                            descripcion: rec.descripcion,
                            link: rec.link || rec.enlace || '#',
                          });
                        }}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className="btn-sm-peligro"
                        onClick={() => eliminar(id)}
                      >
                        Eliminar
                      </button>
                    </div>
                  )}
                </>
              )}
            </article>
          );
          })
        )}
      </section>
    </div>
  );
}
