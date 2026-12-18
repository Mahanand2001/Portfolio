"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLGuard, DefaultWebGLFallback } from "./WebGLGuard";

function ArchitecturalKnot() {
  const knotRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (knotRef.current) {
      knotRef.current.rotation.x += delta * 0.16;
      knotRef.current.rotation.y += delta * 0.22;
      knotRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.08;
    }
    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.12;
      cageRef.current.rotation.z += delta * 0.08;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.5}>
      <group>
        <mesh ref={knotRef}>
          <torusKnotGeometry args={[1.05, 0.32, 160, 24]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.88}
            roughness={0.16}
            emissive="#1d4ed8"
            emissiveIntensity={0.25}
          />
        </mesh>
        <mesh ref={cageRef}>
          <icosahedronGeometry args={[2.05, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.2} />
        </mesh>
      </group>
    </Float>
  );
}

export function AboutOrbScene() {
  return (
    <WebGLGuard fallback={<DefaultWebGLFallback label="About 3D Visualization" />}>
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 4]} intensity={2.2} color="#22d3ee" />
        <pointLight position={[-4, -2, 3]} intensity={2.0} color="#8b5cf6" />
        <ArchitecturalKnot />
        <Sparkles count={45} scale={6} size={1.5} speed={0.3} opacity={0.45} color="#a78bfa" />
      </Canvas>
    </WebGLGuard>
  );
}
