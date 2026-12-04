import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Dirección de arte: Fluidez y Movimiento (Interactivo con el mouse + Anti-saturación 3D).
 * - Túnel de viento en Canvas con líneas aerodinámicas que se curvan suavemente alrededor del cursor.
 * - Micro-partículas sutiles y halo azul eléctrico (#2F2FE4 / #162E93) de baja densidad.
 * - Reduce automáticamente su intensidad (calmFactor) al estar sobre el visor o en /explorador
 *   para que el modelo 2D/3D mantenga protagonismo limpio sin saturación visual.
 */
export default function FluidBackground() {
  const canvasRef = useRef(null);
  const orbTopRef = useRef(null);
  const orbRightRef = useRef(null);
  const { pathname } = useLocation();
  const isExplorerRoute = pathname === '/explorador';

  const routeCalmRef = useRef(isExplorerRoute);
  useEffect(() => {
    routeCalmRef.current = isExplorerRoute;
  }, [isExplorerRoute]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Smooth mouse state
    const pointer = {
      targetX: width * 0.62,
      targetY: height * 0.42,
      x: width * 0.62,
      y: height * 0.42,
      vx: 0,
      vy: 0,
      insideViewer: false,
      active: false,
    };

    const handlePointerMove = (e) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
      pointer.insideViewer = Boolean(e.target?.closest?.('#explorador-moto'));
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.insideViewer = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Aerodynamic speed motes (balanced density for crisp clarity)
    const PARTICLE_COUNT = 42;
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, idx) => ({
      x: (idx / PARTICLE_COUNT) * width,
      y: Math.random() * height,
      speed: 0.65 + Math.random() * 1.15,
      length: 20 + Math.random() * 38,
      alpha: 0.16 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
    }));

    // 8 sleek aerodynamic wind-tunnel streamlines with traveling luminous pulses
    const STREAM_COUNT = 8;
    const streams = Array.from({ length: STREAM_COUNT }, (_, i) => ({
      yRatio: 0.1 + (i / (STREAM_COUNT - 1)) * 0.82,
      amplitude: 18 + (i % 3) * 10,
      freq: 0.0024 + (i % 2) * 0.0009,
      speed: 0.00065 + i * 0.0001,
      pulseSpeed: 0.00016 + (i % 3) * 0.00005,
      phase: i * 1.15,
      width: i % 2 === 0 ? 1.85 : 1.25,
      baseAlpha: i % 2 === 0 ? 0.38 : 0.24,
    }));

    let calmFactor = routeCalmRef.current ? 0.5 : 1;
    let rafId = null;
    let startTime = performance.now();

    const drawFrame = (now) => {
      const elapsed = now - startTime;

      // Smooth pointer interpolation
      const prevX = pointer.x;
      const prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * 0.075;
      pointer.y += (pointer.targetY - pointer.y) * 0.075;
      pointer.vx = pointer.x - prevX;
      pointer.vy = pointer.y - prevY;

      // Smooth calm transition when over the 2D/3D viewer or on /explorador
      const targetCalm = routeCalmRef.current || pointer.insideViewer ? 0.5 : 1;
      calmFactor += (targetCalm - calmFactor) * 0.05;

      // Subtle parallax shift on ambient orbs
      const normX = pointer.x / Math.max(1, width) - 0.5;
      const normY = pointer.y / Math.max(1, height) - 0.5;
      if (orbTopRef.current) {
        orbTopRef.current.style.transform = `translate3d(${normX * -34}px, ${normY * -28}px, 0)`;
      }
      if (orbRightRef.current) {
        orbRightRef.current.style.transform = `translate3d(${normX * 38}px, ${normY * 30}px, 0)`;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Expressive cursor aerodynamic aura (restrained inside 3D viewer)
      const auraRadius = Math.min(width, height) * 0.38;
      const auraAlpha = (pointer.active ? 0.22 : 0.11) * calmFactor;
      const auraGrad = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        auraRadius
      );
      auraGrad.addColorStop(0, `rgba(47, 47, 228, ${auraAlpha})`);
      auraGrad.addColorStop(0.32, `rgba(47, 47, 228, ${auraAlpha * 0.65})`);
      auraGrad.addColorStop(0.65, `rgba(22, 46, 147, ${auraAlpha * 0.35})`);
      auraGrad.addColorStop(1, 'rgba(8, 6, 22, 0)');
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Wind-tunnel streamlines that curve around the mouse + traveling pulse
      const influenceRadius = 250;
      const stepX = Math.max(22, Math.floor(width / 50));
      const speedBoost = Math.min(24, Math.hypot(pointer.vx, pointer.vy) * 0.9);

      streams.forEach((stream) => {
        const baseY = height * stream.yRatio;
        const lineGrad = ctx.createLinearGradient(0, baseY, width, baseY);
        const a = stream.baseAlpha * calmFactor;
        const pulsePos = ((elapsed * stream.pulseSpeed + stream.phase * 0.2) % 1);
        const pStart = Math.max(0.02, pulsePos - 0.12);
        const pMid = Math.min(0.96, Math.max(0.04, pulsePos));
        const pEnd = Math.min(0.98, pulsePos + 0.12);

        lineGrad.addColorStop(0, 'rgba(26, 25, 83, 0)');
        if (pStart > 0.05) {
          lineGrad.addColorStop(pStart, `rgba(22, 46, 147, ${a * 0.65})`);
        }
        lineGrad.addColorStop(pMid, `rgba(129, 140, 248, ${Math.min(0.75, a * 1.45)})`);
        if (pEnd < 0.95) {
          lineGrad.addColorStop(pEnd, `rgba(47, 47, 228, ${a * 0.85})`);
        }
        lineGrad.addColorStop(1, 'rgba(8, 6, 22, 0)');

        ctx.beginPath();
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = stream.width;

        for (let x = 0; x <= width + stepX; x += stepX) {
          const wave =
            Math.sin(x * stream.freq + elapsed * stream.speed + stream.phase) *
              stream.amplitude +
            Math.cos(x * stream.freq * 0.55 - elapsed * stream.speed * 0.7) *
              (stream.amplitude * 0.4);

          let y = baseY + wave;

          // Aerodynamic deflection around pointer
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < influenceRadius && dist > 1) {
            const force = Math.pow(1 - dist / influenceRadius, 2);
            const dirY = dy >= 0 ? 1 : -1;
            y += dirY * force * (46 + speedBoost) * calmFactor;
          }

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      });

      // 3. Crisp airflow speed streaks
      particles.forEach((p) => {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        let boost = 1;
        let offsetY = 0;

        if (dist < 200 && dist > 1) {
          const near = 1 - dist / 200;
          boost = 1 + near * 2.1;
          offsetY = (dy / dist) * near * 1.25;
        }

        if (!prefersReducedMotion) {
          p.x += p.speed * boost * (0.8 + calmFactor * 0.35);
          p.y +=
            Math.sin(elapsed * 0.0012 + p.phase) * 0.22 +
            offsetY;

          if (p.x > width + p.length) {
            p.x = -p.length;
            p.y = Math.random() * height;
          }
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        const pAlpha = p.alpha * calmFactor;
        const streakGrad = ctx.createLinearGradient(p.x - p.length, p.y, p.x, p.y);
        streakGrad.addColorStop(0, 'rgba(47, 47, 228, 0)');
        streakGrad.addColorStop(0.75, `rgba(47, 47, 228, ${pAlpha})`);
        streakGrad.addColorStop(1, `rgba(165, 180, 252, ${Math.min(0.65, pAlpha * 1.35)})`);

        ctx.beginPath();
        ctx.strokeStyle = streakGrad;
        ctx.lineWidth = 1.5;
        ctx.moveTo(p.x - p.length, p.y);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      });

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080616]"
    >
      {/* Ambient deep fluid glow orbs with subtle pointer parallax */}
      <div
        ref={orbTopRef}
        className="absolute -top-44 -left-40 h-[520px] w-[520px] rounded-full bg-[#2F2FE4]/24 blur-[145px] transition-transform duration-700 ease-out"
      />
      <div
        ref={orbRightRef}
        className="absolute top-1/3 -right-36 h-[480px] w-[480px] rounded-full bg-[#162E93]/28 blur-[155px] transition-transform duration-700 ease-out"
      />
      <div className="absolute -bottom-52 left-1/4 h-[540px] w-[540px] rounded-full bg-[#1A1953]/42 blur-[165px]" />

      {/* Subtle technical grid softly masked at edges */}
      <div
        className="kinetic-grid-bg absolute inset-0 opacity-30"
        style={{
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 82%)',
        }}
      />

      {/* Mouse-reactive aerodynamic canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
