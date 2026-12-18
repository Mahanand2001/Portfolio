"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ExperienceId } from "@/data/portfolio";

const TRANSITION_STYLES: Record<
  ExperienceId,
  { bg: string; label: string; text: string }
> = {
  aesthetic: {
    bg: "#f6f2eb",
    label: "ENTERING // THE AESTHETE",
    text: "#1e1c1a",
  },
  futuristic: {
    bg: "#04060b",
    label: "INITIALIZING // NEO DIGITAL",
    text: "#22d3ee",
  },
  pixel: {
    bg: "#0c0e1d",
    label: "LOADING // PIXELVERSE 8-BIT",
    text: "#39ff14",
  },
  swiss: {
    bg: "#ffffff",
    label: "ALIGNING // GRID SYSTEM",
    text: "#dc2626",
  },
  creative: {
    bg: "#111111",
    label: "REMIXING // CREATIVE CHAOS",
    text: "#d9ff00",
  },
  terminal: {
    bg: "#0a0e12",
    label: "$ exec dev-terminal --boot",
    text: "#4ade80",
  },
  dimension: {
    bg: "#0a0c10",
    label: "RENDERING // DIMENSION 3D",
    text: "#38bdf8",
  },
};

export function ExperienceTransition({
  targetId,
}: {
  targetId: ExperienceId | null;
}) {
  const style = targetId ? TRANSITION_STYLES[targetId] : null;

  return (
    <AnimatePresence>
      {targetId && style && (
        <motion.div
          key={targetId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeInOut" }}
          className="pointer-events-none fixed inset-0 z-[150] flex items-center justify-center"
          style={{ backgroundColor: style.bg }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.2 }}
            className="font-mono text-xs tracking-[0.28em] uppercase sm:text-sm"
            style={{ color: style.text }}
          >
            {style.label}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
