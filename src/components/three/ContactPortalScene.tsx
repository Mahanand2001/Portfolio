"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLGuard, DefaultWebGLFallback } from "./WebGLGuard";

function DigitalPortal() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRef.current) {
      outerRef.current.rotation.z += delta * 0.14;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z -= delta * 0.22;
    }
  });

  return (
    <group position={[0, 0, -1]}>
      <mesh ref={outerRef}>
        <torusGeometry args={[2.5, 0.025, 16, 120]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.4} />
      </mesh>
      <mesh ref={innerRef} rotation={[0.3, 0.2, 0]}>
        <torusGeometry args={[1.85, 0.018, 16, 100]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.15, 32, 32]} />
        <meshStandardMaterial
          color="#090d16"
          metalness={0.85}
          roughness={0.25}
          emissive="#1e3a8a"
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}

export function ContactPortalScene() {
  return (
    <WebGLGuard fallback={<DefaultWebGLFallback label="Contact Digital Portal" />}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.8], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[0, 2, 4]} intensity={2.2} color="#22d3ee" />
        <pointLight position={[-3, -2, 2]} intensity={1.8} color="#8b5cf6" />
        <DigitalPortal />
        <Sparkles count={55} scale={8} size={1.6} speed={0.25} opacity={0.4} color="#38bdf8" />
      </Canvas>
    </WebGLGuard>
  );
}
