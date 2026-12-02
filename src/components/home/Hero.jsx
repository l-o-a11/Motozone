import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Box, Sparkles, Gauge, ShieldCheck, RotateCcw } from 'lucide-react';

export default function Hero() {
  const stageRef = useRef(null);
  const bikeWrapRef = useRef(null);
  const skidMarkRef = useRef(null);
  const smokeRef = useRef(null);
  const speedStreakRef = useRef(null);
  const headlightFlashRef = useRef(null);
  const copyRef = useRef(null);

  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Copy smooth entrance on first load
      if (replayCount === 0) {
        tl.fromTo(
          copyRef.current,
          { opacity: 0, x: -28 },
          { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' },
          0
        );
      }

      // Reset initial positions for arrival choreography
      gsap.set(bikeWrapRef.current, {
        x: '-115%',
        y: -4,
        scale: 0.9,
        skewX: -7,
        rotate: -1.5,
        opacity: 0.25,
      });
      gsap.set(skidMarkRef.current, { scaleX: 0, opacity: 0, transformOrigin: 'left center' });
      gsap.set(smokeRef.current, { scale: 0.5, opacity: 0, x: -20 });
      gsap.set(speedStreakRef.current, { opacity: 0.9, x: -40 });
      gsap.set(headlightFlashRef.current, { opacity: 0, scale: 0.6 });

      // Phase 1: High-speed arrival from left
      tl.to(
        bikeWrapRef.current,
        {
          x: '3%',
          y: 0,
          scale: 1,
          skewX: 0,
          rotate: 0.5,
          opacity: 1,
          duration: 0.95,
          ease: 'power4.out',
        },
        0.1
      )
        // Speed streaks fade as bike decelerates
        .to(
          speedStreakRef.current,
          { opacity: 0.2, x: 35, duration: 0.9, ease: 'power2.out' },
          0.15
        )
        // Phase 2: Hard braking & tire skid mark ("marqueando")
        .to(
          skidMarkRef.current,
          { scaleX: 1, opacity: 0.95, duration: 0.52, ease: 'power2.out' },
          0.62
        )
        .to(
          bikeWrapRef.current,
          {
            x: '0%',
            y: 5,
            rotate: 2.6, // Front fork dive under braking
            duration: 0.28,
            ease: 'power2.inOut',
          },
          0.95
        )
        // Rear tire smoke / neon brake burst
        .to(
          smokeRef.current,
          { opacity: 0.85, scale: 1.3, x: -45, duration: 0.45, ease: 'power2.out' },
          0.8
        )
        .to(
          smokeRef.current,
          { opacity: 0, scale: 1.7, x: -75, duration: 0.65, ease: 'power1.out' },
          1.25
        )
        // Headlight flash at lock-in
        .to(
          headlightFlashRef.current,
          { opacity: 0.9, scale: 1.25, duration: 0.22, ease: 'power2.out' },
          1.12
        )
        .to(
          headlightFlashRef.current,
          { opacity: 0.35, scale: 1, duration: 0.45, ease: 'power2.out' },
          1.34
        )
        // Phase 3: Settling into parked stance ("parqueando")
        .to(
          bikeWrapRef.current,
          {
            y: 0,
            rotate: 0,
            duration: 0.48,
            ease: 'elastic.out(1, 0.65)',
          },
          1.23
        );
    }, stageRef);

    return () => ctx.revert();
  }, [replayCount]);

  return (
    <section
      id="top"
      ref={stageRef}
      className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      <div className="pointer-events-none absolute top-1/2 right-0 h-[480px] w-[620px] -translate-y-1/2 rounded-full bg-[#2F2FE4]/20 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Copy Column */}
          <div ref={copyRef} className="lg:col-span-6 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2F2FE4]/50 bg-[#1A1953]/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#2F2FE4]" />
              Ingeniería Multimarca · Agusta Bravo 1000 RR
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl text-glow-blue">
              TU MOTO.
              <br />
              <span className="bg-gradient-to-r from-[#2F2FE4] via-indigo-300 to-white bg-clip-text text-transparent">
                TUS REPUESTOS.
              </span>
              <br />
              TU ESTILO.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Encuentra el repuesto perfecto para llevar tu motocicleta al siguiente nivel. Explora cada vista especializada, selecciona tu marca y compra piezas compatibles en tiempo real.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/repuestos"
                className="fluid-sweep inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2F2FE4] to-[#162E93] px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-neon-strong transition hover:brightness-110 active:scale-95"
              >
                EXPLORAR REPUESTOS
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/explorador"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#2F2FE4]/60 bg-[#1A1953]/55 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-[#2F2FE4]/30 hover:shadow-neon active:scale-95"
              >
                <Box className="h-4 w-4 text-indigo-300" />
                EXPLORAR EN 3D
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-3 max-w-lg">
              <div className="rounded-xl border border-[#2F2FE4]/25 bg-[#1A1953]/30 p-3 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">18</p>
                <p className="text-[11px] text-slate-300">Zonas interactivas</p>
              </div>
              <div className="rounded-xl border border-[#2F2FE4]/25 bg-[#1A1953]/30 p-3 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">11</p>
                <p className="text-[11px] text-slate-300">Marcas líderes</p>
              </div>
              <div className="rounded-xl border border-[#2F2FE4]/25 bg-[#1A1953]/30 p-3 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">100%</p>
                <p className="text-[11px] text-slate-300">Compatibilidad filtrada</p>
              </div>
            </div>
          </div>

          {/* Visual Showcase Column: Arrival + Tire Mark Braking + Parking */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden rounded-3xl border border-[#2F2FE4]/45 bg-gradient-to-br from-[#1A1953]/50 via-[#080616]/95 to-[#080616] p-3 shadow-card-blue">
              {/* Top Telemetry & Replay */}
              <div className="relative z-30 mb-2 flex items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2 rounded-xl border border-[#2F2FE4]/50 bg-[#080616]/85 px-3 py-1.5 text-xs backdrop-blur-md">
                  <Gauge className="h-4 w-4 text-[#2F2FE4]" />
                  <span className="font-display font-bold tracking-wider text-white">
                    AGUSTA BRAVO 1000 RR
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setReplayCount((c) => c + 1)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#2F2FE4]/45 bg-[#1A1953]/70 px-3 py-1.5 text-[11px] font-bold text-indigo-100 hover:bg-[#2F2FE4] hover:text-white transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Repetir llegada
                </button>
              </div>

              {/* Asphalt stage with tire skid mark */}
              <div className="relative overflow-hidden rounded-2xl bg-[#080616] pt-2 pb-7">
                {/* Speed motion streaks */}
                <svg
                  ref={speedStreakRef}
                  viewBox="0 0 640 360"
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                >
                  <line x1="20" y1="120" x2="290" y2="120" stroke="#2F2FE4" strokeWidth="2" strokeOpacity="0.7" />
                  <line x1="40" y1="175" x2="360" y2="175" stroke="#818CF8" strokeWidth="1.5" strokeOpacity="0.6" />
                  <line x1="10" y1="230" x2="260" y2="230" stroke="#2F2FE4" strokeWidth="2.2" strokeOpacity="0.7" />
                </svg>

                {/* Arriving & Braking Motorcycle */}
                <div ref={bikeWrapRef} className="relative z-20 will-change-transform">
                  <img
                    src="/images/agusta-bravo-1000rr.jpg"
                    alt="Agusta Bravo 1000 RR llegando y marcando pista"
                    className="w-full h-auto object-cover select-none"
                  />

                  {/* Headlight flash beam */}
                  <div
                    ref={headlightFlashRef}
                    className="pointer-events-none absolute right-[13%] top-[36%] h-16 w-28 rounded-full bg-[#2F2FE4]/70 blur-xl"
                  />

                  {/* Rear tire brake smoke/mist */}
                  <div
                    ref={smokeRef}
                    className="pointer-events-none absolute left-[14%] bottom-[10%] h-14 w-28 rounded-full bg-gradient-to-r from-[#2F2FE4]/50 via-indigo-300/35 to-transparent blur-xl"
                  />
                </div>

                {/* Glowing Tire Skid Mark ("marqueando") on the asphalt floor */}
                <div
                  ref={skidMarkRef}
                  className="pointer-events-none absolute bottom-5 left-[4%] z-10 h-3 w-[68%] rounded-full bg-gradient-to-r from-transparent via-[#2F2FE4]/80 to-[#2F2FE4] blur-[1.5px] shadow-[0_0_18px_rgba(47,47,228,0.85)]"
                />
                <div className="pointer-events-none absolute bottom-4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2F2FE4]/40 to-transparent" />

                <div className="absolute bottom-2 right-3 z-30 hidden sm:flex items-center gap-2 rounded-xl border border-[#2F2FE4]/40 bg-[#080616]/85 px-3 py-1 text-[11px] text-indigo-200 backdrop-blur-md">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                  Llegada dinámica y huella de frenado activa
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
