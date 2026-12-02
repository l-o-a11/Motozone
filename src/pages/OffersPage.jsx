import React, { useMemo } from 'react';
import { Tag } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/products/ProductCard';

export default function OffersPage() {
  const discountedProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => p.discountPercent > 0).sort(
        (a, b) => b.discountPercent - a.discountPercent
      ),
    []
  );

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
            <Tag className="h-3.5 w-3.5" />
            Ofertas Especiales · Cámara Derecha (Base)
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            Ofertas de Temporada Racing
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
            Explora todas las ofertas desde la vista de Cámara Derecha (Base).
          </p>
        </div>
      </div>

      {/* All Discounted Offers Grid */}
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
        Todas las Ofertas Activas ({discountedProducts.length})
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {discountedProducts.map((product) => (
          <ProductCard key={product.id} product={product} visualCamera="right" />
        ))}
      </div>
    </div>
  );
}
