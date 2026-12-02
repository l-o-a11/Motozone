import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingCart,
  ShieldCheck,
  CheckCircle2,
  Star,
  ArrowLeft,
  Plus,
  Minus,
  Wrench,
} from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { BRANDS } from '../../data/brands';
import { PRODUCTS } from '../../data/products';
import { formatCOP } from '../../utils/formatters';
import ProductVisual from './ProductVisual';
import ProductCard from './ProductCard';

export default function ProductDetailsView({ product }) {
  const [qty, setQty] = useState(1);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const addItem = useCartStore((s) => s.addItem);
  const selectedVehicle = useCartStore((s) => s.selectedVehicle);

  const activeBrand = BRANDS.find((b) => b.id === selectedVehicle.brandId);
  const isCompatible = product.compatibleBrands.includes(selectedVehicle.brandId);

  const galleryViews = [
    { label: 'Vista Principal', sku: product.sku },
    { label: 'Detalle Técnico CNC', sku: `${product.sku}-SPEC` },
    { label: 'Empaque OEM', sku: `${product.sku}-BOX` },
  ];

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.partId === product.partId)
  ).slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <Link
        to="/catalogo"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 hover:text-white transition mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Volver al catálogo
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Image Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="glass-panel rounded-2xl p-4">
            <ProductVisual
              visualType={product.visualType}
              sku={galleryViews[activeGalleryIdx].sku}
              className="h-72 sm:h-96"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {galleryViews.map((view, idx) => (
              <button
                key={view.label}
                type="button"
                onClick={() => setActiveGalleryIdx(idx)}
                className={`rounded-xl border p-2 text-left transition ${
                  activeGalleryIdx === idx
                    ? 'border-[#2F2FE4] bg-[#2F2FE4]/20 shadow-neon'
                    : 'border-[#2F2FE4]/25 bg-[#1A1953]/30 hover:border-[#2F2FE4]/60'
                }`}
              >
                <ProductVisual visualType={product.visualType} className="h-16" />
                <p className="mt-1.5 truncate text-[11px] font-semibold text-slate-200">
                  {view.label}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Info & Purchase */}
        <div className="lg:col-span-6">
          <div className="glass-panel rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-lg bg-[#2F2FE4]/25 border border-[#2F2FE4]/55 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-200">
                {product.partBrand} · {product.category}
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-amber-300">
                <Star className="h-4 w-4 fill-amber-300" />
                {product.rating.toFixed(1)} ({product.reviewsCount} reseñas)
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white">
              {product.name}
            </h1>
            <p className="mt-1 font-mono text-xs text-slate-400">
              Referencia / SKU: {product.sku} · {product.stockStatus} ({product.stockCount} und. demo)
            </p>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold text-white">
                {formatCOP(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-slate-400 line-through">
                  {formatCOP(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-200">
              {product.description}
            </p>

            {/* Compatibility Status */}
            <div className="mt-6 rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
                  Compatibilidad verificada
                </span>
                {isCompatible ? (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Compatible con tu {activeBrand?.name}
                  </span>
                ) : (
                  <span className="text-xs text-slate-400">
                    Verifica referencia para {activeBrand?.name}
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-slate-300">
                Modelos compatibles: {product.compatibleModels.join(' · ')}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {product.compatibleBrands.map((bId) => {
                  const brand = BRANDS.find((b) => b.id === bId);
                  return (
                    <span
                      key={bId}
                      className="rounded-md bg-[#1A1953]/70 px-2 py-0.5 text-[10px] font-semibold text-indigo-200 border border-[#2F2FE4]/25"
                    >
                      {brand?.name || bId}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Add */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-xl border border-[#2F2FE4]/45 bg-[#080616]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-3 text-slate-200 hover:text-white"
                  aria-label="Disminuir cantidad"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display text-lg font-bold text-white">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="p-3 text-slate-200 hover:text-white"
                  aria-label="Aumentar cantidad"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addItem(product, qty, activeBrand?.name)}
                className="fluid-sweep flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-neon-strong transition hover:brightness-110 active:scale-95"
              >
                <ShoppingCart className="h-4 w-4" />
                Agregar al carrito
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 text-[#2F2FE4]" />
              <span>Garantía: {product.warranty}</span>
            </div>

            {/* Technical Specs */}
            <div className="mt-7 border-t border-[#2F2FE4]/25 pt-5">
              <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white">
                <Wrench className="h-4 w-4 text-[#2F2FE4]" />
                Especificaciones Técnicas
              </h3>
              <dl className="mt-3 divide-y divide-[#2F2FE4]/15 text-xs">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex justify-between py-2.5 gap-4">
                    <dt className="font-semibold text-slate-400">{spec.label}</dt>
                    <dd className="text-right font-semibold text-white">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
            Repuestos Relacionados
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
