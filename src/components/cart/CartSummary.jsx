import React from 'react';
import { formatCOP } from '../../utils/formatters';
import { FREE_SHIPPING_THRESHOLD } from '../../services/shippingService';

export default function CartSummary({ subtotal, onCheckout, onContinue, onClear }) {
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="border-t border-[#2F2FE4]/30 bg-[#080616]/95 p-5 space-y-4">
      <div className="rounded-xl border border-[#2F2FE4]/25 bg-[#1A1953]/35 p-3 text-[11px] text-indigo-200">
        {remainingForFreeShipping === 0 ? (
          <span className="font-bold text-emerald-300">
            Envío prioritario nacional incluido en tu pedido.
          </span>
        ) : (
          <span>
            Te faltan <strong className="text-white">{formatCOP(remainingForFreeShipping)}</strong> para envío prioritario gratuito.
          </span>
        )}
      </div>

      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between text-slate-300">
          <span>Subtotal</span>
          <span className="font-semibold text-white">{formatCOP(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate-400 text-xs">
          <span>Envío estimado</span>
          <span>Se calcula en el checkout</span>
        </div>
        <div className="flex justify-between border-t border-[#2F2FE4]/25 pt-2 text-base font-bold text-white">
          <span>Total estimado</span>
          <span className="font-display text-xl text-indigo-200">{formatCOP(subtotal)}</span>
        </div>
      </div>

      <div className="space-y-2">
        <button
          type="button"
          onClick={onCheckout}
          className="fluid-sweep w-full rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-neon transition hover:brightness-110"
        >
          Finalizar Compra (Checkout)
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onContinue}
            className="rounded-xl border border-[#2F2FE4]/35 bg-[#1A1953]/40 py-2.5 text-xs font-semibold text-slate-200 hover:text-white"
          >
            Continuar comprando
          </button>
          <button
            type="button"
            onClick={onClear}
            className="rounded-xl border border-red-500/30 bg-red-500/10 py-2.5 text-xs font-semibold text-red-200 hover:bg-red-500/20"
          >
            Vaciar carrito
          </button>
        </div>
      </div>
    </div>
  );
}
