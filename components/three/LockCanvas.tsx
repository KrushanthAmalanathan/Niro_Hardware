"use client";

import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";

function LockModel({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  // optional: tweak materials slightly to look premium
  scene.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
  });

  return <primitive object={scene} />;
}

export default function LockCanvas({
  url = "/models/lock.glb",
}: {
  url?: string;
}) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-md">
      <Canvas
        shadows
        camera={{ position: [0, 0.25, 2.2], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* light setup */}
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[3, 4, 2]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-2, 1, 2]} intensity={0.6} />

        {/* model */}
        <group position={[0, -0.2, 0]} rotation={[0, -0.35, 0]}>
          <LockModel url={url} />
        </group>

        {/* environment reflections */}
        <Environment preset="city" />

        {/* controls */}
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.8}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2.8}
        />
      </Canvas>

      {/* subtle gloss overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(255,255,255,0.18),transparent_45%)]" />
    </div>
  );
}

useGLTF.preload("/models/lock.glb");
