import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Film,
  ArrowRight,
  Box,
  Bike,
} from 'lucide-react';
import { BRANDS } from '../data/brands';
import { MOTORCYCLES } from '../data/motorcycles';
import { useCartStore } from '../store/cartStore';
import BrandLogo from '../components/brands/BrandLogo';

const TOTAL_FRAMES = 12;

const FRAME_STAGES = [
  'F01 · Trazado Base',
  'F02 · Chasis Tubular',
  'F03 · Geometría Horquilla',
  'F04 · Bloque Motriz',
  'F05 · Admisión Ram-Air',
  'F06 · Carenado Aero',
  'F07 · Sistema Frenado',
  'F08 · Transmisión Final',
  'F09 · Óptica LED',
  'F10 · Flujo Eléctrico',
  'F11 · Telemetría Marca',
  'F12 · Lock-In Completo',
];

export default function Brands() {
  const navigate = useNavigate();
  const setSelectedVehicle = useCartStore((s) => s.setSelectedVehicle);

  const [activeBrandId, setActiveBrandId] = useState('mv-agusta');
  const [frame, setFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setFrame((prev) => (prev + 1) % TOTAL_FRAMES);
    }, 220);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const activeBrand = BRANDS.find((b) => b.id === activeBrandId) || BRANDS[0];
  const brandModels = MOTORCYCLES.filter((m) => m.brandId === activeBrand.id);

  // Al presionar una marca lleva automáticamente a sus repuestos compatibles
  const handleBrandClick = (brand) => {
    const firstModel = MOTORCYCLES.find((m) => m.brandId === brand.id);
    setSelectedVehicle({
      brandId: brand.id,
      modelId: firstModel?.id || '',
      displacement: firstModel?.displacements?.[0] || '',
      year: firstModel?.years?.[0] || 2025,
    });
    navigate(`/repuestos?marca=${brand.id}`);
  };

  // Al pasar el cursor por una marca actualiza la animación de fotogramas
  const handlePreviewBrand = (brandId) => {
    if (brandId !== activeBrandId) {
      setActiveBrandId(brandId);
      setFrame(0);
    }
  };

  const progressPct = Math.round(((frame + 1) / TOTAL_FRAMES) * 100);
  const wheelAngle = frame * 30;
  const strokeDashOffset = Math.max(0, 420 - (frame + 1) * 35);

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
            <Film className="h-3.5 w-3.5" />
            Animación por Fotogramas · 11 Fabricantes
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            Marcas Multimarca
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
            Presiona cualquier marca para ir directamente a sus repuestos compatibles o pasa el cursor para previsualizar su secuencia cuadro a cuadro.
          </p>
        </div>
      </div>

      {/* Keyframe Animation Stage (Animación de Fotogramas) */}
      <section className="glass-panel mb-10 overflow-hidden rounded-3xl p-5 sm:p-7 shadow-card-blue">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2F2FE4]/25 pb-4">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-[#2F2FE4] px-3 py-1 font-mono text-xs font-extrabold text-white shadow-neon">
              FRAME {String(frame + 1).padStart(2, '0')} / {TOTAL_FRAMES}
            </span>
            <span className="font-mono text-xs text-indigo-200">
              {FRAME_STAGES[frame]}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setFrame((f) => (f - 1 + TOTAL_FRAMES) % TOTAL_FRAMES);
              }}
              aria-label="Fotograma anterior"
              className="rounded-lg border border-[#2F2FE4]/40 bg-[#080616]/80 p-2 text-slate-200 hover:bg-[#2F2FE4] hover:text-white transition"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2F2FE4] px-3.5 py-2 text-xs font-bold text-white shadow-neon hover:brightness-110"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pausar' : 'Reproducir'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setFrame((f) => (f + 1) % TOTAL_FRAMES);
              }}
              aria-label="Siguiente fotograma"
              className="rounded-lg border border-[#2F2FE4]/40 bg-[#080616]/80 p-2 text-slate-200 hover:bg-[#2F2FE4] hover:text-white transition"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Visual Frame Viewport */}
        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#2F2FE4]/35 bg-[#080616] p-4">
            <div className="mb-3 flex justify-between opacity-45">
              {Array.from({ length: 12 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 w-4 rounded-sm ${
                    idx === frame ? 'bg-[#2F2FE4] shadow-neon' : 'bg-[#1A1953]'
                  }`}
                />
              ))}
            </div>

            <svg viewBox="0 0 700 300" className="w-full h-56 sm:h-64">
              <defs>
                <linearGradient id="brandFrameGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#162E93" />
                  <stop offset="50%" stopColor="#2F2FE4" />
                  <stop offset="100%" stopColor="#A5B4FC" />
                </linearGradient>
              </defs>

              <line
                x1={40 + frame * 52}
                y1="15"
                x2={40 + frame * 52}
                y2="285"
                stroke="#2F2FE4"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
              />

              <g transform={`translate(175, 205) rotate(${wheelAngle})`}>
                <circle cx="0" cy="0" r="56" fill="none" stroke="#162E93" strokeWidth="10" />
                <circle cx="0" cy="0" r="42" fill="none" stroke="#2F2FE4" strokeWidth="2.5" />
                {[0, 72, 144, 216, 288].map((deg) => (
                  <line
                    key={deg}
                    x1="0"
                    y1="0"
                    x2={Math.cos((deg * Math.PI) / 180) * 40}
                    y2={Math.sin((deg * Math.PI) / 180) * 40}
                    stroke="#818CF8"
                    strokeWidth="2.5"
                  />
                ))}
              </g>

              <g transform={`translate(525, 205) rotate(${wheelAngle})`}>
                <circle cx="0" cy="0" r="54" fill="none" stroke="#162E93" strokeWidth="10" />
                <circle cx="0" cy="0" r="40" fill="none" stroke="#2F2FE4" strokeWidth="2.5" />
                {[0, 72, 144, 216, 288].map((deg) => (
                  <line
                    key={deg}
                    x1="0"
                    y1="0"
                    x2={Math.cos((deg * Math.PI) / 180) * 38}
                    y2={Math.sin((deg * Math.PI) / 180) * 38}
                    stroke="#818CF8"
                    strokeWidth="2.5"
                  />
                ))}
              </g>

              <path
                d="M140,105 L235,120 L315,92 L410,95 L495,125 L540,155 L445,195 L265,195 L185,180 Z"
                fill={frame >= 9 ? 'rgba(47, 47, 228, 0.16)' : 'none'}
                stroke="url(#brandFrameGrad)"
                strokeWidth="3"
                strokeDasharray="420"
                strokeDashoffset={strokeDashOffset}
              />

              {frame >= 3 && (
                <rect
                  x="295"
                  y="140"
                  width="95"
                  height="55"
                  rx="10"
                  fill="rgba(22, 46, 147, 0.35)"
                  stroke="#2F2FE4"
                  strokeWidth="2"
                />
              )}

              {frame >= 2 && (
                <line
                  x1="468"
                  y1="95"
                  x2="525"
                  y2="205"
                  stroke="#A5B4FC"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              )}

              {frame >= 8 && (
                <polygon
                  points="520,132 565,142 535,156"
                  fill="#2F2FE4"
                  opacity={frame % 2 === 0 ? 0.95 : 0.65}
                />
              )}

              <text
                x="350"
                y="56"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="26"
                fontWeight="700"
                letterSpacing="6"
                opacity={0.35 + (frame / TOTAL_FRAMES) * 0.65}
              >
                {activeBrand.name.toUpperCase()}
              </text>
            </svg>

            <div className="mt-3 grid grid-cols-12 gap-1">
              {Array.from({ length: TOTAL_FRAMES }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setFrame(idx);
                  }}
                  className={`rounded py-1 font-mono text-[10px] font-bold transition ${
                    frame === idx
                      ? 'bg-[#2F2FE4] text-white shadow-neon'
                      : idx < frame
                      ? 'bg-[#162E93]/70 text-indigo-100'
                      : 'bg-[#1A1953]/50 text-slate-400 hover:bg-[#1A1953]'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Active Brand Specs & White Logo */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-col gap-2">
              <div className="inline-flex w-fit items-center rounded-xl border border-white/20 bg-[#080616]/90 px-4 py-2">
                <BrandLogo brandId={activeBrand.id} className="h-8 w-auto" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-indigo-300">
                  {activeBrand.country} · Progreso cuadro {progressPct}%
                </span>
                <h2 className="font-display text-3xl font-bold text-white">
                  {activeBrand.name}
                </h2>
              </div>
            </div>

            <p className="text-sm text-slate-300">{activeBrand.tagline}</p>

            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                Modelos registrados ({brandModels.length})
              </p>
              {brandModels.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/80 px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Bike className="h-4 w-4 text-[#2F2FE4]" />
                    <div>
                      <p className="font-bold text-white">{m.name}</p>
                      <p className="text-[11px] text-slate-400">
                        {m.displacements.join(' / ')} · {m.power}
                      </p>
                    </div>
                  </div>
                  <span className="rounded bg-[#1A1953] px-2 py-0.5 text-[10px] font-semibold text-indigo-200">
                    {m.segment}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => handleBrandClick(activeBrand)}
                className="fluid-sweep flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-neon"
              >
                Ir a Repuestos {activeBrand.name}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/explorador')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#2F2FE4]/50 bg-[#1A1953]/60 px-4 py-3 text-xs font-bold text-white hover:bg-[#2F2FE4]/30"
              >
                <Box className="h-4 w-4" />
                Visor 2D/3D
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* All 11 Brands Grid — Al presionar lleva automáticamente a /repuestos?marca=... */}
      <h2 className="font-display text-2xl font-bold text-white mb-4">
        Presiona una marca para ver sus repuestos automáticamente
      </h2>
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
        {BRANDS.map((brand) => {
          const isSelected = brand.id === activeBrandId;
          const count = MOTORCYCLES.filter((m) => m.brandId === brand.id).length;
          return (
            <button
              key={brand.id}
              type="button"
              onMouseEnter={() => handlePreviewBrand(brand.id)}
              onFocus={() => handlePreviewBrand(brand.id)}
              onClick={() => handleBrandClick(brand)}
              className={`glass-card group flex flex-col items-start justify-between rounded-2xl p-4 text-left transition ${
                isSelected ? 'border-[#2F2FE4] bg-[#2F2FE4]/15 shadow-neon' : ''
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <div className="flex h-10 items-center rounded-xl bg-[#080616]/90 px-2.5 border border-white/15">
                  <BrandLogo brandId={brand.id} className="h-6 w-auto" />
                </div>
                <span className="text-[10px] font-semibold text-indigo-300">
                  {brand.country}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-indigo-200 transition">
                {brand.name}
              </h3>
              <p className="mt-1 text-[11px] text-slate-400 line-clamp-2">
                {brand.tagline}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-indigo-300 group-hover:text-white">
                Ver repuestos ({count} modelo{count > 1 ? 's' : ''})
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
