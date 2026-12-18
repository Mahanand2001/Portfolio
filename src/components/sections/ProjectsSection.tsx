"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers, Server, Sparkles } from "lucide-react";
import { PROJECTS_DATA, type ProjectItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";

function ProjectPanel({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 6,
      rotateY: x * 6,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      data-cursor="project"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      ref={cardRef}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: "transform 0.22s ease-out",
      }}
      className="glass-panel glass-panel-hover group relative overflow-hidden rounded-3xl p-6 sm:p-10"
    >
      {/* Top Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-[90px] transition-opacity duration-500 group-hover:opacity-40"
        style={{
          background: `linear-gradient(135deg, ${project.accentFrom}, ${project.accentTo})`,
        }}
      />

      <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Interactive Visual Preview */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#04060b] p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="font-mono text-[10px] tracking-widest text-slate-400 uppercase">
                {`0${index + 1} // ${project.id}`}
              </span>
            </div>

            {/* Abstract Animated App Wireframe Preview */}
            <div className="mt-5 space-y-3">
              <div
                className="flex h-24 items-end rounded-xl p-4"
                style={{
                  background: `linear-gradient(135deg, ${project.accentFrom}22, ${project.accentTo}22)`,
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div className="flex w-full items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] tracking-widest text-cyan-300 uppercase">
                      {project.subtitle}
                    </div>
                    <div className="mt-1 font-[family-name:var(--font-syne)] text-xl font-bold text-white">
                      {project.title}
                    </div>
                  </div>
                  <Layers className="h-6 w-6 text-cyan-300/80 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {project.features.slice(0, 3).map((feat) => (
                  <div
                    key={feat}
                    className="rounded-lg border border-white/5 bg-white/[0.03] p-2.5 font-mono text-[10px] leading-snug text-slate-300"
                  >
                    {feat}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Details & CTAs */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              {project.subtitle}
            </span>
          </div>

          <h3 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold text-white sm:text-4xl">
            {project.title}
          </h3>

          <p className="mt-4 text-base leading-relaxed text-slate-300">
            {project.description}
          </p>

          {project.impact && (
            <div className="mt-5 inline-flex items-start gap-2.5 rounded-2xl border border-cyan-400/25 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
              <span>{project.impact}</span>
            </div>
          )}

          {/* Features */}
          <div className="mt-6">
            <h4 className="font-mono text-[11px] tracking-widest text-slate-400 uppercase">
              Key Capabilities
            </h4>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-sm text-slate-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-[#04060b]/80 px-3.5 py-1 font-mono text-xs text-slate-200"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Verified Links */}
          {(project.liveDemoUrl || project.backendUrl || project.githubUrl) && (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {project.liveDemoUrl && (
                <MagneticButton
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)] transition hover:shadow-[0_0_36px_rgba(34,211,238,0.48)]"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              )}

              {project.backendUrl && (
                <MagneticButton
                  href={project.backendUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                >
                  <Server className="h-4 w-4 text-cyan-400" />
                  <span>Backend Service</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              )}
              {project.githubUrl && (
                <MagneticButton
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({
  data = PROJECTS_DATA,
}: {
  data?: ProjectItem[];
}) {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Selected Works."
          subtitle="Full-stack MERN applications engineered with modular architectures, secure authentication, and responsive user experiences."
        />

        <div className="mt-14 space-y-10">
          {data.map((project, idx) => (
            <ProjectPanel key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
