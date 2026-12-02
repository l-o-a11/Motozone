import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import gsap from 'gsap';
import { SlidersHorizontal, Clapperboard, RotateCcw, FastForward } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCartStore } from '../store/cartStore';
import MotorcycleSelector from '../components/motorcycle/MotorcycleSelector';
import ProductFilters from '../components/products/ProductFilters';
import ProductGrid from '../components/products/ProductGrid';
import { useFluidAnimations } from '../hooks/useFluidAnimations';

const INITIAL_FILTERS = {
  query: '',
  bikeBrand: '',
  category: '',
  partBrand: '',
  availability: '',
  maxPrice: 9500000,
  onlyCompatible: false,
  sortBy: 'popular',
};

export default function Catalog() {
  const pageRef = useRef(null);
  const cinemaRef = useRef(null);
  const cinemaImageRef = useRef(null);
  const scanLineRef = useRef(null);
  const topBarRef = useRef(null);
  const bottomBarRef = useRef(null);
  const calloutsRef = useRef(null);
  const titleCinemaRef = useRef(null);

  useFluidAnimations(pageRef);
  const [searchParams] = useSearchParams();
  const selectedVehicle = useCartStore((s) => s.selectedVehicle);

  const [cinemaKey, setCinemaKey] = useState(0);
  const [cinemaStageLabel, setCinemaStageLabel] = useState('ACTO I · ESCANEO AERODINÁMICO');

  const [filters, setFilters] = useState(() => ({
    ...INITIAL_FILTERS,
    bikeBrand: searchParams.get('marca') || '',
    category: searchParams.get('categoria') || '',
    query: searchParams.get('q') || '',
  }));

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Cinematic GSAP timeline on Repuestos page entry or replay
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set(topBarRef.current, { height: '24%' });
      gsap.set(bottomBarRef.current, { height: '24%' });
      gsap.set(cinemaImageRef.current, { scale: 1.24, x: '-8%', opacity: 0.45 });
      gsap.set(scanLineRef.current, { left: '-4%', opacity: 1 });
      gsap.set(calloutsRef.current, { opacity: 0, y: 12 });
      gsap.set(titleCinemaRef.current, { opacity: 0, letterSpacing: '0.35em' });

      tl.call(() => setCinemaStageLabel('ACTO I · BARRIDO DE TELEMETRÍA'))
        // Pan & zoom-out establishing shot
        .to(
          cinemaImageRef.current,
          { scale: 1.06, x: '2%', opacity: 0.85, duration: 1.5, ease: 'power2.inOut' },
          0
        )
        // Laser telemetry scan across bike
        .to(
          scanLineRef.current,
          { left: '104%', duration: 1.55, ease: 'power1.inOut' },
          0.1
        )
        .call(() => setCinemaStageLabel('ACTO II · ANÁLISIS DE COMPONENTES'), null, 1.35)
        // Reveal title & telemetry callouts
        .to(
          titleCinemaRef.current,
          { opacity: 1, letterSpacing: '0.12em', duration: 0.8, ease: 'power3.out' },
          1.15
        )
        .to(
          calloutsRef.current,
          { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' },
          1.45
        )
        // Open widescreen letterbox bars into clean studio frame
        .to(
          [topBarRef.current, bottomBarRef.current],
          { height: '0%', duration: 0.85, ease: 'power3.inOut' },
          2.05
        )
        .to(
          cinemaImageRef.current,
          { scale: 1, x: '0%', opacity: 0.92, duration: 0.85, ease: 'power2.out' },
          2.05
        )
        .call(() => setCinemaStageLabel('CINEMÁTICA COMPLETA · CATÁLOGO ACTIVO'), null, 2.85);
    }, cinemaRef);

    return () => ctx.revert();
  }, [cinemaKey]);

  useEffect(() => {
    const marca = searchParams.get('marca');
    const categoria = searchParams.get('categoria');
    const q = searchParams.get('q');
    setFilters((prev) => ({
      ...prev,
      bikeBrand: marca !== null ? marca : prev.bikeBrand,
      category: categoria !== null ? categoria : prev.category,
      query: q !== null ? q : prev.query,
    }));
  }, [searchParams]);

  const partBrands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.partBrand))).sort(),
    []
  );

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const filteredProducts = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (q) {
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.partBrand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.compatibleModels.some((m) => m.toLowerCase().includes(q));
        if (!matches) return false;
      }
      if (filters.bikeBrand && !p.compatibleBrands.includes(filters.bikeBrand)) {
        return false;
      }
      if (filters.onlyCompatible && !p.compatibleBrands.includes(selectedVehicle.brandId)) {
        return false;
      }
      if (filters.category && p.category !== filters.category) {
        return false;
      }
      if (filters.partBrand && p.partBrand !== filters.partBrand) {
        return false;
      }
      if (filters.availability && !p.stockStatus.includes(filters.availability)) {
        return false;
      }
      if (p.price > filters.maxPrice) {
        return false;
      }
      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'discount') return b.discountPercent - a.discountPercent;
      return b.rating * b.reviewsCount - a.rating * a.reviewsCount;
    });
  }, [filters, selectedVehicle.brandId]);

  return (
    <div ref={pageRef} className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      {/* Cinematic Opening Sequence for Repuestos */}
      <section
        ref={cinemaRef}
        className="relative mb-8 overflow-hidden rounded-3xl border border-[#2F2FE4]/45 bg-[#080616] shadow-card-blue"
      >
        <div className="relative h-56 sm:h-72 lg:h-80 w-full overflow-hidden">
          <img
            ref={cinemaImageRef}
            src="/images/agusta-bravo-1000rr.jpg"
            alt="Cinemática técnica de repuestos Motozone"
            className="h-full w-full object-cover object-center will-change-transform"
          />

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080616] via-[#080616]/65 to-transparent" />

          {/* Telemetry laser scanline */}
          <div
            ref={scanLineRef}
            className="pointer-events-none absolute top-0 bottom-0 z-20 w-1 bg-[#2F2FE4] shadow-[0_0_28px_8px_rgba(47,47,228,0.85)]"
          />

          {/* Cinema Letterbox Mattes */}
          <div
            ref={topBarRef}
            className="pointer-events-none absolute top-0 left-0 right-0 z-30 bg-[#080616]"
          />
          <div
            ref={bottomBarRef}
            className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 bg-[#080616]"
          />

          {/* Cinematic HUD & Controls */}
          <div className="relative z-20 flex h-full flex-col justify-between p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#2F2FE4]/60 bg-[#080616]/85 px-3 py-1 font-mono text-[11px] font-bold text-indigo-200">
                <Clapperboard className="h-3.5 w-3.5 text-[#2F2FE4]" />
                {cinemaStageLabel}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCinemaKey((k) => k + 1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#2F2FE4]/45 bg-[#080616]/80 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#2F2FE4] transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Repetir cinemática
                </button>
                <a
                  href="#catalogo-grid"
                  className="inline-flex items-center gap-1 rounded-lg bg-[#1A1953]/80 px-3 py-1.5 text-[11px] font-bold text-indigo-200 hover:text-white"
                >
                  <FastForward className="h-3.5 w-3.5" />
                  Ir al catálogo
                </a>
              </div>
            </div>

            <div>
              <h1
                ref={titleCinemaRef}
                className="font-display text-3xl sm:text-5xl font-bold uppercase text-white text-glow-blue"
              >
                Repuestos de Precisión
              </h1>
              <div ref={calloutsRef} className="mt-3 flex flex-wrap gap-2">
                {['Motor & Embrague', 'Frenado Radial', 'Suspensión NIX', 'Transmisión X-Ring'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#2F2FE4]/40 bg-[#1A1953]/70 px-2.5 py-1 text-[11px] font-semibold text-indigo-100 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div id="catalogo-grid" className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
            Catálogo Multimarca (Datos Demo)
          </span>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-white">
            Mostrando <span className="text-indigo-300">{filteredProducts.length}</span> de {PRODUCTS.length} referencias
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#2F2FE4]/45 bg-[#1A1953]/60 px-4 py-2.5 text-xs font-bold text-white lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4 text-[#2F2FE4]" />
          {mobileFiltersOpen ? 'Ocultar filtros' : 'Mostrar filtros'}
        </button>
      </div>

      {/* Compact Vehicle Compatibility Bar */}
      <div className="mb-8">
        <MotorcycleSelector
          compact
          onFilterCatalog={({ brandId, category }) => {
            setFilters((prev) => ({
              ...prev,
              bikeBrand: brandId,
              category: category || '',
            }));
          }}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className={`lg:col-span-3 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`}>
          <ProductFilters
            filters={filters}
            onChange={handleFilterChange}
            onReset={handleResetFilters}
            partBrands={partBrands}
          />
        </div>

        <div className="lg:col-span-9">
          <ProductGrid
            products={filteredProducts}
            onResetFilters={handleResetFilters}
          />
        </div>
      </div>
    </div>
  );
}
