import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, ContactShadows, useGLTF } from '@react-three/drei';
import { MOTORCYCLE_PARTS } from '../../data/motorcycleParts';
import MotorcycleHotspots from './MotorcycleHotspots';

export const CAMERA_3D_PRESETS = {
  right: { label: 'Cámara Derecha (Base)', pos: [2.4, 0.55, 2.3], target: [0, 0, 0] },
  dolly: { label: 'Dolly Acercamiento', pos: [1.55, 0.32, 1.45], target: [0.1, -0.05, 0] },
  'focus-part': { label: 'Enfoque Pieza', pos: [1.7, 0.4, 1.6], target: [0, 0, 0] },
  orbit: { label: 'Órbita Dinámica', pos: [2.4, 0.65, 2.3], target: [0, 0, 0] },
};

/**
 * Controlador de Cámara Dinámica para el modelo 3D.
 * Toma como base la Cámara Derecha [2.4, 0.55, 2.3] y realiza transiciones suaves (lerp).
 */
function DynamicCameraRig({ cameraPreset, selectedPartId, controlsRef, userInteractingRef }) {
  const { camera } = useThree();
  const desiredPos = useRef(new THREE.Vector3(2.4, 0.55, 2.3));
  const desiredTarget = useRef(new THREE.Vector3(0, 0, 0));
  const shouldLerpRef = useRef(true);

  useEffect(() => {
    shouldLerpRef.current = true;
    const part = MOTORCYCLE_PARTS.find((p) => p.id === selectedPartId);
    if (cameraPreset === 'focus-part' && part) {
      const [px, py, pz] = part.pos3d;
      desiredTarget.current.set(px, py, pz);
      desiredPos.current.set(px + 1.35, py + 0.42, pz + 1.45);
    } else {
      const preset = CAMERA_3D_PRESETS[cameraPreset] || CAMERA_3D_PRESETS.right;
      desiredPos.current.set(...preset.pos);
      desiredTarget.current.set(...preset.target);
    }
  }, [cameraPreset, selectedPartId]);

  useFrame((state, delta) => {
    if (userInteractingRef.current) return;

    if (cameraPreset === 'orbit') {
      const t = state.clock.elapsedTime * 0.42;
      const radius = 3.15;
      // Inicia desde Cámara Derecha (~0.75 rad) y orbita suavemente
      const angle = 0.78 + t;
      desiredPos.current.set(
        Math.sin(angle) * radius,
        0.58 + Math.sin(t * 0.7) * 0.16,
        Math.cos(angle) * radius
      );
      desiredTarget.current.set(0, -0.05, 0);
      shouldLerpRef.current = true;
    }

    if (shouldLerpRef.current) {
      const alpha = Math.min(1, delta * 3.8);
      camera.position.lerp(desiredPos.current, alpha);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(desiredTarget.current, alpha);
        controlsRef.current.update();
      }
      if (
        cameraPreset !== 'orbit' &&
        camera.position.distanceTo(desiredPos.current) < 0.015
      ) {
        shouldLerpRef.current = false;
      }
    }
  });

  return null;
}

/**
 * Escena 3D Modular en React Three Fiber (Three.js).
 * Lista para reemplazar por modelo GLB real mediante `useGLTF('/models/agusta-bravo-1000rr.glb')`.
 */
