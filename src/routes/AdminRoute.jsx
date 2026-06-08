/**
 * Solo administradoras
 */

import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminRoute() {
  const { esAdmin } = useAuth();

  if (!esAdmin) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
