import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, Box, Sparkles, Gauge, RotateCcw } from 'lucide-react';

const MotorcycleHeroModel = lazy(() => import('./MotorcycleHeroModel'));

export default function Hero() {
  const stageRef = useRef(null);
  const bikeWrapRef = useRef(null);
  const skidMarkRef = useRef(null);
  const smokeRef = useRef(null);
  const speedStreakRef = useRef(null);
  const headlightFlashRef = useRef(null);
  const copyRef = useRef(null);

  const [replayCount, setReplayCount] = useState(0);
  const show3D = true;
  const [modelLoaded, setModelLoaded] = useState(false);
  const [animationStarted, setAnimationStarted] = useState(false);
  const markModelLoaded = useCallback(() => setModelLoaded(true), []);

  useEffect(() => {
    if (!modelLoaded) return undefined;
    const finalScale = window.innerWidth < 768 ? 0.9 : 1.15;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setAnimationStarted(true) });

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
        x: -window.innerWidth * 0.24,
        y: 0,
        z: -720,
        scale: finalScale * 0.32,
        skewX: -6,
        rotate: -1.5,
        rotateY: -8,
        opacity: 0,
        filter: 'blur(4px)',
        transformPerspective: 1000,
      });
      gsap.set(skidMarkRef.current, { scaleX: 0, opacity: 0, transformOrigin: 'left center' });
      gsap.set(smokeRef.current, { scale: 0.5, opacity: 0, x: -20 });
      gsap.set(speedStreakRef.current, { opacity: 0.9, x: -40 });
      gsap.set(headlightFlashRef.current, { opacity: 0, scale: 0.6 });

      // Phase 1: the actual 3D bike approaches from deep in the scene.
      tl.to(
        bikeWrapRef.current,
        {
          x: window.innerWidth * 0.12,
          y: 0,
          z: -90,
          scale: finalScale * 0.82,
          skewX: -1,
          rotate: 0.5,
          rotateY: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1.05,
          ease: 'power2.in',
        },
        0.1
      )
        // Speed streaks fade as bike decelerates
        .to(
          speedStreakRef.current,
          { opacity: 0.2, x: 50, duration: 0.8, ease: 'power2.out' },
          0.25
        )
        // Phase 2: Hard braking & tire skid mark ("marqueando")
        .to(
          skidMarkRef.current,
          { scaleX: 1, opacity: 0.95, duration: 0.55, ease: 'power2.out' },
          1.02
        )
        .to(
          bikeWrapRef.current,
          {
            x: window.innerWidth * 0.02,
            y: 7,
            z: 0,
            scale: finalScale,
            rotate: 3.2,
            duration: 0.62,
            ease: 'power3.out',
          },
          1.0
        )
        // Rear tire smoke / neon brake burst
        .to(
          smokeRef.current,
          { opacity: 0.85, scale: 1.35, x: -45, duration: 0.45, ease: 'power2.out' },
          1.05
        )
        .to(
          smokeRef.current,
          { opacity: 0, scale: 1.7, x: -75, duration: 0.65, ease: 'power1.out' },
          1.5
        )
        // Headlight flash at lock-in
        .to(
          headlightFlashRef.current,
          { opacity: 0.9, scale: 1.25, duration: 0.22, ease: 'power2.out' },
          1.25
        )
        .to(
          headlightFlashRef.current,
          { opacity: 0.35, scale: 1, duration: 0.45, ease: 'power2.out' },
          1.47
        )
        // Phase 3: Settling into parked stance ("parqueando")
        .to(
          bikeWrapRef.current,
          {
            y: window.innerWidth < 768 ? 16 : 40,
            z: 0,
            rotate: 0,
            duration: 0.35,
            ease: 'elastic.out(1, 0.65)',
          },
          1.62
        );
    }, stageRef);

    return () => ctx.revert();
  }, [modelLoaded, replayCount]);

  return (
    <section
      id="top"
      ref={stageRef}
      className="relative overflow-visible pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20"
    >
      {!animationStarted && (
        <div className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-[#05040f]">
          <div className="intro-camera-entry absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,_rgba(47,47,228,0.32),_transparent_48%)]">
            <div className="text-center">
              <div className="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-indigo-300 to-transparent" />
              <p className="font-display text-3xl font-black uppercase tracking-[0.32em] text-white sm:text-5xl">Motozone</p>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.42em] text-indigo-300">Agusta Bravo 1000 RR</p>
              <div className="mx-auto mt-8 h-1 w-36 overflow-hidden rounded-full bg-indigo-950">
                <div className="h-full w-1/2 animate-[intro-scan_1.1s_ease-in-out_infinite] rounded-full bg-[#5959ff] shadow-[0_0_16px_#5959ff]" />
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.22em] text-slate-500">Preparando experiencia 3D</p>
            </div>
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute top-1/2 right-0 h-[480px] w-[620px] -translate-y-1/2 rounded-full bg-[#2F2FE4]/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-12 z-0 h-[360px] sm:top-8 sm:h-[450px] lg:inset-x-auto lg:left-[30%] lg:right-0 lg:top-6 lg:h-[560px] lg:w-[70%]">
          <svg ref={speedStreakRef} viewBox="0 0 1200 560" className="absolute inset-0 h-full w-full opacity-30">
            <line x1="80" y1="160" x2="510" y2="160" stroke="#2F2FE4" strokeWidth="2" strokeOpacity="0.7" />
            <line x1="120" y1="270" x2="650" y2="270" stroke="#818CF8" strokeWidth="1.5" strokeOpacity="0.6" />
            <line x1="50" y1="380" x2="440" y2="380" stroke="#2F2FE4" strokeWidth="2.2" strokeOpacity="0.7" />
          </svg>
          <div ref={bikeWrapRef} className="absolute inset-0 z-10 will-change-transform">
            <div className="relative h-full w-full">
              {show3D && (
                <Suspense fallback={null}>
                  <MotorcycleHeroModel onLoaded={markModelLoaded} className="absolute inset-0" />
                </Suspense>
              )}
            </div>
            <div ref={headlightFlashRef} className="pointer-events-none absolute right-[20%] top-[35%] h-20 w-36 rounded-full bg-[#2F2FE4]/70 blur-xl" />
            <div ref={smokeRef} className="pointer-events-none absolute left-[16%] bottom-[13%] h-16 w-36 rounded-full bg-gradient-to-r from-[#2F2FE4]/50 via-indigo-300/35 to-transparent blur-xl" />
          </div>
          <div ref={skidMarkRef} className="absolute bottom-[12%] left-[4%] z-10 h-3 w-[68%] origin-left scale-x-0 rounded-full bg-gradient-to-r from-transparent via-[#2F2FE4]/80 to-[#2F2FE4] opacity-0 blur-[1.5px] shadow-[0_0_18px_rgba(47,47,228,0.85)]" />
          <div className="absolute bottom-[10%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#2F2FE4]/40 to-transparent" />
        </div>

        <div className="pointer-events-none absolute right-4 top-0 z-20 flex items-center gap-2 sm:right-6">
          <div className="flex items-center gap-2 rounded-xl border border-[#2F2FE4]/50 bg-[#080616]/85 px-3 py-1.5 text-xs backdrop-blur-md">
            <Gauge className="h-4 w-4 text-[#2F2FE4]" />
            <span className="font-display font-bold tracking-wider text-white">AGUSTA BRAVO 1000 RR</span>
          </div>
          <button type="button" onClick={() => { setAnimationStarted(false); setReplayCount((c) => c + 1); }} className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-[#2F2FE4]/45 bg-[#1A1953]/80 px-3 py-1.5 text-[11px] font-bold text-indigo-100 transition hover:bg-[#2F2FE4] hover:text-white">
            <RotateCcw className="h-3.5 w-3.5" /> Repetir llegada
          </button>
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">          {/* Copy Column */}
          <div ref={copyRef} className="relative z-10 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#2F2FE4]/50 bg-[#1A1953]/60 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-indigo-200 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-[#2F2FE4]" />
              Ingeniería de alto rendimiento · Agusta Bravo 1000 RR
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
              Encuentra el repuesto perfecto para llevar tu motocicleta al siguiente nivel. Explora cada vista especializada y compra piezas compatibles en tiempo real.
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

            <div className="mt-9 grid grid-cols-2 gap-3 max-w-lg">
              <div className="rounded-xl border border-[#2F2FE4]/25 bg-[#1A1953]/30 p-3 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">18</p>
                <p className="text-[11px] text-slate-300">Zonas interactivas</p>
              </div>
              <div className="rounded-xl border border-[#2F2FE4]/25 bg-[#1A1953]/30 p-3 backdrop-blur-sm">
                <p className="font-display text-2xl font-bold text-white">100%</p>
                <p className="text-[11px] text-slate-300">Compatibilidad filtrada</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
