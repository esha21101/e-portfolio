"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";

export default function HeroSphere() {
  return (
    <div className="w-full h-[500px]">

      <Canvas camera={{ position: [0, 0, 3] }}>

        <ambientLight intensity={2} />

        <directionalLight position={[2, 2, 2]} />

        <Float
          speed={2}
          rotationIntensity={1}
          floatIntensity={2}
        >

          <mesh>

            <sphereGeometry args={[1, 128, 128]} />

            <MeshDistortMaterial
              color="#ffffff"
              distort={0.25}
              speed={2}
              roughness={0.1}
            />

          </mesh>

        </Float>

      </Canvas>

    </div>
  );
}