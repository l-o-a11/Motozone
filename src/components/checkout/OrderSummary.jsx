import React from 'react';
import { Truck } from 'lucide-react';
import { formatCOP } from '../../utils/formatters';

export default function OrderSummary({ items, subtotal, shippingQuote }) {
  const total = subtotal + shippingQuote.cost;

  return (
    <aside className="glass-panel rounded-2xl p-6 space-y-5">
      <h2 className="font-display text-2xl font-bold text-white">
        Resumen de Compra
      </h2>

      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-3 rounded-xl border border-[#2F2FE4]/25 bg-[#080616]/70 p-3"
          >
            <div className="min-w-0">
              <p className="text-xs font-bold text-white line-clamp-1">{item.name}</p>
              <p className="text-[11px] text-slate-400">
                {item.sku} · Cant: {item.quantity}
              </p>
            </div>
            <span className="shrink-0 font-display text-sm font-bold text-indigo-200">
              {formatCOP(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[#2F2FE4]/30 bg-[#1A1953]/35 p-3.5 text-xs">
        <div className="flex items-center gap-2 font-bold text-indigo-200">
          <Truck className="h-4 w-4 text-[#2F2FE4]" />
          {shippingQuote.carrier}
        </div>
        <p className="mt-1 text-slate-300">
          Entrega estimada: {shippingQuote.estimatedDays}
        </p>
      </div>

      <div className="space-y-2 border-t border-[#2F2FE4]/25 pt-4 text-sm">
        <div className="flex justify-between text-slate-300">
          <span>Subtotal repuestos</span>
          <span className="font-semibold text-white">{formatCOP(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-300">
          <span>Costo de envío</span>
          <span className="font-semibold text-white">
            {shippingQuote.freeShippingApplied ? 'GRATIS' : formatCOP(shippingQuote.cost)}
          </span>
        </div>
        <div className="flex justify-between border-t border-[#2F2FE4]/30 pt-3 text-lg font-bold text-white">
          <span>Total a pagar</span>
          <span className="font-display text-2xl text-[#2F2FE4] bg-white/95 px-2.5 py-0.5 rounded-lg">
            {formatCOP(total)}
          </span>
        </div>
      </div>
    </aside>
  );
}
