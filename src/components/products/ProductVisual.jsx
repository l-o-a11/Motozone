import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  Cog,
  Disc,
  Gauge,
  Zap,
  Shield,
  Flame,
  Wind,
  Sun,
  CircleDot,
  Droplets,
  Layers,
} from 'lucide-react';
import { PRODUCT_MODELS } from '../../data/productModels';

const ProductModel3D = lazy(() => import('./ProductModel3D'));
let nextProductModelStartAt = 0;

// Productos sin .glb: se muestran con un modelo 3D propio (sin imágenes ni íconos).
const PROCEDURAL_TYPES = ['tire', 'exhaust'];

class ModelBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const VISUAL_MAP = {
  engine: { Icon: Cog, code: 'ENG-V4', accent: 'from-[#2F2FE4]/35 to-[#162E93]/20' },
  brakes: { Icon: Disc, code: 'BRK-RAD', accent: 'from-[#2F2FE4]/40 to-[#1A1953]/30' },
  suspension: { Icon: Gauge, code: 'SUS-NIX', accent: 'from-[#162E93]/45 to-[#2F2FE4]/20' },
  tire: { Icon: CircleDot, code: 'TYR-SC4', accent: 'from-[#1A1953]/60 to-[#2F2FE4]/25' },
  wheel: { Icon: CircleDot, code: 'WHL-FRG', accent: 'from-[#2F2FE4]/35 to-[#080616]' },
  chain: { Icon: Layers, code: 'TRN-XR2', accent: 'from-[#162E93]/40 to-[#1A1953]/40' },
  sprocket: { Icon: Cog, code: 'SPR-7075', accent: 'from-[#2F2FE4]/30 to-[#162E93]/30' },
  fairing: { Icon: Wind, code: 'AER-3K', accent: 'from-[#2F2FE4]/40 to-[#162E93]/25' },
  headlight: { Icon: Sun, code: 'OPT-LED', accent: 'from-[#2F2FE4]/45 to-[#1A1953]/25' },
  taillight: { Icon: Sun, code: 'LED-SEQ', accent: 'from-[#162E93]/40 to-[#2F2FE4]/30' },
  mirror: { Icon: Wind, code: 'CNC-STL', accent: 'from-[#1A1953]/50 to-[#2F2FE4]/30' },
  handlebar: { Icon: Gauge, code: 'HND-CNC', accent: 'from-[#2F2FE4]/35 to-[#1A1953]/35' },
  exhaust: { Icon: Flame, code: 'EXH-TIT', accent: 'from-[#2F2FE4]/40 to-[#162E93]/30' },
  electrical: { Icon: Zap, code: 'ELC-BMS', accent: 'from-[#2F2FE4]/45 to-[#162E93]/25' },
  airfilter: { Icon: Wind, code: 'AIR-FLW', accent: 'from-[#162E93]/40 to-[#2F2FE4]/25' },
  tank: { Icon: Shield, code: 'TNK-QR', accent: 'from-[#2F2FE4]/35 to-[#1A1953]/40' },
  seat: { Icon: Layers, code: 'ERG-ALC', accent: 'from-[#1A1953]/50 to-[#2F2FE4]/25' },
  lubricant: { Icon: Droplets, code: 'LUB-300V', accent: 'from-[#2F2FE4]/40 to-[#162E93]/35' },
  helmet: { Icon: Shield, code: 'PRO-ECE', accent: 'from-[#2F2FE4]/45 to-[#1A1953]/30' },
};

export default function ProductVisual({ visualType = 'engine', sku = '', productId = '', className = 'h-44' }) {
  const cfg = VISUAL_MAP[visualType] || VISUAL_MAP.engine;
  const Icon = cfg.Icon;
  const modelUrl = PRODUCT_MODELS[productId];
  const procedural = !modelUrl && PROCEDURAL_TYPES.includes(visualType) ? visualType : null;
  const has3D = Boolean(modelUrl || procedural);
  const holderRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Solo se monta el canvas WebGL mientras el producto está en pantalla.
  useEffect(() => {
    if (!has3D || !holderRef.current) return undefined;
    let startTimer;
    // Start downloading and preparing the GLB before its card enters the viewport.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        const startAt = Math.max(Date.now(), nextProductModelStartAt);
        nextProductModelStartAt = startAt + 90;
        startTimer = window.setTimeout(() => setVisible(true), startAt - Date.now());
      } else {
        window.clearTimeout(startTimer);
        setVisible(false);
      }
    }, { rootMargin: '120px 0px' });
    observer.observe(holderRef.current);
    return () => {
      window.clearTimeout(startTimer);
      observer.disconnect();
    };
  }, [has3D]);

  if (has3D) {
    // Sin cuadro ni borde de fondo: el modelo 3D flota directamente sobre la tarjeta.
    return (
      <div ref={holderRef} className={`relative ${className}`}>
        {visible && (
          <ModelBoundary>
            <Suspense fallback={null}>
              <ProductModel3D url={modelUrl} procedural={procedural} />
            </Suspense>
          </ModelBoundary>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[#2F2FE4]/25 bg-gradient-to-br ${cfg.accent} bg-[#080616] ${className}`}
    >
      {/* Fluid speed lines */}
      <svg
        viewBox="0 0 240 120"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        preserveAspectRatio="none"
      >
        <path
          d="M-10,90 C55,65 110,95 250,35"
          fill="none"
          stroke="#2F2FE4"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        <path
          d="M-10,105 C80,82 145,100 250,55"
          fill="none"
          stroke="#162E93"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <circle cx="120" cy="60" r="44" fill="none" stroke="#2F2FE4" strokeOpacity="0.2" strokeDasharray="4 4" />
      </svg>

      {/* Center technical icon */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-2">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#2F2FE4]/50 bg-[#080616]/80 shadow-neon">
          <Icon className="h-7 w-7 text-indigo-200" />
        </div>
        {sku && (
          <span className="rounded-md bg-[#080616]/85 px-2 py-0.5 font-mono text-[10px] tracking-widest text-indigo-300 border border-[#2F2FE4]/30">
            {cfg.code} · {sku}
          </span>
        )}
      </div>
    </div>
  );
}
