import React, { useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/products/ProductCard';

export default function Accessories() {
  const [categoryTab, setCategoryTab] = useState('all');

  const accessoryProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.category === 'Accesorios' ||
          p.category === 'Cascos y protección' ||
          p.partId === 'tanque' ||
          p.partId === 'asiento' ||
          p.partId === 'luces-delanteras'
      ),
    []
  );

  const visibleProducts = useMemo(() => {
    if (categoryTab === 'all') return accessoryProducts;
    return accessoryProducts.filter((p) => p.category === categoryTab);
  }, [accessoryProducts, categoryTab]);

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
            <Sparkles className="h-3.5 w-3.5" />
            Cockpit, Ergonomía y Protección
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            Accesorios y Equipamiento
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
            Espejos aerodinámicos CNC, semimanillares, tapones quick-release y cascos en fibra de carbono con vista orbital 360° en cada producto.
          </p>
        </div>
      </div>

      {/* Filter Tabs + Full Accessories Grid */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Catálogo de Accesorios ({visibleProducts.length})
        </h2>
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'Todos' },
            { id: 'Accesorios', label: 'Accesorios CNC' },
            { id: 'Cascos y protección', label: 'Cascos y Protección' },
            { id: 'Carrocería', label: 'Ergonomía y Tanque' },
            { id: 'Iluminación', label: 'Iluminación LED' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryTab(tab.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                categoryTab === tab.id
                  ? 'border-[#2F2FE4] bg-[#2F2FE4] text-white shadow-neon'
                  : 'border-[#2F2FE4]/30 bg-[#1A1953]/40 text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} visualCamera="orbit" />
        ))}
      </div>
    </div>
  );
}
