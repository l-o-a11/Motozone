# Modelos 3D (GLB / GLTF) — Motozone 3D

Actualmente la plataforma utiliza un **modelo 2D interactivo de alta precisión** para la **Agusta Bravo 1000 RR** (con perspectiva fluida 2.5D, zoom, desplazamiento, 18 hotspots interactivos y esquema vectorial técnico) junto con una escena modular de **React Three Fiber + Three.js** lista para modelos `.glb`.

## Cómo reemplazar el modelo temporal por un modelo `.glb` real

1. Coloca tu archivo exportado en esta carpeta:
   `src/assets/models/agusta-bravo-1000rr.glb`
2. Asegúrate de nombrar los meshes en Blender / Maya con los IDs de `src/data/motorcycleParts.js` (`motor`, `frenos`, `suspension-delantera`, `carenado`, `escape`, etc.).
3. En `src/components/motorcycle/MotorcycleModel.jsx`, descomenta o activa el cargador `useGLTF('/models/agusta-bravo-1000rr.glb')` dentro del componente `ThreeMotorcycleScene` para proyectar automáticamente el modelo 3D con el mismo sistema de hotspots y panel lateral de repuestos.
