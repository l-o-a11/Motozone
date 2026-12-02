import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, CheckCircle2, Eye } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { BRANDS } from '../../data/brands';
import { formatCOP } from '../../utils/formatters';
import ProductVisual from './ProductVisual';

export default function ProductCard({ product, visualCamera }) {
  const addItem = useCartStore((s) => s.addItem);
  const selectedVehicle = useCartStore((s) => s.selectedVehicle);

  const activeBrand = BRANDS.find((b) => b.id === selectedVehicle.brandId);
  const isCompatible = product.compatibleBrands.includes(selectedVehicle.brandId);

  return (
    <article className="glass-card fluid-sweep group flex flex-col justify-between rounded-2xl p-4">
      <div>
        {/* Top badges */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-[#2F2FE4]/20 border border-[#2F2FE4]/45 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-200">
            {product.badge || product.category}
          </span>
          {product.discountPercent > 0 && (
            <span className="rounded-lg bg-[#2F2FE4] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-neon">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Visual */}
        <Link to={`/producto/${product.id}`} className="block overflow-hidden rounded-xl">
          <div style={{ perspective: '900px' }}>
            <motion.div
              animate={
                visualCamera === 'orbit'
                  ? { rotateY: [0, 360] }
                  : visualCamera === 'right'
                    ? { rotateY: -12, rotateX: 3 }
                    : undefined
              }
              transition={
                visualCamera === 'orbit'
                  ? { duration: 8, ease: 'linear', repeat: Infinity }
                  : { duration: 0.6, ease: 'easeOut' }
              }
              style={{ transformStyle: 'preserve-3d' }}
            >
              <ProductVisual
                visualType={product.visualType}
                sku={product.sku}
                className="h-44 transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </motion.div>
          </div>
        </Link>

        {/* Meta */}
        <div className="mt-3.5 flex items-center justify-between gap-2 text-[11px]">
          <span className="font-bold uppercase tracking-wider text-indigo-300">
            {product.partBrand}
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
            <Star className="h-3.5 w-3.5 fill-amber-300" />
            {product.rating.toFixed(1)}
            <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
          </span>
        </div>

        {/* Title & SKU */}
        <Link to={`/producto/${product.id}`}>
          <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-white group-hover:text-indigo-200 transition line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-[11px] text-slate-400">
          Ref: <span className="font-mono text-slate-300">{product.sku}</span> · {product.category}
        </p>

        {/* Compatibility */}
        <div className="mt-2.5 rounded-xl border border-[#2F2FE4]/20 bg-[#080616]/65 p-2.5 text-[11px]">
          <div className="flex items-center justify-between gap-1">
            <span className="text-slate-400">Compatibilidad:</span>
            {isCompatible ? (
              <span className="inline-flex items-center gap-1 font-bold text-emerald-300">
                <CheckCircle2 className="h-3 w-3" />
                Apta {activeBrand?.name}
              </span>
            ) : (
              <span className="text-slate-400">Otras marcas</span>
            )}
          </div>
          <p className="mt-1 truncate text-slate-300">
            {product.compatibleModels.slice(0, 2).join(', ')}
          </p>
        </div>
      </div>

      {/* Price & Actions */}
      <div className="mt-4 pt-3 border-t border-[#2F2FE4]/20">
        <div className="flex items-baseline justify-between gap-2">
          <div>
            {product.originalPrice && (
              <span className="block text-xs text-slate-400 line-through">
                {formatCOP(product.originalPrice)}
              </span>
            )}
            <span className="font-display text-2xl font-bold text-white">
              {formatCOP(product.price)}
            </span>
          </div>
          <span className="text-[11px] font-semibold text-indigo-200">
            {product.stockStatus}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-5 gap-2">
          <button
            type="button"
            onClick={() => addItem(product, 1, activeBrand?.name)}
            className="col-span-4 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-3 py-2.5 text-xs font-bold text-white shadow-neon transition hover:brightness-110 active:scale-95"
          >
            <ShoppingCart className="h-4 w-4" />
            Agregar al carrito
          </button>
          <Link
            to={`/producto/${product.id}`}
            aria-label={`Ver detalles de ${product.name}`}
            title="Ver detalles"
            className="col-span-1 flex items-center justify-center rounded-xl border border-[#2F2FE4]/40 bg-[#1A1953]/60 text-indigo-100 hover:bg-[#2F2FE4] hover:text-white transition"
          >
            <Eye className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
