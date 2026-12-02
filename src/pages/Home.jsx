import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Award,
  Wrench,
  Sparkles,
  Tag,
  PhoneCall,
  ArrowUpRight,
} from 'lucide-react';
import Hero from '../components/home/Hero';
import MotorcycleSelector from '../components/motorcycle/MotorcycleSelector';
import { useFluidAnimations } from '../hooks/useFluidAnimations';

const PORTAL_VIEWS = [
  {
    title: 'Explorador 2D / 3D',
    subtitle: 'Toca las 18 partes de la Agusta Bravo 1000 RR y compra directo.',
    to: '/explorador',
    Icon: Box,
    badge: 'Principal',
  },
  {
    title: 'Marcas',
    subtitle: 'Animación de fotogramas de las 11 marcas y sus modelos.',
    to: '/marcas',
    Icon: Award,
    badge: 'Fotogramas',
  },
  {
    title: 'Repuestos',
    subtitle: 'Secuencia cinemática de apertura y catálogo técnico completo.',
    to: '/repuestos',
    Icon: Wrench,
    badge: 'Cinemática',
  },
  {
    title: 'Accesorios',
    subtitle: 'Escenario con movimiento de cámara para cascos, espejos y cockpit.',
    to: '/accesorios',
    Icon: Sparkles,
    badge: 'Cámara 3D',
  },
  {
    title: 'Ofertas',
    subtitle: 'Barrido dinámico de cámara sobre piezas con descuento racing.',
    to: '/ofertas',
    Icon: Tag,
    badge: 'Cámara 3D',
  },
  {
    title: 'Contacto',
    subtitle: 'Asesoría técnica de compatibilidad y sedes de despacho.',
    to: '/contacto',
    Icon: PhoneCall,
    badge: 'Soporte',
  },
];

export default function Home() {
  const pageRef = useRef(null);
  useFluidAnimations(pageRef);

  return (
    <div ref={pageRef} className="relative z-10">
      <Hero />

      {/* Quick Vehicle Selector on Home */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="fluid-reveal">
          <MotorcycleSelector />
        </div>
      </section>

      {/* Dedicated Views Directory (Multi-page architecture) */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="fluid-reveal mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#2F2FE4]">
              Experiencia por Módulos
            </span>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
              Explora Cada Vista Especializada
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Cada apartado cuenta con su propia página, dirección visual y animación dedicada.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PORTAL_VIEWS.map(({ title, subtitle, to, Icon, badge }) => (
            <Link
              key={to}
              to={to}
              className="glass-card fluid-reveal fluid-sweep group flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F2FE4] to-[#162E93] text-white shadow-neon">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#2F2FE4]/45 bg-[#1A1953]/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                    {badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-indigo-200 transition">
                  {title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {subtitle}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#2F2FE4]/20 pt-3 text-xs font-bold text-indigo-300 group-hover:text-white">
                <span>Abrir vista</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
