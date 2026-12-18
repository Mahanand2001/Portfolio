"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles, X } from "lucide-react";
import type { ExperienceConfigItem, ExperienceId } from "@/data/portfolio";
import { ExperiencePreviewCard } from "./ExperiencePreviewCard";

interface ExperienceSwitcherModalProps {
  open: boolean;
  items: ExperienceConfigItem[];
  activeId: ExperienceId;
  onSelect: (id: ExperienceId) => void;
  onClose: () => void;
}

export function ExperienceSwitcherModal({
  open,
  items,
  activeId,
  onSelect,
  onClose,
}: ExperienceSwitcherModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Explore Portfolio Experiences"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-xl sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-6xl rounded-3xl border border-white/15 bg-[#080c14]/95 p-5 text-white shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] tracking-widest text-cyan-300 uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{items.length} Curated Experiences</span>
                </div>
                <h2 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold text-white sm:text-3xl">
                  Explore Experiences
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Switch between distinct visual universes powered by the same
                  content. No reload required.
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close experience switcher"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Grid of Experiences */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item.id)}
                    className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 focus:ring-2 focus:ring-cyan-400 focus:outline-none ${
                      isActive
                        ? "border-cyan-400/70 bg-cyan-500/10 shadow-[0_0_28px_rgba(34,211,238,0.18)]"
                        : "border-white/10 bg-white/[0.03] hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
                    }`}
                  >
                    <div className="w-full">
                      <ExperiencePreviewCard item={item} isActive={isActive} />

                      <div className="mt-3.5 flex items-center justify-between gap-2">
                        <h3 className="font-[family-name:var(--font-syne)] text-base font-bold text-white">
                          {item.name}
                        </h3>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-cyan-400/20 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                            <Check className="h-3 w-3" />
                            Active
                          </span>
                        )}
                      </div>

                      <p className="mt-0.5 font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                        {item.tagline}
                      </p>

                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-4 flex w-full items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px]">
                      <span
                        className={
                          isActive
                            ? "text-cyan-300"
                            : "text-slate-400 group-hover:text-white"
                        }
                      >
                        {isActive ? "Currently Viewing" : "Select Experience →"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
