import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { calculateShippingQuote, COLOMBIA_DEPARTMENTS } from '../services/shippingService';
import { prepareOrderPayload } from '../services/paymentService';
import { formatCOP } from '../utils/formatters';
import CheckoutForm from '../components/checkout/CheckoutForm';
import OrderSummary from '../components/checkout/OrderSummary';

export default function Checkout() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const [form, setForm] = useState({
    nombre: '',
    documento: '',
    telefono: '',
    email: '',
    departamento: COLOMBIA_DEPARTMENTS[0].name,
    ciudad: COLOMBIA_DEPARTMENTS[0].cities[0],
    direccion: '',
    metodoPago: 'contraentrega',
  });

  const [submittedOrder, setSubmittedOrder] = useState(null);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const shippingQuote = useMemo(
    () => calculateShippingQuote(form.departamento, subtotal),
    [form.departamento, subtotal]
  );

  const handleFieldChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = prepareOrderPayload({
      customer: form,
      items,
      shippingQuote,
      subtotal,
      total: subtotal + shippingQuote.cost,
      paymentMethod: form.metodoPago,
    });
    setSubmittedOrder(payload);
    clearCart();
  };

  if (submittedOrder) {
    return (
      <div className="relative z-10 mx-auto max-w-3xl px-4 pt-32 pb-20">
        <div className="glass-panel rounded-3xl p-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-300">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold text-white">
            Orden Generada en Modo Demostración
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Referencia de orden: <strong className="font-mono text-indigo-200">{submittedOrder.orderDraftId}</strong>
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Estado de pasarela: {submittedOrder.paymentGatewayStatus} · Total calculado: {formatCOP(submittedOrder.total)}
          </p>

          <div className="mt-6 rounded-2xl border border-[#2F2FE4]/30 bg-[#080616]/85 p-4 text-left text-xs text-slate-300 space-y-1">
            <p><strong className="text-white">Cliente:</strong> {submittedOrder.customer.nombre} (Doc: {submittedOrder.customer.documento})</p>
            <p><strong className="text-white">Entrega:</strong> {submittedOrder.customer.direccion}, {submittedOrder.customer.ciudad} — {submittedOrder.customer.departamento}</p>
            <p><strong className="text-white">Transportadora:</strong> {submittedOrder.shipping.carrier} ({submittedOrder.shipping.estimatedDays})</p>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/catalogo"
              className="rounded-xl bg-[#2F2FE4] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-neon"
            >
              Volver al Catálogo
            </Link>
            <Link
              to="/"
              className="rounded-xl border border-[#2F2FE4]/40 bg-[#1A1953]/60 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white"
            >
              Ir al Inicio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="relative z-10 mx-auto max-w-2xl px-4 pt-36 pb-20 text-center">
        <div className="glass-panel rounded-2xl p-10">
          <ShoppingBag className="mx-auto h-12 w-12 text-[#2F2FE4]" />
          <h1 className="mt-4 font-display text-3xl font-bold text-white">
            No tienes productos en el carrito
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Agrega repuestos desde el explorador 2D/3D o el catálogo antes de proceder al checkout.
          </p>
          <Link
            to="/catalogo"
            className="mt-6 inline-block rounded-xl bg-[#2F2FE4] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-neon"
          >
            Explorar Repuestos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
      <Link
        to="/catalogo"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-300 hover:text-white transition mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Seguir comprando
      </Link>

      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
        Finalizar Compra
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <CheckoutForm
            form={form}
            onChange={handleFieldChange}
            onSubmit={handleSubmit}
          />
        </div>
        <div className="lg:col-span-5">
          <OrderSummary
            items={items}
            subtotal={subtotal}
            shippingQuote={shippingQuote}
          />
        </div>
      </div>
    </div>
  );
}
