import React from 'react';
import { Tag } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import ProductCard from '../products/ProductCard';

export default function Offers() {
  const offerProducts = PRODUCTS.filter((p) => p.discountPercent > 0).slice(0, 4);

  return (
    <section id="ofertas" className="relative z-10 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="fluid-reveal relative overflow-hidden rounded-3xl border border-[#2F2FE4]/40 bg-gradient-to-br from-[#162E93]/35 via-[#1A1953]/40 to-[#080616]/95 p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#2F2FE4]/25 border border-[#2F2FE4]/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-200">
                <Tag className="h-3.5 w-3.5 text-[#2F2FE4]" />
                Ofertas Especiales de Temporada
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
                Rendimiento Racing con Descuento
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-slate-300">
              Precios referenciales de demostración en componentes seleccionados de frenado, transmisión, carbono y aerodinámica.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {offerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
