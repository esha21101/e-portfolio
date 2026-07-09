"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Environment,
} from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function AnimatedSphere() {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const x = (state.mouse.x * Math.PI) / 8;
    const y = (state.mouse.y * Math.PI) / 8;

    mesh.current.rotation.x = THREE.MathUtils.lerp(
      mesh.current.rotation.x,
      y,
      0.05
    );

    mesh.current.rotation.y = THREE.MathUtils.lerp(
      mesh.current.rotation.y,
      x,
      0.05
    );
  });

  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <mesh ref={mesh}>
        <sphereGeometry args={[1, 256, 256]} />

        <MeshDistortMaterial
          color="#ffffff"
          distort={0.18}
          speed={1.5}
          roughness={0.15}
          metalness={0.1}
        />
      </mesh>
    </Float>
  );
}

export default function HeroSphere() {
  return (
    <div className="w-full h-[520px]">

      <Canvas
        camera={{ position: [0, 0, 3] }}
      >

        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 3, 3]}
          intensity={2}
        />

        <directionalLight
          position={[-3, -2, -2]}
          intensity={1}
        />

        <Environment preset="city" />

        <AnimatedSphere />

      </Canvas>

    </div>
  );
}