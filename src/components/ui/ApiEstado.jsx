/**
 * Indicador de conexión con el backend Spring Boot
 */

import React, { useEffect, useState } from 'react';
import apiClient from '../../services/apiClient';
import { USAR_API_REAL } from '../../utils/constants';
import { esErrorDeRed } from '../../services/apiHelper';

export default function ApiEstado() {
  const [estado, setEstado] = useState('comprobando');

  useEffect(() => {
    if (!USAR_API_REAL) {
      setEstado('local');
      return;
    }
    let activo = true;
    apiClient
      .get('/health', { timeout: 4000 })
      .then(() => {
        if (activo) setEstado('online');
      })
      .catch((e) => {
        if (activo) setEstado(esErrorDeRed(e) ? 'offline' : 'error');
      });
    return () => {
      activo = false;
    };
  }, []);

  const config = {
    comprobando: {
      texto: 'Comprobando API…',
      clase: 'bg-violeta-100 text-violeta-800 border-violeta-200',
      punto: 'bg-violeta-400 animate-pulse',
    },
    online: {
      texto: 'Backend conectado',
      clase: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      punto: 'bg-emerald-500',
    },
    offline: {
      texto: 'Backend no disponible · datos locales',
      clase: 'bg-amber-50 text-amber-900 border-amber-200',
      punto: 'bg-amber-500',
    },
    local: {
      texto: 'Modo demo (LocalStorage)',
      clase: 'bg-violeta-50 text-marca-oscuro border-violeta-200',
      punto: 'bg-violeta-500',
    },
    error: {
      texto: 'API con errores',
      clase: 'bg-red-50 text-red-800 border-red-200',
      punto: 'bg-red-500',
    },
  };

  const c = config[estado] || config.comprobando;

  return (
    <span
      className={`hidden items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold md:inline-flex ${c.clase}`}
      title="Estado del servidor Spring Boot en localhost:8080"
    >
      <span className={`h-2 w-2 rounded-full ${c.punto}`} />
      {c.texto}
    </span>
  );
}
