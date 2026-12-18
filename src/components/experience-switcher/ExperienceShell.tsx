"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import type {
  ExperienceConfigItem,
  ExperienceId,
  PortfolioContent,
} from "@/data/portfolio";
import { ExperienceSwitcherModal } from "./ExperienceSwitcherModal";
import { ExperienceTransition } from "./ExperienceTransition";
import type { ExperienceViewProps } from "./types";

const ExperienceFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#04060b] font-mono text-xs tracking-widest text-slate-400 uppercase">
    Loading Experience...
  </div>
);

const AestheticExperience = dynamic<ExperienceViewProps>(
  () =>
    import("@/experiences/aesthetic/AestheticExperience").then(
      (m) => m.AestheticExperience
    ),
  { ssr: false, loading: ExperienceFallback }
);

const FuturisticExperience = dynamic<ExperienceViewProps>(
  () =>
    import("@/experiences/futuristic/FuturisticExperience").then(
      (m) => m.FuturisticExperience
    ),
  { ssr: false, loading: ExperienceFallback }
);

const PixelExperience = dynamic<ExperienceViewProps>(
  () =>
    import("@/experiences/pixel/PixelExperience").then(
      (m) => m.PixelExperience
    ),
  { ssr: false, loading: ExperienceFallback }
);

const SwissExperience = dynamic<ExperienceViewProps>(
  () =>
    import("@/experiences/swiss/SwissExperience").then(
      (m) => m.SwissExperience
    ),
  { ssr: false, loading: ExperienceFallback }
);

const CreativeExperience = dynamic<ExperienceViewProps>(
  () =>
    import("@/experiences/creative/CreativeExperience").then(
      (m) => m.CreativeExperience
    ),
  { ssr: false, loading: ExperienceFallback }
);

const TerminalExperience = dynamic<ExperienceViewProps>(
  () =>
    import("@/experiences/terminal/TerminalExperience").then(
      (m) => m.TerminalExperience
    ),
  { ssr: false, loading: ExperienceFallback }
);

const DimensionExperience = dynamic<ExperienceViewProps>(
  () =>
    import("@/experiences/dimension/DimensionExperience").then(
      (m) => m.DimensionExperience
    ),
  { ssr: false, loading: ExperienceFallback }
);

const STORAGE_KEY = "ms_portfolio_experience";
const SECTION_IDS = [
  "home",
  "about",
  "experience",
  "skills",
  "projects",
  "education",
  "contact",
];

function findCurrentSectionId(): string | null {
  if (typeof window === "undefined") return null;
  let closestId: string | null = null;
  let minDistance = Infinity;
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const dist = Math.abs(el.getBoundingClientRect().top);
    if (dist < minDistance) {
      minDistance = dist;
      closestId = id;
    }
  }
  return closestId;
}

export function ExperienceShell({ content }: { content: PortfolioContent }) {
  const enabledItems = useMemo<ExperienceConfigItem[]>(() => {
    return [...content.experiences.items]
      .filter((item) => item.enabled)
      .sort((a, b) => a.order - b.order);
  }, [content.experiences.items]);

  const fallbackId = useMemo<ExperienceId>(() => {
    const def = content.experiences.defaultExperienceId;
    if (enabledItems.some((item) => item.id === def)) return def;
    return enabledItems[0]?.id ?? "futuristic";
  }, [content.experiences.defaultExperienceId, enabledItems]);

  const [activeId, setActiveId] = useState<ExperienceId>(fallbackId);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [transitionTarget, setTransitionTarget] =
    useState<ExperienceId | null>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const queryExp = params.get("exp") as ExperienceId | null;
      if (queryExp && enabledItems.some((item) => item.id === queryExp)) {
        setActiveId(queryExp);
        return;
      }

      const saved = window.localStorage.getItem(
        STORAGE_KEY
      ) as ExperienceId | null;
      if (saved && enabledItems.some((item) => item.id === saved)) {
        setActiveId(saved);
      } else {
        setActiveId(fallbackId);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [enabledItems, fallbackId]);

  const handleSelectExperience = useCallback(
    (nextId: ExperienceId) => {
      setSwitcherOpen(false);
      if (nextId === activeId) return;

      const currentSection = findCurrentSectionId();
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      window.localStorage.setItem(STORAGE_KEY, nextId);

      if (reduced) {
        setActiveId(nextId);
        if (currentSection && currentSection !== "home") {
          setTimeout(() => {
            document
              .getElementById(currentSection)
              ?.scrollIntoView({ behavior: "auto" });
          }, 80);
        }
        return;
      }

      setTransitionTarget(nextId);
      setTimeout(() => {
        setActiveId(nextId);
        setTimeout(() => {
          setTransitionTarget(null);
          if (currentSection && currentSection !== "home") {
            document
              .getElementById(currentSection)
              ?.scrollIntoView({ behavior: "auto" });
          }
        }, 180);
      }, 220);
    },
    [activeId]
  );

  const activeConfig =
    enabledItems.find((item) => item.id === activeId) ?? enabledItems[0];

  const viewProps: ExperienceViewProps = {
    content,
    config: activeConfig,
    onOpenSwitcher: () => setSwitcherOpen(true),
  };

  return (
    <>
      {activeId === "aesthetic" && <AestheticExperience {...viewProps} />}
      {activeId === "futuristic" && <FuturisticExperience {...viewProps} />}
      {activeId === "pixel" && <PixelExperience {...viewProps} />}
      {activeId === "swiss" && <SwissExperience {...viewProps} />}
      {activeId === "creative" && <CreativeExperience {...viewProps} />}
      {activeId === "terminal" && <TerminalExperience {...viewProps} />}
      {activeId === "dimension" && <DimensionExperience {...viewProps} />}

      <ExperienceTransition targetId={transitionTarget} />

      <ExperienceSwitcherModal
        open={switcherOpen}
        items={enabledItems}
        activeId={activeId}
        onSelect={handleSelectExperience}
        onClose={() => setSwitcherOpen(false)}
      />
    </>
  );
}
