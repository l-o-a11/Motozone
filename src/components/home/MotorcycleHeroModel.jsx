import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

const MODEL_URL = '/models/moto.glb';
const BACKDROP_NAME = /^(?:suelo|floor|ground|piso|plataforma|softbox|plane|plano|escritorio)(?:$|[._\s-])/i;
const UNUSED_MODEL_ROOTS = new Set(['mvso', 'mvso_s_stand']);
useGLTF.setDecoderPath('/draco/');

function Motorcycle({ onLoaded }) {
  const { scene } = useGLTF(MODEL_URL);
  const model = useMemo(() => {
    const object = scene.clone(true);
    const backdrops = [];
    object.traverse((node) => {
      if (
        node !== object &&
        (BACKDROP_NAME.test(node.name || '') || UNUSED_MODEL_ROOTS.has((node.name || '').toLowerCase()))
      ) backdrops.push(node);
    });
    backdrops.forEach((node) => node.parent?.remove(node));

    const bounds = new THREE.Box3().setFromObject(object);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 3.6 / (Math.max(size.x, size.y, size.z) || 1);

    object.position.sub(center);
    object.scale.setScalar(scale);
    object.traverse((node) => {
      if (node.isMesh) {
        node.frustumCulled = false;
        node.castShadow = true;
      }
    });
    return object;
  }, [scene]);

  useEffect(() => onLoaded(), [onLoaded]);

  return (
    <group rotation={[0, -Math.PI / 2, 0]} position={[0, -0.24, 0]}>
      <primitive object={model} />
    </group>
  );
}

export default function MotorcycleHeroModel({ onLoaded, className = '' }) {
  return (
    <Canvas
      className={className}
      dpr={[1, 1.35]}
      camera={{ position: [3.6, 2.2, 4.5], fov: 37 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.setClearColor('#080616', 0)}
    >
      <ambientLight intensity={1.15} />
      <hemisphereLight args={['#dbeafe', '#10102f', 1.1]} />
      <directionalLight position={[4, 6, 4]} intensity={2.2} />
      <directionalLight position={[-4, 2, -3]} intensity={1.4} color="#8da2ff" />
      <Motorcycle onLoaded={onLoaded} />
    </Canvas>
  );
}
