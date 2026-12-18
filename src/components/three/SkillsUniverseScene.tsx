"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { WebGLGuard, DefaultWebGLFallback } from "./WebGLGuard";

interface SkillsUniverseSceneProps {
  categories?: SkillCategory[];
  activeCategoryId: string;
  onSelectCategory: (id: string) => void;
}

function OrbitalNodes({
  categories = SKILL_CATEGORIES,
  activeCategoryId,
  onSelectCategory,
}: SkillsUniverseSceneProps) {
  const orbitRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (orbitRef.current) {
      orbitRef.current.rotation.y += delta * 0.14;
    }
  });

  const radius = 2.55;

  return (
    <group>
      {/* Central Core */}
      <Float speed={1.8} floatIntensity={0.4}>
        <mesh>
          <octahedronGeometry args={[0.72, 1]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.9}
            roughness={0.2}
            emissive="#2563eb"
            emissiveIntensity={0.35}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.92, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
        </mesh>
      </Float>

      {/* Orbital Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.012, 16, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.28} />
      </mesh>

      {/* Skill Category Nodes */}
      <group ref={orbitRef}>
        {categories.map((category, index) => {
          const angle = (index / Math.max(categories.length, 1)) * Math.PI * 2;
          const x = Math.cos(angle) * radius;
          const z = Math.sin(angle) * radius;
          const y = Math.sin(angle * 2) * 0.45;
          const isActive = category.id === activeCategoryId;

          return (
            <group key={category.id} position={[x, y, z]}>
              <mesh
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCategory(category.id);
                }}
                onPointerOver={() => {
                  document.body.style.cursor = "pointer";
                }}
                onPointerOut={() => {
                  document.body.style.cursor = "auto";
                }}
              >
                <dodecahedronGeometry args={[isActive ? 0.34 : 0.24, 0]} />
                <meshStandardMaterial
                  color={category.accent}
                  emissive={category.accent}
                  emissiveIntensity={isActive ? 0.9 : 0.35}
                  metalness={0.6}
                  roughness={0.2}
                />
              </mesh>
              <Html
                center
                distanceFactor={8}
                position={[0, 0.55, 0]}
                style={{ pointerEvents: "auto" }}
              >
                <button
                  type="button"
                  onClick={() => onSelectCategory(category.id)}
                  className={`whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-all ${
                    isActive
                      ? "border-cyan-300 bg-cyan-500/25 text-white shadow-[0_0_18px_rgba(34,211,238,0.45)]"
                      : "border-white/15 bg-[#090d16]/85 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {category.title}
                </button>
              </Html>
            </group>
          );
        })}
      </group>
    </group>
  );
}

export function SkillsUniverseScene({
  categories = SKILL_CATEGORIES,
  activeCategoryId,
  onSelectCategory,
}: SkillsUniverseSceneProps) {
  return (
    <WebGLGuard fallback={<DefaultWebGLFallback label="3D Tech Arsenal Orbit" />}>
      <Canvas
        dpr={[1, 1.65]}
        camera={{ position: [0, 1.8, 6.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#38bdf8" />
        <pointLight position={[-4, -3, 3]} intensity={1.6} color="#8b5cf6" />
        <OrbitalNodes
          categories={categories}
          activeCategoryId={activeCategoryId}
          onSelectCategory={onSelectCategory}
        />
      </Canvas>
    </WebGLGuard>
  );
}
