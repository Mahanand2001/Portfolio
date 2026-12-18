"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

type CursorVariant = "default" | "link" | "project";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [isVisible, setIsVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.45 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setEnabled(true);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectEl = target.closest("[data-cursor='project']");
      if (projectEl) {
        setVariant("project");
        return;
      }

      const interactiveEl = target.closest("a, button, [role='button'], input, textarea, [data-cursor='link']");
      if (interactiveEl) {
        setVariant("link");
        return;
      }

      setVariant("default");
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [cursorX, cursorY, isVisible, shouldReduceMotion]);

  if (!enabled || !isVisible) return null;

  const size = variant === "project" ? 72 : variant === "link" ? 44 : 24;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden md:flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: size,
        height: size,
        borderColor:
          variant === "project"
            ? "rgba(34, 211, 238, 0.9)"
            : variant === "link"
              ? "rgba(59, 130, 246, 0.85)"
              : "rgba(248, 250, 252, 0.45)",
        backgroundColor:
          variant === "project"
            ? "rgba(34, 211, 238, 0.14)"
            : variant === "link"
              ? "rgba(59, 130, 246, 0.12)"
              : "transparent",
      }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      <div
        className="h-full w-full rounded-full border transition-colors"
        style={{ borderColor: "inherit" }}
      />
      {variant === "project" && (
        <span className="absolute font-mono text-[10px] font-semibold tracking-widest text-cyan-300 uppercase">
          VIEW
        </span>
      )}
    </motion.div>
  );
}
