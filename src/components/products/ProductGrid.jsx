import React from 'react';
import { PackageX } from 'lucide-react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onResetFilters }) {
  if (products.length === 0) {
    return (
      <div className="glass-panel flex flex-col items-center justify-center rounded-2xl p-12 text-center">
        <PackageX className="h-12 w-12 text-[#2F2FE4]" />
        <h3 className="mt-4 font-display text-2xl font-bold text-white">
          No encontramos repuestos con estos filtros
        </h3>
        <p className="mt-2 max-w-md text-sm text-slate-300">
          Prueba ampliando el rango de precio o desactivando alguno de los filtros de marca o disponibilidad.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 rounded-xl bg-[#2F2FE4] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-neon"
        >
          Restablecer filtros
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
