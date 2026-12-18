"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DefaultWebGLFallback } from "@/components/three/WebGLGuard";

const SkillsUniverseScene = dynamic(
  () =>
    import("@/components/three/SkillsUniverseScene").then(
      (m) => m.SkillsUniverseScene
    ),
  {
    ssr: false,
    loading: () => <DefaultWebGLFallback label="Loading 3D Tech Arsenal" />,
  }
);

export function SkillsSection({
  data = SKILL_CATEGORIES,
}: {
  data?: SkillCategory[];
}) {
  const [activeId, setActiveId] = useState<string>(data[0]?.id ?? "");
  const activeCategory =
    data.find((cat) => cat.id === activeId) ?? data[0];

  if (!activeCategory) return null;

  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-[-12%] h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Technical Universe"
          title="My Tech Arsenal."
          subtitle="Explore my engineering stack across frontend architecture, backend services, databases, cloud tooling, and core computer science."
        />

        {/* Interactive 3D Orbital Universe + Active Cluster Inspector */}
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          <div className="glass-panel relative h-[360px] overflow-hidden rounded-3xl sm:h-[440px] lg:col-span-7">
            <div className="pointer-events-none absolute top-4 left-4 z-10 rounded-full border border-white/10 bg-[#04060b]/75 px-3 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
              Click any orbital node to inspect
            </div>
            <SkillsUniverseScene
              categories={data}
              activeCategoryId={activeId}
              onSelectCategory={setActiveId}
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Category Selector Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
              {data.map((category) => {
                const isActive = category.id === activeId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(category.id)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all ${
                      isActive
                        ? "border-cyan-400/60 bg-cyan-400/15 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                        : "border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-slate-200"
                    }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>

            {/* Active Cluster Detail Panel */}
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-panel rounded-3xl p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                  {activeCategory.title}
                </h3>
                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor: activeCategory.accent,
                    boxShadow: `0 0 14px ${activeCategory.accent}`,
                  }}
                />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {activeCategory.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeCategory.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-white/10 bg-[#04060b]/80 px-3.5 py-2 font-mono text-xs text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Accessible Full Skill Matrix (SEO & Mobile-Friendly) */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              onClick={() => setActiveId(category.id)}
              className={`glass-panel glass-panel-hover cursor-pointer rounded-2xl p-5 ${
                category.id === activeId ? "border-cyan-400/40" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <h4 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
                  {category.title}
                </h4>
                <span className="font-mono text-[11px] text-slate-500">
                  {category.items.length} skills
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
