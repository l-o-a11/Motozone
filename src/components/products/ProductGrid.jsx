import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, PackageX } from 'lucide-react';
import ProductCard from './ProductCard';

const PAGE_SIZE = 6;

export default function ProductGrid({ products, onResetFilters }) {
  const [page, setPage] = useState(1);
  const productKey = useMemo(() => products.map((product) => product.id).join('|'), [products]);
  const pageCount = Math.max(1, Math.ceil(products.length / PAGE_SIZE));

  useEffect(() => setPage(1), [productKey]);

  if (products.length === 0) {
    return (
      <div className="glass-panel flex flex-col items-center justify-center rounded-2xl p-12 text-center">
        <PackageX className="h-12 w-12 text-[#2F2FE4]" />
        <h3 className="mt-4 font-display text-2xl font-bold text-white">
          No encontramos repuestos con estos filtros
        </h3>
        <p className="mt-2 max-w-md text-sm text-slate-300">
          Prueba ampliando el rango de precio o cambiando los filtros de disponibilidad y categoría.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 rounded-xl bg-[#2F2FE4] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-neon"
          >
            Restablecer filtros
          </button>
        )}
      </div>
    );
  }

  const visibleProducts = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {pageCount > 1 && (
        <nav aria-label="Paginación de productos" className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1}
            className="inline-flex items-center gap-1 rounded-xl border border-[#2F2FE4]/35 bg-[#1A1953]/50 px-3 py-2 text-xs font-bold text-indigo-100 transition hover:bg-[#2F2FE4] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" /> Anterior
          </button>
          <span aria-live="polite" className="text-xs font-semibold text-slate-300">
            Página {page} de {pageCount}
          </span>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
            disabled={page === pageCount}
            className="inline-flex items-center gap-1 rounded-xl border border-[#2F2FE4]/35 bg-[#1A1953]/50 px-3 py-2 text-xs font-bold text-indigo-100 transition hover:bg-[#2F2FE4] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
