/**
 * Dashboard analítico con Recharts.
 * Consume /analytics/resumen.json generado por Python.
 */

import React, { useEffect, useState } from 'react';
import { PageLoader } from '../ui/Loader';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  ReferenceArea,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const COLORES = ['#4C2882', '#9333EA', '#D946EF', '#A78BFA', '#7B2D8E', '#E9D5FF'];
const DESCRIPCIONES_EDAD = {
  'Infancia (0–11)':
    'Violencia ejercida principalmente en entornos familiares o de cuidado.',
  'Adolescencia (12–17)':
    'Transición de vulnerabilidad; inicio de noviazgo y dinámicas escolares.',
  'Juventud (18–28)':
    'Límite legal de la Ley de Juventud en Colombia (Ley 1622 de 2013). Alta prevalencia estadística de VBG.',
  'Adultez (29–59)':
    'Violencia de pareja, violencia económica y entornos laborales.',
  'Persona Mayor (60+)':
    'VBG interseccionada con envejecimiento, abandono y violencia intrafamiliar.',
};

function objetoAArray(objeto = {}) {
  return Object.entries(objeto).map(([nombre, valor]) => ({
    nombre: String(nombre),
    valor: Number(valor),
  }));
}

function normalizarHorarios(horarios = []) {
  return horarios
    .map((h) => ({ ...h, hora: Number(h.nombre), valor: Number(h.valor) }))
    .filter((h) => Number.isFinite(h.hora))
    .sort((a, b) => a.hora - b.hora);
}

export default function GraficasDashboard() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cargar() {
      try {
        const resp = await fetch('/analytics/resumen.json');
        const json = await resp.json();
        setDatos(json);
      } catch (e) {
        setError('No se pudo cargar la analítica. Ejecuta analytics/generar_graficas.py');
      } finally {
        setCargando(false);
      }
    }
    cargar();
  }, []);

  if (cargando) return <PageLoader mensaje="Cargando analítica…" />;

  if (error || !datos?.graficas) {
    return <p className="text-center text-violeta-900/70">{error || 'Sin datos analíticos'}</p>;
  }

  const { graficas, estadisticas } = datos;
  const tipos = objetoAArray(graficas.tipos_violencia);
  const edades = objetoAArray(graficas.edades);
  const horarios = normalizarHorarios(objetoAArray(graficas.horarios_emergencias));
  const zonas = objetoAArray(graficas.zonas_inseguras);
  const citas = objetoAArray(graficas.citas_por_profesional);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { etiqueta: 'Registros', valor: estadisticas?.total_registros ?? 0 },
          { etiqueta: 'Edad promedio', valor: estadisticas?.edad_promedio ?? 0 },
          { etiqueta: 'Emergencias', valor: estadisticas?.emergencias ?? 0 },
          { etiqueta: 'Tipo frecuente', valor: estadisticas?.tipo_mas_frecuente ?? '—' },
        ].map((kpi) => (
          <div
            key={kpi.etiqueta}
            className="rounded-2xl border border-violeta-100 bg-white/80 p-4 shadow-glass backdrop-blur-sm"
          >
            <p className="text-sm text-violeta-700/80">{kpi.etiqueta}</p>
            <p className="text-2xl font-bold text-violeta-900">{kpi.valor}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TarjetaGrafica titulo="1. Tipos de violencia">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={tipos}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7ddfb" />
              <XAxis dataKey="nombre" tick={{ fontSize: 11 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="valor" radius={[8, 8, 0, 0]}>
                {tipos.map((_, i) => (
                  <Cell key={i} fill={COLORES[i % COLORES.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </TarjetaGrafica>

        <TarjetaGrafica titulo="2. Edades de usuarias">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={edades} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e7ddfb" />
              <XAxis type="number" />
              <YAxis dataKey="nombre" type="category" width={90} tick={{ fontSize: 10 }} />
              <Tooltip
                formatter={(valor, _name, props) => [valor, 'Casos']}
                labelFormatter={(label) =>
                  DESCRIPCIONES_EDAD[label]
                    ? `${label} — ${DESCRIPCIONES_EDAD[label]}`
                    : label
                }
              />
              <Bar dataKey="valor" fill="#a98fe0" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </TarjetaGrafica>

        <TarjetaGrafica titulo="3. Horarios de emergencias">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={horarios}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e7ddfb" />
              <ReferenceArea x1={22} x2={24} fill="#ef4444" fillOpacity={0.08} />
              <XAxis dataKey="hora" tickFormatter={(h) => `${h}:00`} />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="valor"
                stroke="#7c52b8"
                strokeWidth={3}
                dot={({ cx, cy, payload }) => {
                  const peligroso = Number(payload?.hora) >= 22;
                  return (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={4}
                      fill={peligroso ? '#ef4444' : '#7c52b8'}
                      stroke={peligroso ? '#991b1b' : '#ffffff'}
                      strokeWidth={2}
                    />
                  );
                }}
              />
            </LineChart>
          </ResponsiveContainer>
          <p className="mt-2 text-xs text-violeta-700/80">
            Se resalta como franja de mayor riesgo lo ocurrido <b>después de las 10:00 p.m.</b> (22:00+).
          </p>
        </TarjetaGrafica>

        <TarjetaGrafica titulo="4. Zonas inseguras">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={zonas} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e7ddfb" />
              <XAxis type="number" />
              <YAxis dataKey="nombre" type="category" width={100} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="valor" fill="#3b1f62" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </TarjetaGrafica>

        <TarjetaGrafica titulo="5. Citas por profesional" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={citas} dataKey="valor" nameKey="nombre" cx="50%" cy="50%" outerRadius={100} label>
                {citas.map((_, i) => (
                  <Cell key={i} fill={COLORES[i % COLORES.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </TarjetaGrafica>
      </div>
    </div>
  );
}

function TarjetaGrafica({ titulo, children, className = '' }) {
  return (
    <section
      className={`rounded-2xl border border-violeta-100 bg-white/90 p-4 shadow-suave backdrop-blur-sm animate-slide-up ${className}`}
    >
      <h3 className="mb-3 text-lg font-semibold text-violeta-900">{titulo}</h3>
      {children}
    </section>
  );
}
