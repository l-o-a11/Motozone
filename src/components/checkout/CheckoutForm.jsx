import React from 'react';
import { CreditCard, Info } from 'lucide-react';
import { COLOMBIA_DEPARTMENTS } from '../../services/shippingService';
import { PAYMENT_METHODS } from '../../services/paymentService';

export default function CheckoutForm({ form, onChange, onSubmit }) {
  const activeDept = COLOMBIA_DEPARTMENTS.find((d) => d.name === form.departamento);
  const cities = activeDept?.cities || [];

  return (
    <form onSubmit={onSubmit} className="glass-panel rounded-2xl p-6 space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-white">
          Datos de Entrega y Facturación
        </h2>
        <p className="mt-1 text-xs text-slate-300">
          Completa los datos para generar el resumen de pedido y calcular el envío nacional.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-bold text-indigo-200">
            Nombre completo *
          </label>
          <input
            type="text"
            required
            value={form.nombre}
            onChange={(e) => onChange('nombre', e.target.value)}
            placeholder="Ej. Camilo Andrés Restrepo"
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-indigo-200">
            Número de documento (CC / NIT) *
          </label>
          <input
            type="text"
            required
            value={form.documento}
            onChange={(e) => onChange('documento', e.target.value)}
            placeholder="Ej. 1037654321"
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-indigo-200">
            Teléfono / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={form.telefono}
            onChange={(e) => onChange('telefono', e.target.value)}
            placeholder="Ej. 300 555 0199"
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-bold text-indigo-200">
            Correo electrónico *
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => onChange('email', e.target.value)}
            placeholder="pilot@correo.com"
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-indigo-200">
            Departamento *
          </label>
          <select
            required
            value={form.departamento}
            onChange={(e) => {
              const nextDept = e.target.value;
              const nextCities =
                COLOMBIA_DEPARTMENTS.find((d) => d.name === nextDept)?.cities || [];
              onChange('departamento', nextDept);
              onChange('ciudad', nextCities[0] || '');
            }}
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
          >
            {COLOMBIA_DEPARTMENTS.map((dept) => (
              <option key={dept.name} value={dept.name}>
                {dept.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-bold text-indigo-200">
            Ciudad *
          </label>
          <select
            required
            value={form.ciudad}
            onChange={(e) => onChange('ciudad', e.target.value)}
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
          >
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="mb-1.5 block text-xs font-bold text-indigo-200">
            Dirección de entrega *
          </label>
          <input
            type="text"
            required
            value={form.direccion}
            onChange={(e) => onChange('direccion', e.target.value)}
            placeholder="Carrera 43A # 10-20, Apto 402"
            className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
          />
        </div>
      </div>

      {/* Payment Methods */}
      <div className="pt-2 border-t border-[#2F2FE4]/25">
        <h3 className="flex items-center gap-2 font-display text-lg font-bold text-white mb-3">
          <CreditCard className="h-4 w-4 text-[#2F2FE4]" />
          Método de Pago
        </h3>

        <div className="space-y-2.5">
          {PAYMENT_METHODS.map((method) => (
            <label
              key={method.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition ${
                form.metodoPago === method.id
                  ? 'border-[#2F2FE4] bg-[#2F2FE4]/20 shadow-neon'
                  : 'border-[#2F2FE4]/25 bg-[#080616]/70 hover:border-[#2F2FE4]/60'
              }`}
            >
              <input
                type="radio"
                name="metodoPago"
                value={method.id}
                checked={form.metodoPago === method.id}
                onChange={(e) => onChange('metodoPago', e.target.value)}
                className="mt-1 accent-[#2F2FE4]"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">{method.name}</span>
                  <span className="rounded-md bg-[#1A1953] px-2 py-0.5 text-[10px] font-semibold text-indigo-200">
                    {method.configured ? 'Reserva directa' : 'Requiere credenciales API'}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-300">{method.description}</p>
              </div>
            </label>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3 text-xs text-amber-100">
          <Info className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" />
          <p>
            Integración preparada sin cobro real: al confirmar se genera el borrador técnico del pedido (<code className="text-white">orderPayload</code>) listo para conectar llaves de Wompi, MercadoPago o ERP.
          </p>
        </div>
      </div>

      <button
        type="submit"
        className="fluid-sweep w-full rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-neon-strong transition hover:brightness-110"
      >
        Generar Orden y Preparar Envío
      </button>
    </form>
  );
}
