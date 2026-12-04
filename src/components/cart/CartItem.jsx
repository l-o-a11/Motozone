import React from 'react';
import { Trash2, Plus, Minus } from 'lucide-react';
import { formatCOP } from '../../utils/formatters';
import ProductVisual from '../products/ProductVisual';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="flex gap-3 rounded-xl border border-[#2F2FE4]/30 bg-[#1A1953]/35 p-3">
      <ProductVisual visualType={item.visualType} productId={item.id} className="h-20 w-20 shrink-0" />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-xs font-bold text-white leading-snug line-clamp-2">
            {item.name}
          </h4>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Eliminar ${item.name}`}
            className="rounded-lg p-1 text-slate-400 hover:bg-red-500/20 hover:text-red-300 transition"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <p className="mt-0.5 font-mono text-[10px] text-slate-400">
          Ref: {item.sku}
        </p>
        <p className="mt-0.5 truncate text-[10px] text-indigo-300">
          Compatibilidad: {item.addedForBike || item.compatibleModels?.[0]}
        </p>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center rounded-lg border border-[#2F2FE4]/40 bg-[#080616]/80">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="p-1.5 text-slate-300 hover:text-white"
              aria-label="Disminuir cantidad"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-2 text-xs font-bold text-white">{item.quantity}</span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="p-1.5 text-slate-300 hover:text-white"
              aria-label="Aumentar cantidad"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <span className="font-display text-base font-bold text-white">
            {formatCOP(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
