/**
 * Contactos de confianza — CRUD con identidad Alerta Violeta
 */

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import * as Contacts from '../../services/contactService';
import { useAuth } from '../../context/AuthContext';
import PageHeader from '../../components/ui/PageHeader';
import MensajeBanner from '../../components/ui/MensajeBanner';

const vacioContacto = () => ({ nombre: '', telefono: '', relacion: '' });

export default function ContactosPage() {
  const { usuario } = useAuth();
  const [listaActual, setListaActual] = useState([]);
  const [carga, setCarga] = useState(false);
  const [msg, setMsg] = useState('');
  const [formNuevo, setFormNuevo] = useState(vacioContacto());
  const [idEditing, setEditing] = useState(null);
  const [formTmp, setFormTmp] = useState(null);

  const recargar = async () => {
    setCarga(true);
    try {
      const r = await Contacts.listarContactosPorUsuaria(usuario.id_usuariaAV);
      if (!r.success) throw new Error(r.message);
      setListaActual(r.data || []);
    } catch (e) {
      setMsg(e.message || String(e));
    } finally {
      setCarga(false);
    }
  };

  useEffect(() => {
    recargar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const alta = async (evtSubmit) => {
    evtSubmit.preventDefault();
    setMsg('');
    if (!formNuevo.nombre.trim() || !formNuevo.telefono.trim()) {
      setMsg('Nombre y teléfono son obligatorios.');
      return;
    }
    try {
      const altaResp = await Contacts.crearContacto({
        ...formNuevo,
        nombre: formNuevo.nombre.trim(),
        telefono: formNuevo.telefono.trim(),
        relacion: formNuevo.relacion.trim(),
        id_usuariaAV: usuario.id_usuariaAV,
      });
      if (!altaResp.success) throw new Error(altaResp.message);
      setMsg(altaResp.message || 'Contacto agregado correctamente.');
      setFormNuevo(vacioContacto());
      recargar();
    } catch (eee) {
      setMsg(String(eee.message || eee));
    }
  };

  const idContacto = (c) => c.id_contactoAV ?? c.id;

  const iniciarEdit = (fil) => {
    setEditing(idContacto(fil));
    setFormTmp({
      nombre: fil.nombre || '',
      telefono: fil.telefono || '',
      relacion: fil.relacion || '',
    });
    setMsg('');
  };

  const guardarPut = async (id_contactoAV) => {
    try {
      const res = await Contacts.editarContacto(id_contactoAV, formTmp);
      if (!res.success) throw new Error(res.message);
      setEditing(null);
      setFormTmp(null);
      recargar();
      setMsg('Contacto actualizado.');
    } catch (eeee) {
      setMsg(String(eeee.message || eeee));
    }
  };

  const eliminarCliente = async (idContactoVal) => {
    if (!window.confirm('¿Eliminar este contacto?')) return;
    try {
      const res = await Contacts.eliminarContacto(idContactoVal);
      if (!res?.success) throw new Error(res?.message || 'No se pudo eliminar');
      setMsg('Contacto eliminado.');
      recargar();
    } catch (eErr) {
      setMsg(eErr?.message || String(eErr));
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 animate-fade-in">
      <PageHeader
        badge="Red de apoyo"
        titulo="Contactos de confianza"
        subtitulo="Personas cercanas que pueden ser notificadas en situaciones de emergencia. Gestiona nombre, teléfono y relación."
      >
        <Link to="/emergencia" className="btn-emergencia text-sm">
          🚨 Emergencia
        </Link>
      </PageHeader>

      <MensajeBanner mensaje={msg} tipo="info" onCerrar={() => setMsg('')} />

      <section className="card-elevada p-6 md:p-8">
        <h2 className="mb-4 text-lg font-bold text-marca-oscuro">Agregar contacto</h2>
        <form className="grid gap-4 sm:grid-cols-3" noValidate onSubmit={alta}>
          <div>
            <label htmlFor="cont-nombre" className="label-campo">
              Nombre
            </label>
            <input
              id="cont-nombre"
              className="input-campo"
              value={formNuevo.nombre}
              onChange={(v) => setFormNuevo({ ...formNuevo, nombre: v.target.value })}
            />
          </div>
          <div>
            <label htmlFor="cont-tel" className="label-campo">
              Teléfono
            </label>
            <input
              id="cont-tel"
              type="tel"
              className="input-campo"
              value={formNuevo.telefono}
              onChange={(vv) => setFormNuevo({ ...formNuevo, telefono: vv.target.value })}
            />
          </div>
          <div>
            <label htmlFor="cont-relacion" className="label-campo">
              Relación
            </label>
            <input
              id="cont-relacion"
              placeholder="Familia, amiga, vecina…"
              className="input-campo"
              value={formNuevo.relacion}
              onChange={(eve) => setFormNuevo({ ...formNuevo, relacion: eve.target.value })}
            />
          </div>
          <div className="sm:col-span-3">
            <button className="btn-primario" type="submit">
              Guardar contacto
            </button>
          </div>
        </form>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-marca-oscuro">
          Mis contactos {carga ? '(cargando…)' : `(${listaActual.length})`}
        </h2>
        {listaActual.length === 0 && !carga ? (
          <div className="card-elevada py-12 text-center">
            <p className="font-medium text-marca-oscuro">Sin contactos registrados</p>
            <p className="mt-2 text-sm text-violeta-700/70">
              Agrega al menos una persona de confianza para el botón de emergencia.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {listaActual.map((c) => {
              const idC = idContacto(c);
              return (
              <article key={idC} className="card-elevada p-5">
                {idEditing === idC ? (
                  <div className="space-y-3">
                    <div>
                      <label className="label-campo">Nombre completo</label>
                      <input
                        className="input-campo"
                        value={formTmp.nombre || ''}
                        onChange={(e) => setFormTmp({ ...formTmp, nombre: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="label-campo">Teléfono</label>
                      <input
                        type="tel"
                        className="input-campo"
                        value={formTmp.telefono || ''}
                        onChange={(e) => setFormTmp({ ...formTmp, telefono: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="label-campo">Relación</label>
                      <input
                        className="input-campo"
                        placeholder="Familia, amiga, vecina…"
                        value={formTmp.relacion || ''}
                        onChange={(e) => setFormTmp({ ...formTmp, relacion: e.target.value })}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" className="btn-sm-exito" onClick={() => guardarPut(idC)}>
                        Guardar
                      </button>
                      <button
                        type="button"
                        className="btn-sm-outline"
                        onClick={() => {
                          setEditing(null);
                          setFormTmp(null);
                        }}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-lg font-bold text-marca-oscuro">{c.nombre}</h3>
                    <a href={`tel:${c.telefono}`} className="mt-1 inline-block text-sm font-semibold text-violeta-600">
                      ☎ {c.telefono}
                    </a>
                    <p className="mt-1 text-sm text-violeta-700/70">{c.relacion || 'Sin relación indicada'}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button type="button" className="btn-sm-outline" onClick={() => iniciarEdit(c)}>
                        Editar
                      </button>
                      <button type="button" className="btn-sm-peligro" onClick={() => eliminarCliente(idC)}>
                        Eliminar
                      </button>
                    </div>
                  </>
                )}
              </article>
            );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
