import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  CheckCircle2,
  ArrowUpRight,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { MOTORCYCLE_PARTS, PART_SYSTEM_GROUPS } from '../../data/motorcycleParts';
import { PRODUCTS } from '../../data/products';
import { BRANDS } from '../../data/brands';
import { MOTORCYCLES } from '../../data/motorcycles';
import { useCartStore } from '../../store/cartStore';
import { formatCOP } from '../../utils/formatters';
import ProductVisual from '../products/ProductVisual';

export default function PartDetails({ selectedPartId }) {
  const selectedVehicle = useCartStore((s) => s.selectedVehicle);
  const addItem = useCartStore((s) => s.addItem);

  const part = MOTORCYCLE_PARTS.find((p) => p.id === selectedPartId) || MOTORCYCLE_PARTS[0];
  const group = PART_SYSTEM_GROUPS.find((g) => g.id === part.systemGroup);

  const activeBrand = BRANDS.find((b) => b.id === selectedVehicle.brandId);
  const activeModel = MOTORCYCLES.find((m) => m.id === selectedVehicle.modelId);
  const activeBikeLabel = `${activeBrand?.name || ''} ${activeModel?.name || ''} (${selectedVehicle.year})`;

  const partProducts = PRODUCTS.filter((p) => p.partId === part.id);
  const compatibleProducts = partProducts.filter((p) =>
    p.compatibleBrands.includes(selectedVehicle.brandId)
  );
  const otherProducts = partProducts.filter(
    (p) => !p.compatibleBrands.includes(selectedVehicle.brandId)
  );

  return (
    <aside className="glass-panel flex flex-col rounded-2xl p-4 sm:p-5 h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={part.id}
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.25 }}
          className="flex flex-col h-full"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 border-b border-[#2F2FE4]/25 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2F2FE4] text-xs font-bold text-white shadow-neon">
                  {part.number}
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    group?.badgeClass || ''
                  }`}
                >
                  {group?.label}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                {part.name}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {part.description}
              </p>
            </div>
          </div>

          {/* Active bike fitment indicator */}
          <div className="mt-3 rounded-xl border border-[#2F2FE4]/30 bg-[#080616]/75 px-3 py-2.5 text-xs">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
              Compatibilidad evaluada para:
            </p>
            <p className="mt-0.5 font-semibold text-white">
              {activeBikeLabel} · {selectedVehicle.displacement}
            </p>
          </div>

          {/* Product List for Part */}
          <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1 max-h-[430px]">
            {compatibleProducts.length > 0 ? (
              compatibleProducts.map((product) => (
                <div
                  key={product.id}
                  className="rounded-xl border border-[#2F2FE4]/35 bg-[#1A1953]/35 p-3 transition hover:border-[#2F2FE4]"
                >
                  <div className="flex gap-3">
                    <ProductVisual
                      visualType={product.visualType}
                      className="h-20 w-20 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
                          {product.partBrand}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" />
                          Compatible
                        </span>
                      </div>
                      <h4 className="mt-0.5 text-sm font-bold text-white leading-snug">
                        {product.name}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        Ref: {product.sku} · {product.stockStatus}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="font-display text-lg font-bold text-white">
                          {formatCOP(product.price)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <Link
                            to={`/producto/${product.id}`}
                            className="rounded-lg border border-[#2F2FE4]/40 bg-[#080616]/70 p-1.5 text-indigo-200 hover:bg-[#162E93] hover:text-white transition"
                            title="Ver ficha técnica"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => addItem(product, 1, activeBikeLabel)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2F2FE4] px-3 py-1.5 text-xs font-bold text-white shadow-neon hover:brightness-110 active:scale-95 transition"
                          >
                            <ShoppingCart className="h-3.5 w-3.5" />
                            Agregar
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs text-amber-100">
                <div className="flex items-center gap-2 font-bold">
                  <ShieldAlert className="h-4 w-4 text-amber-300" />
                  Sin coincidencia directa para {activeBrand?.name} en esta subparte
                </div>
                <p className="mt-1 text-slate-300">
                  Puedes revisar alternativas universales o cambiar la marca en el selector.
                </p>
              </div>
            )}

            {otherProducts.length > 0 && (
              <div className="pt-2">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  Otras referencias de {part.name}
                </p>
                {otherProducts.map((product) => (
                  <div
                    key={product.id}
                    className="mb-2 rounded-xl border border-[#2F2FE4]/20 bg-[#080616]/60 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-slate-100">
                          {product.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {product.partBrand} · {formatCOP(product.price)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addItem(product, 1, activeBikeLabel)}
                        className="shrink-0 rounded-lg border border-[#2F2FE4]/50 bg-[#1A1953]/70 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#2F2FE4]"
                      >
                        + Carrito
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer link to full filtered catalog */}
          <Link
            to={`/catalogo?categoria=${encodeURIComponent(part.catalogCategory)}&marca=${selectedVehicle.brandId}`}
            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-[#2F2FE4]/40 bg-[#1A1953]/50 py-2.5 text-xs font-bold text-indigo-100 transition hover:bg-[#2F2FE4] hover:text-white"
          >
            <Layers className="h-4 w-4" />
            Ver todo en {part.catalogCategory}
          </Link>
        </motion.div>
      </AnimatePresence>
    </aside>
  );
}
