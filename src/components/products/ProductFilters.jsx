import React from 'react';
import { Search, X } from 'lucide-react';
import { BRANDS } from '../../data/brands';
import { PRODUCT_CATEGORIES } from '../../data/products';

export default function ProductFilters({
  filters,
  onChange,
  onReset,
  partBrands,
}) {
  return (
    <aside className="glass-panel rounded-2xl p-5 space-y-5">
      <div className="flex items-center justify-between border-b border-[#2F2FE4]/25 pb-3">
        <h3 className="font-display text-lg font-bold text-white">
          Filtros Técnicos
        </h3>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-300 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
          Limpiar
        </button>
      </div>

      {/* Real-time search */}
      <div>
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          Búsqueda en tiempo real
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-300" />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => onChange('query', e.target.value)}
            placeholder="Nombre, SKU o modelo..."
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-400 outline-none focus:border-[#2F2FE4]"
          />
        </div>
      </div>

      {/* Marca de motocicleta */}
      <div>
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          Marca de motocicleta
        </label>
        <select
          value={filters.bikeBrand}
          onChange={(e) => onChange('bikeBrand', e.target.value)}
          className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-[#2F2FE4]"
        >
          <option value="">Todas las marcas (11)</option>
          {BRANDS.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* Categoría */}
      <div>
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          Categoría
        </label>
        <select
          value={filters.category}
          onChange={(e) => onChange('category', e.target.value)}
          className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-[#2F2FE4]"
        >
          <option value="">Todas las categorías</option>
          {PRODUCT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Marca del repuesto */}
      <div>
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          Marca del repuesto
        </label>
        <select
          value={filters.partBrand}
          onChange={(e) => onChange('partBrand', e.target.value)}
          className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-[#2F2FE4]"
        >
          <option value="">Todos los fabricantes</option>
          {partBrands.map((pb) => (
            <option key={pb} value={pb}>
              {pb}
            </option>
          ))}
        </select>
      </div>

      {/* Disponibilidad */}
      <div>
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          Disponibilidad (Demo)
        </label>
        <select
          value={filters.availability}
          onChange={(e) => onChange('availability', e.target.value)}
          className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-[#2F2FE4]"
        >
          <option value="">Cualquier estado</option>
          <option value="Disponible">Disponible inmediato</option>
          <option value="Pocas">Pocas unidades</option>
          <option value="pedido">Bajo pedido</option>
        </select>
      </div>

      {/* Precio máximo */}
      <div>
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            Precio máximo
          </span>
          <span className="font-bold text-white">
            ${(filters.maxPrice / 1000000).toFixed(1)}M COP
          </span>
        </div>
        <input
          type="range"
          min="250000"
          max="9500000"
          step="250000"
          value={filters.maxPrice}
          onChange={(e) => onChange('maxPrice', Number(e.target.value))}
          className="w-full accent-[#2F2FE4]"
        />
      </div>

      {/* Compatibilidad activa toggle */}
      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/75 p-3">
        <span className="text-xs font-semibold text-slate-200">
          Solo compatibles con mi moto activa
        </span>
        <input
          type="checkbox"
          checked={filters.onlyCompatible}
          onChange={(e) => onChange('onlyCompatible', e.target.checked)}
          className="h-4 w-4 accent-[#2F2FE4]"
        />
      </label>

      {/* Ordenar por */}
      <div>
        <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-indigo-300">
          Ordenar por
        </label>
        <select
          value={filters.sortBy}
          onChange={(e) => onChange('sortBy', e.target.value)}
          className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-[#2F2FE4]"
        >
          <option value="popular">Popularidad / Calificación</option>
          <option value="price-asc">Menor precio primero</option>
          <option value="price-desc">Mayor precio primero</option>
          <option value="discount">Mayor descuento</option>
        </select>
      </div>
    </aside>
  );
}
