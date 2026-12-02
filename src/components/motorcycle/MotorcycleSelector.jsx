import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bike, CheckCircle2, RotateCcw, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { BRANDS } from '../../data/brands';
import { MOTORCYCLES } from '../../data/motorcycles';
import { PRODUCT_CATEGORIES } from '../../data/products';
import { useCartStore } from '../../store/cartStore';

export default function MotorcycleSelector({ compact = false, onFilterCatalog }) {
  const navigate = useNavigate();
  const selectedVehicle = useCartStore((s) => s.selectedVehicle);
  const setSelectedVehicle = useCartStore((s) => s.setSelectedVehicle);
  const resetSelectedVehicle = useCartStore((s) => s.resetSelectedVehicle);
  const [selectedCategory, setSelectedCategory] = React.useState('');

  const brandModels = MOTORCYCLES.filter((m) => m.brandId === selectedVehicle.brandId);
  const currentModel =
    brandModels.find((m) => m.id === selectedVehicle.modelId) || brandModels[0];

  const handleBrandChange = (brandId) => {
    const modelsForBrand = MOTORCYCLES.filter((m) => m.brandId === brandId);
    const firstModel = modelsForBrand[0];
    setSelectedVehicle({
      brandId,
      modelId: firstModel?.id || '',
      displacement: firstModel?.displacements?.[0] || '',
      year: firstModel?.years?.[0] || 2025,
    });
  };

  const handleModelChange = (modelId) => {
    const model = MOTORCYCLES.find((m) => m.id === modelId);
    setSelectedVehicle({
      modelId,
      displacement: model?.displacements?.[0] || '',
      year: model?.years?.[0] || 2025,
    });
  };

  const handleApply = () => {
    if (onFilterCatalog) {
      onFilterCatalog({
        brandId: selectedVehicle.brandId,
        category: selectedCategory,
      });
      return;
    }
    const params = new URLSearchParams();
    params.set('marca', selectedVehicle.brandId);
    if (selectedCategory) params.set('categoria', selectedCategory);
    navigate(`/catalogo?${params.toString()}`);
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6 shadow-card-blue">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F2FE4] to-[#162E93] shadow-neon">
            <SlidersHorizontal className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Selector de Marca y Modelo
            </h3>
            <p className="text-xs text-slate-300">
              Filtra automáticamente compatibilidad y repuestos para tu motocicleta
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetSelectedVehicle}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#2F2FE4]/35 bg-[#1A1953]/50 px-3 py-1.5 text-xs font-semibold text-indigo-200 hover:bg-[#2F2FE4] hover:text-white transition"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Agusta Bravo 1000 RR
        </button>
      </div>

      {/* 5-step interactive selectors */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* 1. Fabricante */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            1. Fabricante
          </label>
          <select
            value={selectedVehicle.brandId}
            onChange={(e) => handleBrandChange(e.target.value)}
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#2F2FE4]"
          >
            {BRANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Modelo */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            2. Modelo
          </label>
          <select
            value={currentModel?.id || ''}
            onChange={(e) => handleModelChange(e.target.value)}
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#2F2FE4]"
          >
            {brandModels.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Cilindraje */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            3. Cilindraje
          </label>
          <select
            value={selectedVehicle.displacement}
            onChange={(e) => setSelectedVehicle({ displacement: e.target.value })}
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#2F2FE4]"
          >
            {(currentModel?.displacements || []).map((cc) => (
              <option key={cc} value={cc}>
                {cc}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Año */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            4. Año
          </label>
          <select
            value={selectedVehicle.year}
            onChange={(e) => setSelectedVehicle({ year: Number(e.target.value) })}
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#2F2FE4]"
          >
            {(currentModel?.years || []).map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>

        {/* 5. Categoría */}
        <div>
          <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
            5. Categoría
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#2F2FE4]"
          >
            <option value="">Todas las categorías</option>
            {PRODUCT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Compatible Motorcycle Summary Card */}
      {!compact && currentModel && (
        <div className="mt-5 flex flex-col gap-4 rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/80 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F2FE4]/20 text-[#2F2FE4] border border-[#2F2FE4]/40">
              <Bike className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 border border-emerald-400/30">
                  <CheckCircle2 className="h-3 w-3" />
                  Moto compatible activa
                </span>
                <span className="text-xs text-slate-400">
                  {currentModel.segment} · {currentModel.power} · {currentModel.weight}
                </span>
              </div>
              <p className="mt-1 font-display text-lg font-bold text-white">
                {BRANDS.find((b) => b.id === selectedVehicle.brandId)?.name}{' '}
                {currentModel.name} — {selectedVehicle.displacement} ({selectedVehicle.year})
              </p>
              <p className="text-[11px] text-indigo-200/80 mt-0.5">
                {currentModel.modelLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApply}
            className="fluid-sweep inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-neon transition hover:brightness-110"
          >
            Filtrar Repuestos Compatibles
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
