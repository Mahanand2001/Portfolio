"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLGuard, DefaultWebGLFallback } from "@/components/three/WebGLGuard";

function MetallicSpatialSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.35,
        0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.45 + state.clock.elapsedTime * 0.12,
        0.05
      );
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.22;
    }
  });

  return (
    <Float speed={1.4} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef}>
        <mesh>
          <dodecahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial
            color="#cbd5e1"
            metalness={0.96}
            roughness={0.12}
          />
        </mesh>
        <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.25, 0]}>
          <torusGeometry args={[2.1, 0.03, 16, 120]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 3, -0.35, 0.4]}>
          <torusGeometry args={[2.55, 0.015, 16, 120]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

export function DimensionScene() {
  return (
    <WebGLGuard fallback={<DefaultWebGLFallback label="Dimension 3D Spatial Core" />}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.8], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 6, 5]} intensity={2.4} color="#e2e8f0" />
        <pointLight position={[-4, -3, 3]} intensity={2.2} color="#38bdf8" />
        <MetallicSpatialSculpture />
        <Sparkles count={70} scale={8} size={1.4} speed={0.28} opacity={0.45} color="#cbd5e1" />
      </Canvas>
    </WebGLGuard>
  );
}
