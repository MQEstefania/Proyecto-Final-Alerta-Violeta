/**
 * Rutas centralizadas — públicas, privadas (dashboard) y admin
 */

import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../components/Layout/MainLayout';
import DashboardLayout from '../components/Layout/DashboardLayout';
import PrivateRoute from './PrivateRoute';
import AdminRoute from './AdminRoute';

const HomePage = lazy(() => import('../pages/Home/Home.jsx'));
const LoginPage = lazy(() => import('../pages/Login/Login.jsx'));
const RegisterPage = lazy(() => import('../pages/Register/Register.jsx'));
const NosotrasPage = lazy(() => import('../pages/Nosotras/Nosotras.jsx'));
const ServiciosPage = lazy(() => import('../pages/Servicios/Servicios.jsx'));
const ContactoPage = lazy(() => import('../pages/Contacto/Contacto.jsx'));
const DashboardPage = lazy(() => import('../pages/Dashboard/Dashboard.jsx'));
const ReportesPage = lazy(() => import('../pages/Reportes/Reportes.jsx'));
const EmergenciaPage = lazy(() => import('../pages/Emergencia/Emergencia.jsx'));
const ContactosPage = lazy(() => import('../pages/Contactos/Contactos.jsx'));
const ProfesionalesPage = lazy(() => import('../pages/Profesionales/Profesionales.jsx'));
const PerfilPage = lazy(() => import('../pages/Perfil/Perfil.jsx'));
const AdminPage = lazy(() => import('../pages/Admin/Admin.jsx'));
const ConfigPage = lazy(() => import('../pages/Configuracion/Configuracion.jsx'));
const RecursosPage = lazy(() => import('../pages/Recursos/Recursos.jsx'));
const ZonasSegurasPage = lazy(() => import('../pages/ZonasSeguras/ZonasSeguras.jsx'));
const ZonasInsegurasPage = lazy(() => import('../pages/ZonasInseguras/ZonasInseguras.jsx'));
const CitasPage = lazy(() => import('../pages/Citas/Citas.jsx'));
const ExplorarPage = lazy(() => import('../pages/Explorar/Explorar.jsx'));
const MapaPage = lazy(() => import('../pages/Mapa/Mapa.jsx'));

function LoaderGeneral() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-gradient-suave" aria-live="polite">
      <div className="text-center">
        <img
          src="/images/logo-alerta-violeta.png"
          alt=""
          className="mx-auto h-16 w-16 animate-pulse rounded-full object-cover ring-4 ring-violeta-200"
        />
        <div className="mx-auto mt-4 h-2 w-32 overflow-hidden rounded-full bg-violeta-100">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-gradient-to-r from-marca-oscuro to-violeta-500" />
        </div>
        <p className="mt-4 text-sm font-semibold text-marca-oscuro">Cargando Alerta Violeta…</p>
      </div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<LoaderGeneral />}>
        <Routes>
          {/* Rutas públicas con navbar clásico */}
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/nosotras" element={<NosotrasPage />} />
            <Route path="/servicios" element={<ServiciosPage />} />
            <Route path="/contacto" element={<ContactoPage />} />
            <Route path="/explorar" element={<ExplorarPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/registro" element={<RegisterPage />} />
          </Route>

          {/* Área autenticada con sidebar */}
          <Route element={<PrivateRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/reportes" element={<ReportesPage />} />
              <Route path="/emergencia" element={<EmergenciaPage />} />
              <Route path="/contactos" element={<ContactosPage />} />
              <Route path="/profesionales" element={<ProfesionalesPage />} />
              <Route path="/perfil" element={<PerfilPage />} />
              <Route path="/configuracion" element={<ConfigPage />} />
              <Route path="/recursos" element={<RecursosPage />} />
              <Route path="/zonas-seguras" element={<ZonasSegurasPage />} />
              <Route path="/zonas-inseguras" element={<ZonasInsegurasPage />} />
              <Route path="/mapa" element={<MapaPage />} />
              <Route path="/citas" element={<CitasPage />} />
              <Route path="/explorar" element={<ExplorarPage />} />

              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminPage />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
