"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sphere() {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    mesh.current.rotation.y += 0.002;

    mesh.current.rotation.x = THREE.MathUtils.lerp(
      mesh.current.rotation.x,
      state.mouse.y * 0.4,
      0.05
    );

    mesh.current.rotation.z = THREE.MathUtils.lerp(
      mesh.current.rotation.z,
      -state.mouse.x * 0.4,
      0.05
    );

    mesh.current.position.y = Math.sin(t) * 0.08;
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>

      <mesh ref={mesh}>

        <sphereGeometry args={[1, 256, 256]} />

        <MeshDistortMaterial
          color="#ffffff"
          distort={0.15}
          speed={2}
          roughness={0.05}
          metalness={0.15}
        />

      </mesh>

    </Float>
  );
}

export default function HeroSphere() {
  return (
    <div className="w-full h-[520px]">

      <Canvas camera={{ position: [0, 0, 3] }}>

        <ambientLight intensity={0.8} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <directionalLight
          position={[-5, -2, -2]}
          intensity={0.7}
        />

        <Environment preset="studio" />

        <Sphere />

      </Canvas>

    </div>
  );
}