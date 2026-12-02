import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRANDS, FEATURED_BRANDS } from '../../data/brands';
import { MOTORCYCLES } from '../../data/motorcycles';
import { useCartStore } from '../../store/cartStore';
import BrandLogo from '../brands/BrandLogo';

export default function FeaturedBrands() {
  const navigate = useNavigate();
  const setSelectedVehicle = useCartStore((s) => s.setSelectedVehicle);

  const handleSelectBrand = (brand) => {
    const firstModel = MOTORCYCLES.find((m) => m.brandId === brand.id);
    setSelectedVehicle({
      brandId: brand.id,
      modelId: firstModel?.id || '',
      displacement: firstModel?.displacements?.[0] || '',
      year: firstModel?.years?.[0] || 2025,
    });
    navigate(`/repuestos?marca=${brand.id}`);
  };

  return (
    <section id="marcas" className="relative z-10 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="fluid-reveal flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
              Ecosistema Multimarca
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
              Marcas Destacadas
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Selecciona un fabricante para explorar sus modelos y repuestos compatibles.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/marcas')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-300 hover:text-white transition"
          >
            Ver las {BRANDS.length} marcas <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {FEATURED_BRANDS.map((brand) => {
            const modelsCount = MOTORCYCLES.filter((m) => m.brandId === brand.id).length;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => handleSelectBrand(brand)}
                className="glass-card fluid-reveal fluid-sweep group flex flex-col items-start justify-between rounded-2xl p-5 text-left"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex h-11 items-center rounded-xl border border-white/20 bg-[#080616]/90 px-2.5 group-hover:border-[#2F2FE4] transition">
                    <BrandLogo brandId={brand.id} className="h-6 w-auto" />
                  </div>
                  <span className="rounded-full bg-[#080616]/80 px-2.5 py-0.5 text-[10px] font-bold text-indigo-300 border border-[#2F2FE4]/25">
                    {brand.country}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-indigo-200 transition">
                    {brand.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                    {brand.tagline}
                  </p>
                </div>

                <div className="mt-4 flex w-full items-center justify-between pt-3 border-t border-[#2F2FE4]/20 text-[11px] font-semibold text-indigo-300">
                  <span>{modelsCount} modelo(s)</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
