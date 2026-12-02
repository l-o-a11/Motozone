import React, { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Eye,
  EyeOff,
  FlipHorizontal,
  Box,
  Layers,
  Image as ImageIcon,
} from 'lucide-react';
import { MOTORCYCLE_PARTS, PART_SYSTEM_GROUPS } from '../../data/motorcycleParts';
import { BRANDS } from '../../data/brands';
import { MOTORCYCLES } from '../../data/motorcycles';
import { useCartStore } from '../../store/cartStore';
import MotorcycleModel, { CAMERA_3D_PRESETS } from './MotorcycleModel';
import PartDetails from './PartDetails';

export default function MotorcycleViewer() {
  const selectedPartId = useCartStore((s) => s.selectedPartId);
  const setSelectedPartId = useCartStore((s) => s.setSelectedPartId);
  const selectedVehicle = useCartStore((s) => s.selectedVehicle);

  const [hoveredPartId, setHoveredPartId] = useState(null);
  const [viewMode, setViewMode] = useState('2d-studio'); // '2d-studio' | '2d-blueprint' | '3d-r3f'
  const [camera3DPreset, setCamera3DPreset] = useState('right');
  const [zoom, setZoom] = useState(1);
  const [rotationY, setRotationY] = useState(0);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [flipped, setFlipped] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeGroupFilter, setActiveGroupFilter] = useState('all');

  const activeBrand = BRANDS.find((b) => b.id === selectedVehicle.brandId);
  const activeModel = MOTORCYCLES.find((m) => m.id === selectedVehicle.modelId);
  const activeVehicleLabel = `${activeBrand?.name || ''} ${activeModel?.name || ''}`;
  const isSpecificAgusta = activeModel?.id === 'agusta-bravo-1000-rr';

  const handleResetCamera = () => {
    setZoom(1);
    setRotationY(0);
    setPan({ x: 0, y: 0 });
    setFlipped(false);
  };

  const visiblePartsList =
    activeGroupFilter === 'all'
      ? MOTORCYCLE_PARTS
      : MOTORCYCLE_PARTS.filter((p) => p.systemGroup === activeGroupFilter);

  return (
    <section id="explorador-moto" className="relative z-10 py-10">
      {/* Top Toolbar: View modes + Camera controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2F2FE4]/30 bg-[#1A1953]/35 p-3 backdrop-blur-md">
        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('2d-studio')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
              viewMode === '2d-studio'
                ? 'bg-[#2F2FE4] text-white shadow-neon'
                : 'bg-[#080616]/60 text-slate-300 hover:text-white'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5" />
            Modelo 2D Estudio
          </button>
          <button
            type="button"
            onClick={() => setViewMode('2d-blueprint')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
              viewMode === '2d-blueprint'
                ? 'bg-[#2F2FE4] text-white shadow-neon'
                : 'bg-[#080616]/60 text-slate-300 hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            Blueprint 2D
          </button>
          <button
            type="button"
            onClick={() => setViewMode('3d-r3f')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition ${
              viewMode === '3d-r3f'
                ? 'bg-[#2F2FE4] text-white shadow-neon'
                : 'bg-[#080616]/60 text-slate-300 hover:text-white'
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            Escena 3D (R3F)
          </button>
        </div>

        {/* Camera & Orbit Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {viewMode !== '3d-r3f' && (
            <>
              <div className="hidden sm:flex items-center gap-2 rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/75 px-3 py-1.5">
                <span className="text-[11px] font-semibold text-indigo-300">Ángulo 360°</span>
                <input
                  type="range"
                  min="-45"
                  max="45"
                  value={rotationY}
                  onChange={(e) => setRotationY(Number(e.target.value))}
                  aria-label="Rotar perspectiva del modelo"
                  className="w-24 accent-[#2F2FE4]"
                />
              </div>

              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.2).toFixed(2)))}
                className="rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/75 p-2 text-slate-200 hover:bg-[#2F2FE4] hover:text-white transition"
                title="Acercar zoom"
                aria-label="Acercar zoom"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.2).toFixed(2)))}
                className="rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/75 p-2 text-slate-200 hover:bg-[#2F2FE4] hover:text-white transition"
                title="Alejar zoom"
                aria-label="Alejar zoom"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className={`inline-flex items-center gap-1 rounded-xl border border-[#2F2FE4]/30 px-2.5 py-2 text-xs font-semibold transition ${
                  flipped ? 'bg-[#2F2FE4] text-white' : 'bg-[#080616]/75 text-slate-200 hover:bg-[#162E93]'
                }`}
                title="Invertir vista lateral"
              >
                <FlipHorizontal className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Perfil</span>
              </button>
              <button
                type="button"
                onClick={() => setShowHotspots((s) => !s)}
                className="inline-flex items-center gap-1 rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/75 px-2.5 py-2 text-xs font-semibold text-slate-200 hover:bg-[#162E93] transition"
                title="Mostrar u ocultar hotspots"
              >
                {showHotspots ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                <span className="hidden md:inline">Puntos</span>
              </button>
              <button
                type="button"
                onClick={handleResetCamera}
                className="rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/75 p-2 text-slate-200 hover:bg-[#2F2FE4] hover:text-white transition"
                title="Reiniciar cámara"
                aria-label="Reiniciar cámara"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </>
          )}

          {viewMode === '3d-r3f' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {Object.entries(CAMERA_3D_PRESETS).map(([key, cfg]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCamera3DPreset(key)}
                  className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${
                    camera3DPreset === key
                      ? 'bg-[#2F2FE4] text-white shadow-neon'
                      : 'border border-[#2F2FE4]/35 bg-[#080616]/80 text-slate-300 hover:text-white'
                  }`}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Split: Viewer (Left/Top) + Side Panel (Right/Bottom) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <MotorcycleModel
            viewMode={viewMode}
            zoom={zoom}
            rotationY={rotationY}
            pan={pan}
            flipped={flipped}
            showHotspots={showHotspots}
            selectedPartId={selectedPartId}
            hoveredPartId={hoveredPartId}
            onSelectPart={setSelectedPartId}
            onHoverPart={setHoveredPartId}
            onPointerPan={setPan}
            activeVehicleLabel={activeVehicleLabel}
            isSpecificAgusta={isSpecificAgusta}
            camera3DPreset={camera3DPreset}
            onUserOrbit3D={() => {
              if (camera3DPreset === 'orbit') setCamera3DPreset('right');
            }}
          />

          {/* Visual Legend & Quick 18-Part Selector */}
          <div className="glass-panel rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#2F2FE4]/20">
              <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">
                Leyenda visual de piezas seleccionables (18 zonas)
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveGroupFilter('all')}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border transition ${
                    activeGroupFilter === 'all'
                      ? 'bg-[#2F2FE4] text-white border-[#2F2FE4]'
                      : 'border-[#2F2FE4]/30 text-slate-300 hover:text-white'
                  }`}
                >
                  Todas (18)
                </button>
                {PART_SYSTEM_GROUPS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setActiveGroupFilter(g.id)}
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border transition ${
                      activeGroupFilter === g.id
                        ? 'bg-[#2F2FE4] text-white border-[#2F2FE4]'
                        : 'border-[#2F2FE4]/25 text-slate-300 hover:border-[#2F2FE4]'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 md:grid-cols-6">
              {visiblePartsList.map((part) => {
                const active = selectedPartId === part.id;
                return (
                  <button
                    key={part.id}
                    type="button"
                    onClick={() => setSelectedPartId(part.id)}
                    onMouseEnter={() => setHoveredPartId(part.id)}
                    onMouseLeave={() => setHoveredPartId(null)}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                      active
                        ? 'border-[#2F2FE4] bg-[#2F2FE4]/25 text-white shadow-neon'
                        : 'border-[#2F2FE4]/20 bg-[#080616]/60 text-slate-300 hover:border-[#2F2FE4]/60 hover:text-white'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        active ? 'bg-[#2F2FE4] text-white' : 'bg-[#1A1953] text-indigo-200'
                      }`}
                    >
                      {part.number}
                    </span>
                    <span className="truncate">{part.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side Panel (Bottom on Mobile) */}
        <div className="lg:col-span-4">
          <PartDetails selectedPartId={selectedPartId} />
        </div>
      </div>
    </section>
  );
}
