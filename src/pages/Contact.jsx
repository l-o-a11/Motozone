import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Mail, MapPin, Phone, Clock, CheckCircle2, Send } from 'lucide-react';
import { BRANDS } from '../data/brands';

export default function Contact() {
  const pageRef = useRef(null);
  const headerRef = useRef(null);
  const sweepLineRef = useRef(null);
  const infoColRef = useRef(null);
  const formColRef = useRef(null);

  const [form, setForm] = useState({
    nombre: '',
    correo: '',
    marcaMoto: BRANDS[0].name,
    mensaje: '',
  });
  const [sent, setSent] = useState(false);

  // Animación de movimiento al entrar en Contacto
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      gsap.set(sweepLineRef.current, { scaleX: 0, transformOrigin: 'left center', opacity: 0.9 });
      gsap.set(headerRef.current, { y: -24, opacity: 0 });
      gsap.set(infoColRef.current, { x: -48, opacity: 0 });
      gsap.set(formColRef.current, { x: 48, opacity: 0 });

      tl.to(sweepLineRef.current, { scaleX: 1, duration: 0.65, ease: 'power3.out' }, 0)
        .to(headerRef.current, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, 0.08)
        .to(infoColRef.current, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.18)
        .to(formColRef.current, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, 0.24)
        .to(sweepLineRef.current, { opacity: 0.35, duration: 0.5 }, 0.75);
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div ref={pageRef} className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8 overflow-hidden">
      {/* Aerodynamic entry bar */}
      <div
        ref={sweepLineRef}
        className="mb-6 h-0.5 w-full rounded-full bg-gradient-to-r from-[#2F2FE4] via-indigo-300 to-transparent shadow-neon"
      />

      <div ref={headerRef} className="mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
          Soporte Especializado
        </span>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
          Contacto y Asesoría Técnica
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
          ¿Necesitas confirmar compatibilidad de un repuesto o cotizar una referencia bajo pedido? Escríbenos y valida tus datos técnicos.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Info cards */}
        <div ref={infoColRef} className="lg:col-span-5 space-y-4">
          <div className="glass-panel rounded-2xl p-6 space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F2FE4]/25 border border-[#2F2FE4]/50 text-indigo-200">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Línea Técnica</h3>
                <p className="text-sm text-slate-300">+57 (604) 444-3010</p>
                <p className="text-xs text-slate-400">Asesoría en torque, medidas OEM y frenado</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F2FE4]/25 border border-[#2F2FE4]/50 text-indigo-200">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Correo Comercial</h3>
                <p className="text-sm text-slate-300">soporte@motozone3d.demo</p>
                <p className="text-xs text-slate-400">Canal demostrativo de atención al cliente</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F2FE4]/25 border border-[#2F2FE4]/50 text-indigo-200">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Centros de Despacho</h3>
                <p className="text-sm text-slate-300">Medellín (El Poblado) & Bogotá (Zona 7 de Agosto)</p>
                <p className="text-xs text-slate-400">Cobertura nacional en todos los departamentos</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F2FE4]/25 border border-[#2F2FE4]/50 text-indigo-200">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">Horario de Atención</h3>
                <p className="text-sm text-slate-300">Lunes a Sábado: 8:00 a.m. – 6:30 p.m.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div ref={formColRef} className="lg:col-span-7">
          {sent ? (
            <div className="glass-panel rounded-2xl p-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
              <h2 className="mt-4 font-display text-2xl font-bold text-white">
                Consulta registrada en modo demostración
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Recibimos tu solicitud para <strong className="text-white">{form.marcaMoto}</strong> a nombre de {form.nombre}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm({ nombre: '', correo: '', marcaMoto: BRANDS[0].name, mensaje: '' });
                }}
                className="mt-6 rounded-xl bg-[#2F2FE4] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-neon"
              >
                Enviar otra consulta
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="font-display text-2xl font-bold text-white">
                Enviar Consulta Técnica
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-indigo-200">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.nombre}
                    onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-indigo-200">
                    Correo electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.correo}
                    onChange={(e) => setForm((f) => ({ ...f, correo: e.target.value }))}
                    placeholder="correo@ejemplo.com"
                    className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-indigo-200">
                  Marca de motocicleta
                </label>
                <select
                  value={form.marcaMoto}
                  onChange={(e) => setForm((f) => ({ ...f, marcaMoto: e.target.value }))}
                  className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
                >
                  {BRANDS.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-indigo-200">
                  Detalle de la consulta *
                </label>
                <textarea
                  rows="4"
                  required
                  value={form.mensaje}
                  onChange={(e) => setForm((f) => ({ ...f, mensaje: e.target.value }))}
                  placeholder="Modelo, año, cilindraje y pieza que necesitas consultar..."
                  className="w-full rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/90 px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#2F2FE4]"
                />
              </div>

              <button
                type="submit"
                className="fluid-sweep inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-neon"
              >
                <Send className="h-4 w-4" />
                Enviar Consulta
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
