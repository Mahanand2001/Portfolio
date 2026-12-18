"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { WebGLGuard, DefaultWebGLFallback } from "./WebGLGuard";

function CyberCore({
  scrollProgress,
  reducedMotion,
}: {
  scrollProgress: number;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const speed = reducedMotion ? 0.05 : 1;

    // Smooth pointer parallax
    const targetX = state.pointer.y * 0.28;
    const targetY = state.pointer.x * 0.35;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX + scrollProgress * 0.6,
      0.05
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.14 * speed,
      0.05
    );

    const targetScale = 1 - scrollProgress * 0.22;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, Math.max(0.7, targetScale), 0.08)
    );

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.18 * speed;
      wireRef.current.rotation.z += delta * 0.08 * speed;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.24 * speed;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.19 * speed;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.35}
      floatIntensity={reducedMotion ? 0 : 0.6}
    >
      <group ref={groupRef}>
        {/* Inner Metallic Core */}
        <mesh>
          <icosahedronGeometry args={[1.32, 2]} />
          <meshStandardMaterial
            color="#0b1324"
            metalness={0.92}
            roughness={0.18}
            envMapIntensity={1.4}
          />
        </mesh>

        {/* Electric Blue Wireframe Shell */}
        <mesh ref={wireRef}>
          <icosahedronGeometry args={[1.54, 2]} />
          <meshBasicMaterial
            color="#38bdf8"
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Outer Subtle Violet Cage */}
        <mesh rotation={[0.4, 0.8, 0]}>
          <octahedronGeometry args={[1.95, 1]} />
          <meshBasicMaterial
            color="#8b5cf6"
            wireframe
            transparent
            opacity={0.16}
          />
        </mesh>

        {/* Orbital Ring 1 */}
        <mesh ref={ring1Ref} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.25, 0.015, 16, 120]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.65} />
        </mesh>

        {/* Orbital Ring 2 */}
        <mesh ref={ring2Ref} rotation={[-Math.PI / 3.2, -0.45, 0.4]}>
          <torusGeometry args={[2.6, 0.012, 16, 120]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

export function HeroScene() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    const rafId = requestAnimationFrame(checkViewport);
    window.addEventListener("resize", checkViewport, { passive: true });

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReducedMotion(mq.matches);
    const mqRafId = requestAnimationFrame(onMq);
    mq.addEventListener("change", onMq);

    const onScroll = () => {
      const maxScroll = Math.max(window.innerHeight, 600);
      setScrollProgress(Math.min(1, window.scrollY / maxScroll));
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(mqRafId);
      window.removeEventListener("resize", checkViewport);
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const particleCount = useMemo(() => (isMobile ? 45 : 110), [isMobile]);

  return (
    <WebGLGuard fallback={<DefaultWebGLFallback label="Hero 3D Digital Core" />}>
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 1.85]}
        camera={{ position: [0, 0, isMobile ? 7.2 : 6.0], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={1.8} color="#38bdf8" />
        <pointLight position={[-4, -3, 3]} intensity={2.4} color="#8b5cf6" />
        <pointLight position={[3, 4, -2]} intensity={2.0} color="#22d3ee" />

        <CyberCore scrollProgress={scrollProgress} reducedMotion={reducedMotion} />

        <Sparkles
          count={particleCount}
          scale={8.5}
          size={isMobile ? 1.4 : 1.8}
          speed={reducedMotion ? 0 : 0.35}
          opacity={0.55}
          color="#38bdf8"
        />
      </Canvas>
    </WebGLGuard>
  );
}