function ProceduralSuperbike3D({ selectedPartId, onSelectPart }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.025;
    }
  });

  const highlightColor = (partId, baseColor) =>
    selectedPartId === partId ? '#2F2FE4' : baseColor;

  return (
    <group ref={groupRef}>
      {/* Rear Tire & Rim */}
      <group position={[-0.95, -0.45, 0]} onClick={(e) => { e.stopPropagation(); onSelectPart('llantas'); }}>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[0.38, 0.13, 18, 42]} />
          <meshStandardMaterial color={highlightColor('llantas', '#111322')} roughness={0.75} metalness={0.2} />
        </mesh>
        <mesh onClick={(e) => { e.stopPropagation(); onSelectPart('rines'); }}>
          <cylinderGeometry args={[0.25, 0.25, 0.18, 24]} rotation={[Math.PI / 2, 0, 0]} />
          <meshStandardMaterial color={highlightColor('rines', '#1A1953')} metalness={0.85} roughness={0.25} />
        </mesh>
      </group>

      {/* Front Tire & Rim */}
      <group position={[0.98, -0.45, 0]} onClick={(e) => { e.stopPropagation(); onSelectPart('llantas'); }}>
        <mesh>
          <torusGeometry args={[0.36, 0.11, 18, 42]} />
          <meshStandardMaterial color={highlightColor('llantas', '#111322')} roughness={0.75} metalness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} onClick={(e) => { e.stopPropagation(); onSelectPart('frenos'); }}>
          <cylinderGeometry args={[0.22, 0.22, 0.16, 24]} />
          <meshStandardMaterial color={highlightColor('frenos', '#64748b')} metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Engine Core */}
      <mesh position={[0.02, -0.22, 0]} onClick={(e) => { e.stopPropagation(); onSelectPart('motor'); }}>
        <boxGeometry args={[0.68, 0.48, 0.36]} />
        <meshStandardMaterial color={highlightColor('motor', '#162E93')} metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Fairing Aero Body */}
      <mesh position={[0.42, 0.08, 0]} rotation={[0, 0, -0.25]} onClick={(e) => { e.stopPropagation(); onSelectPart('carenado'); }}>
        <boxGeometry args={[0.85, 0.42, 0.42]} />
        <meshStandardMaterial color={highlightColor('carenado', '#1A1953')} metalness={0.6} roughness={0.28} />
      </mesh>

      {/* Fuel Tank */}
      <mesh position={[0.1, 0.36, 0]} onClick={(e) => { e.stopPropagation(); onSelectPart('tanque'); }}>
        <boxGeometry args={[0.62, 0.26, 0.36]} />
        <meshStandardMaterial color={highlightColor('tanque', '#162E93')} metalness={0.65} roughness={0.22} />
      </mesh>

      {/* Seat & Tail */}
      <mesh position={[-0.48, 0.26, 0]} rotation={[0, 0, 0.18]} onClick={(e) => { e.stopPropagation(); onSelectPart('asiento'); }}>
        <boxGeometry args={[0.58, 0.14, 0.28]} />
        <meshStandardMaterial color={highlightColor('asiento', '#1e2238')} roughness={0.85} />
      </mesh>

      {/* Front Forks */}
      <mesh position={[0.78, 0.08, 0.14]} rotation={[0, 0, 0.35]} onClick={(e) => { e.stopPropagation(); onSelectPart('suspension-delantera'); }}>
        <cylinderGeometry args={[0.04, 0.04, 0.85, 16]} />
        <meshStandardMaterial color={highlightColor('suspension-delantera', '#d4af37')} metalness={0.9} roughness={0.18} />
      </mesh>

      {/* Exhaust */}
      <mesh position={[-0.45, -0.42, 0.24]} rotation={[0, 0, -0.25]} onClick={(e) => { e.stopPropagation(); onSelectPart('escape'); }}>
        <cylinderGeometry args={[0.06, 0.08, 0.65, 16]} />
        <meshStandardMaterial color={highlightColor('escape', '#475569')} metalness={0.9} roughness={0.25} />
      </mesh>

      <PartHotspots3D selectedPartId={selectedPartId} onSelectPart={onSelectPart} />
    </group>
  );
}

