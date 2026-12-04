import React, { useLayoutEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html, OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

// Mallas que vienen incrustadas en los .glb exportados desde Blender y que NO son
// parte del producto: suelos/planos de apoyo y la luz softbox. Se eliminan al cargar.
const BACKDROP_NAME = /^(?:suelo|floor|ground|piso|plataforma|softbox|plane|plano|escritorio|reflejo_(?:frontal|izq))(?:$|[._\s-])/i;
const MIRROR_PACKAGE = /^(?:caja_tapa|textocaja|bandeja_.*)$/i;
useGLTF.setDecoderPath('/draco/');

function isBackdrop(obj) {
  for (let o = obj; o; o = o.parent) {
    if (o.name && BACKDROP_NAME.test(o.name)) return true;
  }
  return false;
}

function Fit({ children }) {
  return <group>{children}</group>;
}

function GLBModel({ url }) {
  const { scene } = useGLTF(url);
  const { object, scale } = useMemo(() => {
    const clone = scene.clone(true);
    const toRemove = [];
    clone.traverse((o) => {
      const mirrorPackage = url === '/models/espejos-stealth.glb' && MIRROR_PACKAGE.test(o.name || '');
      if (o !== clone && (isBackdrop(o) || mirrorPackage)) toRemove.push(o);
    });
    toRemove.forEach((o) => o.parent && o.parent.remove(o));

    const box = new THREE.Box3().setFromObject(clone);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    clone.position.sub(center);
    const s = 2.2 / (Math.max(size.x, size.y, size.z) || 1);
    return { object: clone, scale: s };
  }, [scene]);

  useLayoutEffect(() => {
    object.traverse((o) => {
      if (o.isMesh) o.frustumCulled = false;
    });
  }, [object]);

  return (
    <group scale={scale}>
      <primitive object={object} />
    </group>
  );
}

/* ---------- Modelos 3D propios (no hay .glb para estos productos) ---------- */

// Llanta Pirelli Diablo Supercorsa 190/55 ZR17
function ProceduralTire() {
  const spokes = [0, 1, 2, 3, 4];
  return (
    <group rotation={[0, Math.PI / 2.4, 0]}>
      {/* Neumático: sección ancha tipo 190 */}
      <mesh scale={[1, 1, 1.55]}>
        <torusGeometry args={[0.78, 0.34, 40, 120]} />
        <meshStandardMaterial color="#0d0d12" roughness={0.92} metalness={0.05} />
      </mesh>
      {/* Bandas de la banda de rodadura */}
      {[-0.22, 0, 0.22].map((z) => (
        <mesh key={z} position={[0, 0, z]} scale={[1, 1, 1]}>
          <torusGeometry args={[1.1 - Math.abs(z) * 0.35, 0.012, 8, 160]} />
          <meshStandardMaterial color="#1c1c26" roughness={1} />
        </mesh>
      ))}
      {/* Aro */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.62, 48, 1, true]} />
        <meshStandardMaterial color="#9aa3c7" metalness={0.95} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>
      {/* Cubo */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 24]} />
        <meshStandardMaterial color="#2F2FE4" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Radios */}
      {spokes.map((i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / spokes.length]}>
          <boxGeometry args={[0.98, 0.07, 0.1]} />
          <meshStandardMaterial color="#c3c9e6" metalness={0.95} roughness={0.22} />
        </mesh>
      ))}
    </group>
  );
}

// Escape Slip-On Titanio & Fibra de Carbono (Akrapovič GP)
function ProceduralExhaust() {
  return (
    <group rotation={[0, -0.5, 0.12]}>
      {/* Cuerpo titanio */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.1, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.21, 1.5, 48]} />
        <meshStandardMaterial color="#9a9fb2" metalness={1} roughness={0.28} />
      </mesh>
      {/* Banda azul titanio anodizado */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-0.72, 0, 0]}>
        <cylinderGeometry args={[0.212, 0.212, 0.16, 48]} />
        <meshStandardMaterial color="#3b3ff0" metalness={1} roughness={0.2} />
      </mesh>
      {/* Tapa de fibra de carbono */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.82, 0, 0]}>
        <cylinderGeometry args={[0.22, 0.2, 0.42, 48]} />
        <meshStandardMaterial color="#14141b" metalness={0.4} roughness={0.35} />
      </mesh>
      {/* Salida */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[1.06, 0, 0]}>
        <cylinderGeometry args={[0.15, 0.17, 0.12, 40, 1, true]} />
        <meshStandardMaterial color="#cfd3e3" metalness={1} roughness={0.18} side={THREE.DoubleSide} />
      </mesh>
      {/* Entrada / tubo de unión */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[-1.0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.5, 32]} />
        <meshStandardMaterial color="#6f7488" metalness={1} roughness={0.35} />
      </mesh>
      {/* Soporte */}
      <mesh position={[0.1, -0.32, 0]}>
        <boxGeometry args={[0.34, 0.14, 0.1]} />
        <meshStandardMaterial color="#1a1a22" metalness={0.8} roughness={0.4} />
      </mesh>
    </group>
  );
}

const PROCEDURAL = { tire: ProceduralTire, exhaust: ProceduralExhaust };

function ModelLoadingIndicator() {
  return (
    <Html center>
      <div className="whitespace-nowrap rounded-lg border border-[#2F2FE4]/40 bg-[#080616]/90 px-3 py-1.5 text-[10px] font-semibold text-indigo-200 shadow-lg">
        Cargando modelo 3D…
      </div>
    </Html>
  );
}

export default function ProductModel3D({ url, procedural }) {
  const Proc = procedural ? PROCEDURAL[procedural] : null;
  return (
    <Canvas
      dpr={1}
      camera={{ position: [2.6, 1.6, 3.2], fov: 35 }}
      frameloop="always"
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.9} />
      <hemisphereLight args={['#c7d2fe', '#1A1953', 0.9]} />
      <directionalLight position={[4, 5, 3]} intensity={2.2} />
      <directionalLight position={[-4, 2, -3]} intensity={1.1} color="#8da2ff" />
      <React.Suspense fallback={<ModelLoadingIndicator />}>
        {Proc ? (
          <Fit>
            <Proc />
          </Fit>
        ) : (
          <GLBModel url={url} />
        )}
      </React.Suspense>
      <OrbitControls
        makeDefault
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.2}
      />
    </Canvas>
  );
}
