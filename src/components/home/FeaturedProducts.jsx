import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Sparkles, Star, Wrench, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import ProductCard from '../products/ProductCard';

const TABS = [
  { id: 'all', label: 'Repuestos Destacados', Icon: Star },
  { id: 'bestseller', label: 'Más Vendidos', Icon: Flame },
  { id: 'new', label: 'Nuevos Productos', Icon: Sparkles },
  { id: 'accessory', label: 'Accesorios Recomendados', Icon: Wrench },
];

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState('all');

  const items =
    activeTab === 'all'
      ? PRODUCTS.filter((p) => p.sectionTag === 'featured' || p.sectionTag === 'bestseller').slice(0, 4)
      : PRODUCTS.filter((p) => p.sectionTag === activeTab).slice(0, 4);

  return (
    <section className="relative z-10 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="fluid-reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
              Curaduría Técnica
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
              Destacados y Más Vendidos
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  activeTab === id
                    ? 'border-[#2F2FE4] bg-[#2F2FE4] text-white shadow-neon'
                    : 'border-[#2F2FE4]/30 bg-[#1A1953]/40 text-slate-300 hover:border-[#2F2FE4] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 rounded-xl border border-[#2F2FE4]/45 bg-[#1A1953]/45 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2F2FE4] transition"
          >
            Explorar Catálogo Completo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