/** Puntos numerados anclados al modelo 3D (giran con él). */
function normalizePartNodeName(name = '') {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[._-]\d+$/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function partIdForNodeName(name) {
  const key = normalizePartNodeName(name);
  if (!key) return null;
  const part = MOTORCYCLE_PARTS.find((candidate) =>
    [candidate.id, candidate.name].some((value) => normalizePartNodeName(value) === key)
  );
  return part?.id || null;
}

function PartHotspots3D({ selectedPartId, onSelectPart, positions = {} }) {
  return (
    <>
      {MOTORCYCLE_PARTS.map((part) => {
        const active = selectedPartId === part.id;
        const position = positions[part.id] || part.pos3d;
        return (
          <Html key={part.id} position={position} center distanceFactor={6} zIndexRange={[20, 0]}>
            <button
              type="button"
              onClick={() => onSelectPart(part.id)}
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold transition ${
                active
                  ? 'scale-125 bg-[#2F2FE4] text-white ring-4 ring-[#2F2FE4]/40'
                  : 'bg-[#080616]/85 text-indigo-200 border border-[#2F2FE4]/70 hover:bg-[#2F2FE4]'
              }`}
              title={part.name}
            >
              {part.number}
            </button>
          </Html>
        );
      })}
    </>
  );
}

// Mallas incrustadas que no son la moto (suelos, planos de apoyo, luces de estudio).
const BACKDROP_NAME = /^(?:suelo|floor|ground|piso|plataforma|softbox|plane|plano|escritorio)(?:$|[._\s-])/i;
const UNUSED_MODEL_ROOTS = new Set(['mvso', 'mvso_s_stand']);
export const MOTO_GLB_URL = '/models/moto.glb';
useGLTF.setDecoderPath('/draco/');

/** Moto 3D real (archivo .glb exportado desde moto.blend). */
function MotorcycleGLB({ selectedPartId, onSelectPart, onModelLoaded }) {
  const { scene } = useGLTF(MOTO_GLB_URL);
  const { object, positions } = useMemo(() => {
    const clone = scene.clone(true);
    const kill = [];
    clone.traverse((o) => {
      if (
        o !== clone &&
        (BACKDROP_NAME.test(o.name || '') || UNUSED_MODEL_ROOTS.has((o.name || '').toLowerCase()))
      ) kill.push(o);
    });
    kill.forEach((o) => o.parent && o.parent.remove(o));

    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    // Largo de la moto = 2.6 u; centrada en X/Z y apoyada en y = -0.9
    const k = 2.6 / (Math.max(size.x, size.z) || 1);
    clone.scale.setScalar(k);
    clone.position.set(-center.x * k, -0.9 - box.min.y * k, -center.z * k);
    clone.traverse((o) => {
      if (o.isMesh) o.frustumCulled = false;
    });
    clone.updateMatrixWorld(true);

    const partBounds = new Map();
    clone.traverse((o) => {
      const partId = partIdForNodeName(o.name);
      if (!partId) return;
      const bounds = new THREE.Box3().setFromObject(o);
      if (bounds.isEmpty()) return;
      const existing = partBounds.get(partId);
      if (existing) existing.union(bounds);
      else partBounds.set(partId, bounds);
    });
    const hotspotPositions = Object.fromEntries(
      [...partBounds].map(([id, bounds]) => [id, bounds.getCenter(new THREE.Vector3()).toArray()])
    );
    return { object: clone, positions: hotspotPositions };
  }, [scene]);

  useEffect(() => {
    onModelLoaded?.();
  }, [object, onModelLoaded]);

  // Click sobre una pieza: si el mesh (o su padre) se llama como el id de una pieza, se selecciona.
  const handleClick = (e) => {
    for (let o = e.object; o; o = o.parent) {
      const partId = partIdForNodeName(o.name);
      if (partId) {
        e.stopPropagation();
        onSelectPart(partId);
        return;
      }
    }
  };

  return (
    <group>
      <primitive object={object} onClick={handleClick} />
      <PartHotspots3D selectedPartId={selectedPartId} onSelectPart={onSelectPart} positions={positions} />
    </group>
  );
}

/** Usa moto.glb si existe en /public/models; si no, el modelo de respaldo. */
function MotorcycleScene3D({ onModelLoaded, ...props }) {
  const [hasGLB, setHasGLB] = useState(null);
  useEffect(() => {
    let alive = true;
    fetch(MOTO_GLB_URL, { method: 'HEAD' })
      .then((r) => {
        const type = r.headers.get('content-type') || '';
        if (alive) setHasGLB(r.ok && !type.includes('text/html'));
      })
      .catch(() => alive && setHasGLB(false));
    return () => {
      alive = false;
    };
  }, []);
  useEffect(() => {
    if (hasGLB === false) onModelLoaded?.();
  }, [hasGLB, onModelLoaded]);
  if (hasGLB === null) return null;
  return hasGLB ? <MotorcycleGLB {...props} onModelLoaded={onModelLoaded} /> : <ProceduralSuperbike3D {...props} />;
}

/**
 * Esquema Vectorial 2D de precisión para modo Blueprint Técnico.
 */
function VectorBlueprintOverlay({ selectedPartId, onSelectPart }) {
  const selectedPart = MOTORCYCLE_PARTS.find((p) => p.id === selectedPartId);

  return (
    <svg
      viewBox="0 0 1000 562"
      className="h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="partHighlightGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#2F2FE4" stopOpacity="0.55" />
          <stop offset="65%" stopColor="#162E93" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#2F2FE4" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Aerodynamic flow curves */}
      <path
        d="M40,145 C220,90 420,170 670,92 C780,58 880,95 960,150"
        fill="none"
        stroke="#2F2FE4"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <path
        d="M30,220 C240,195 450,245 730,175 C830,150 910,190 970,220"
        fill="none"
        stroke="#162E93"
        strokeOpacity="0.4"
        strokeWidth="1.2"
      />

      {/* Selected part aura */}
      {selectedPart && (
        <g>
          <circle
            cx={selectedPart.hotspot.x * 10}
            cy={selectedPart.hotspot.y * 5.62}
            r="68"
            fill="url(#partHighlightGlow)"
          />
          <rect
            x={selectedPart.region.x * 10}
            y={selectedPart.region.y * 5.62}
            width={selectedPart.region.w * 10}
            height={selectedPart.region.h * 5.62}
            rx="16"
            fill="rgba(47, 47, 228, 0.14)"
            stroke="#2F2FE4"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
        </g>
      )}

      {/* Clickable mechanical zone polygons for precision hit targets */}
      {MOTORCYCLE_PARTS.map((part) => (
        <rect
          key={part.id}
          x={part.region.x * 10}
          y={part.region.y * 5.62}
          width={part.region.w * 10}
          height={part.region.h * 5.62}
          rx="14"
          fill="transparent"
          className="cursor-pointer transition-colors hover:fill-[#2F2FE4]/15"
          onClick={() => onSelectPart(part.id)}
        />
      ))}
    </svg>
  );
}

export default function MotorcycleModel({
  viewMode,
  zoom,
  rotationY,
  pan,
  flipped,
  showHotspots,
  selectedPartId,
  hoveredPartId,
  onSelectPart,
  onHoverPart,
  onPointerPan,
  activeVehicleLabel,
  isSpecificAgusta,
  camera3DPreset = 'right',
  onUserOrbit3D,
}) {
  const dragRef = useRef({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 });
  const orbitControlsRef = useRef(null);
  const userInteractingRef = useRef(false);
  const [model3DLoaded, setModel3DLoaded] = useState(false);
  const markModel3DLoaded = useCallback(() => setModel3DLoaded(true), []);

  useEffect(() => {
    if (viewMode === '3d-r3f') setModel3DLoaded(false);
  }, [viewMode]);

  const handlePointerDown = (e) => {
    if (viewMode === '3d-r3f') return;
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.dragging || viewMode === '3d-r3f') return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    onPointerPan({
      x: Math.max(-180, Math.min(180, dragRef.current.origX + dx)),
      y: Math.max(-110, Math.min(110, dragRef.current.origY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  if (viewMode === '3d-r3f') {
    return (
      <div className="relative h-[400px] sm:h-[500px] lg:h-[540px] w-full overflow-hidden rounded-2xl" aria-busy={!model3DLoaded}>
        <Canvas camera={{ position: [2.4, 0.55, 2.3], fov: 42 }}>
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 6, 4]} intensity={1.8} color="#ffffff" />
          <pointLight position={[-3, 2, 2]} intensity={2.4} color="#2F2FE4" />
          <pointLight position={[3, -1, -2]} intensity={1.6} color="#162E93" />
          <Suspense fallback={null}>
            <MotorcycleScene3D
              selectedPartId={selectedPartId}
              onSelectPart={onSelectPart}
              onModelLoaded={markModel3DLoaded}
            />
            <ContactShadows position={[0, -0.9, 0]} opacity={0.55} scale={6} blur={2.4} color="#2F2FE4" />
          </Suspense>
          <DynamicCameraRig
            cameraPreset={camera3DPreset}
            selectedPartId={selectedPartId}
            controlsRef={orbitControlsRef}
            userInteractingRef={userInteractingRef}
          />
          <OrbitControls
            ref={orbitControlsRef}
            enablePan
            enableZoom
            minDistance={1.4}
            maxDistance={5.5}
            onStart={() => {
              userInteractingRef.current = true;
              if (onUserOrbit3D) onUserOrbit3D();
            }}
            onEnd={() => {
              userInteractingRef.current = false;
            }}
          />
        </Canvas>
        {!model3DLoaded && (
          <div className="absolute inset-0 z-40 grid place-items-center bg-[#080616]/95 backdrop-blur-sm" role="status" aria-live="polite">
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#2F2FE4]/25 border-t-indigo-300 shadow-[0_0_24px_rgba(47,47,228,0.35)]" />
              <p className="mt-5 font-display text-sm font-bold uppercase tracking-[0.22em] text-white">Cargando modelo 3D</p>
              <p className="mt-1 text-xs text-indigo-200/70">Preparando la moto y las piezas interactivas</p>
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#2F2FE4]/35 bg-[#080616]/85 px-3 py-2 text-[11px] text-slate-300 backdrop-blur-md">
          <span className="font-semibold text-white">Agusta Bravo 1000 RR · Modelo 3D</span>
          <span className="text-indigo-300 font-semibold">Arrastra para rotar 360° · Scroll para zoom</span>
        </div>
      </div>
    );
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className="perspective-stage relative flex h-[380px] sm:h-[470px] lg:h-[540px] w-full cursor-grab active:cursor-grabbing items-center justify-center overflow-hidden rounded-2xl border border-[#2F2FE4]/35 bg-gradient-to-b from-[#0C0B24] via-[#080616] to-[#080616]"
    >
      {/* Dynamic floor glow */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 h-24 w-4/5 -translate-x-1/2 rounded-full bg-[#2F2FE4]/20 blur-3xl" />

      {/* Reference disclaimer banner */}
      <div className="pointer-events-none absolute top-3 left-3 right-3 z-30 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-lg border border-[#2F2FE4]/45 bg-[#080616]/85 px-3 py-1.5 text-[11px] font-semibold text-indigo-200 backdrop-blur-md">
          {isSpecificAgusta
            ? 'Modelo 2D Interactivo: Agusta Bravo 1000 RR'
            : `Modelo 2D de referencia deportiva genérica — Filtro activo: ${activeVehicleLabel}`}
        </span>
        <span className="hidden sm:inline-flex rounded-lg border border-[#2F2FE4]/30 bg-[#1A1953]/65 px-2.5 py-1 text-[11px] text-slate-300 backdrop-blur-md">
          Zoom {(zoom * 100).toFixed(0)}% · Ángulo {rotationY}°
        </span>
      </div>

      {/* Transformed 2D Interactive Stage */}
      <div
        style={{
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom}) rotateY(${rotationY}deg)`,
          transformStyle: 'preserve-3d',
          transition: dragRef.current.dragging ? 'none' : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative aspect-[16/9] w-full max-w-[920px]"
      >
        {viewMode === '2d-studio' ? (
          <img
            src="/images/agusta-bravo-1000rr.jpg"
            alt="Agusta Bravo 1000 RR — Modelo 2D interactivo Motozone"
            draggable={false}
            style={{ transform: flipped ? 'scaleX(-1)' : 'scaleX(1)' }}
            className="h-full w-full object-contain select-none transition-transform duration-500"
          />
        ) : (
          /* Blueprint Vector Mode */
          <div
            style={{ transform: flipped ? 'scaleX(-1)' : 'scaleX(1)' }}
            className="relative h-full w-full rounded-xl border border-[#2F2FE4]/40 bg-[#0A0922]/90"
          >
            <img
              src="/images/agusta-bravo-1000rr.jpg"
              alt="Blueprint Agusta Bravo 1000 RR"
              draggable={false}
              className="h-full w-full object-contain opacity-30 contrast-150 saturate-150 select-none"
            />
          </div>
        )}

        {/* Vector highlight layer */}
        <div
          style={{ transform: flipped ? 'scaleX(-1)' : 'scaleX(1)' }}
          className="absolute inset-0 z-10"
        >
          <VectorBlueprintOverlay
            selectedPartId={selectedPartId}
            onSelectPart={onSelectPart}
          />
        </div>

        {/* 18 Interactive Hotspots */}
        <MotorcycleHotspots
          parts={MOTORCYCLE_PARTS}
          selectedPartId={selectedPartId}
          hoveredPartId={hoveredPartId}
          showHotspots={showHotspots}
          onSelectPart={onSelectPart}
          onHoverPart={onHoverPart}
          flipped={flipped}
        />
      </div>
    </div>
  );
}
