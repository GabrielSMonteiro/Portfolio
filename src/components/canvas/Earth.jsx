import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";

const Earth = () => {
  // FALLBACK: Usando scene.gltf porque o gabriel.gltf atual está incompleto/corrompido (falta o arquivo .bin).
  // Substitua de volta para "/planet/gabriel.gltf" quando você colocar o modelo completo na pasta public/planet/
  const earth = useGLTF("/planet/scene.gltf");

  return (
    <primitive
      object={earth.scene}
      scale={1.85}
      position={[0, -0.7, 0]}
      rotation={[0, 0.4, 0]}
    />
  );
};

const EarthCanvas = () => {
  return (
    <Canvas
      shadows
      frameloop='always'
      dpr={[1, 2]}
      gl={{ preserveDrawingBuffer: true }}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [0, 1.5, 5],
      }}
    >
      <Suspense fallback={<CanvasLoader />}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <pointLight position={[-5, 3, 2]} intensity={1.5} />

        <OrbitControls
          enablePan={false}
          minDistance={3}
          maxDistance={8}
          autoRotate
          autoRotateSpeed={1.5}
        />
        <Earth />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
