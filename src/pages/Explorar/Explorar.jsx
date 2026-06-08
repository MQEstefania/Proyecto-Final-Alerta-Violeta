/**
 * Página dedicada Explorar — hub de navegación
 */

import React from 'react';
import SeccionExplorar from '../../components/home/SeccionExplorar';
import BotonVolverInicio from '../../components/ui/BotonVolverInicio';
import PageHeader from '../../components/ui/PageHeader';

export default function ExplorarPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 py-4 animate-fade-in">
      <BotonVolverInicio />
      <PageHeader
        badge="Navegación"
        titulo="Explorar Alerta Violeta"
        subtitulo="Accede a todos los módulos de la plataforma desde un solo lugar. Cada espacio está pensado para acompañarte con claridad y respeto."
      />
      <div className="rounded-[2rem] border border-violeta-100 bg-gradient-to-b from-white to-violeta-50/60 p-6 shadow-suave md:p-10">
        <SeccionExplorar ocultarEncabezado />
      </div>
    </div>
  );
}
