import React from 'react';
import MotorcycleSelector from '../components/motorcycle/MotorcycleSelector';
import MotorcycleViewer from '../components/motorcycle/MotorcycleViewer';

export default function MotorcycleExplorer() {
  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
          Estudio Interactivo 2D / 3D
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          Explorador Agusta Bravo 1000 RR y Multimarca
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
          Gira la perspectiva, haz zoom, explora el blueprint técnico o activa la escena 3D modular. Selecciona cualquiera de las 18 zonas para ver repuestos compatibles.
        </p>
      </div>

      <MotorcycleSelector />
      <div className="mt-6">
        <MotorcycleViewer />
      </div>
    </div>
  );
}
