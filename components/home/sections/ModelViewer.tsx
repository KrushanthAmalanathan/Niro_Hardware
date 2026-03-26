"use client";

import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";

const MODEL_URL = "/models/model.glb";

function HardwareModel() {
  const { scene } = useGLTF(MODEL_URL);
  const groupRef = useRef<THREE.Group>(null);

  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (!group) return;

    group.position.set(0, 0, 0);
    group.rotation.set(0, 0, 0);
    group.scale.setScalar(1);

    clonedScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    const box = new THREE.Box3().setFromObject(group);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    group.position.x -= center.x;
    group.position.y -= center.y;
    group.position.z -= center.z;

    const maxDim = Math.max(size.x, size.y, size.z);
    const targetSize = 3.2;
    const scale = targetSize / maxDim;

    group.scale.setScalar(scale);

    // nice premium angle
    group.rotation.set(0.08, -0.75, 0);

    const scaledHeight = size.y * scale;
    group.position.y -= scaledHeight * 0.08;
  }, [clonedScene]);

  return (
    <Float speed={1.8} rotationIntensity={0.22} floatIntensity={0.35}>
      <group ref={groupRef}>
        <primitive object={clonedScene} />
      </group>
    </Float>
  );
}

export default function ModelViewer() {
  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5 md:h-[460px] lg:h-[520px]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_35%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(59,130,246,0.10),transparent_35%)]" />

      <Canvas
        camera={{ position: [0, 0.25, 5.2], fov: 35 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} />
        <directionalLight position={[-4, 2, 3]} intensity={1} />
        <pointLight position={[0, 2, 3]} intensity={0.7} />

        <Suspense fallback={null}>
          <Environment preset="city" />
          <HardwareModel />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.9}
          minPolarAngle={Math.PI / 2.3}
          maxPolarAngle={Math.PI / 1.9}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);