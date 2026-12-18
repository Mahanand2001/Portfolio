"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Sparkles } from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import type { ExperienceViewProps } from "@/components/experience-switcher/types";
import { DefaultWebGLFallback } from "@/components/three/WebGLGuard";

const DimensionScene = dynamic(
  () => import("./DimensionScene").then((m) => m.DimensionScene),
  {
    ssr: false,
    loading: () => <DefaultWebGLFallback label="Loading Spatial 3D Scene" />,
  }
);

export function DimensionExperience({
  content,
  config,
  onOpenSwitcher,
}: ExperienceViewProps) {
  const [copied, setCopied] = useState(false);
  const headline = config.customHeroHeadline || "BEYOND THE INTERFACE.";

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-100 selection:bg-sky-400/30">
      {/* Spatial Graphite Nav */}
      <header className="sticky top-0 z-40 border-b border-slate-200/10 bg-[#0a0c10]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="font-[family-name:var(--font-syne)] text-sm font-bold tracking-[0.2em] text-slate-200 uppercase"
          >
            DIMENSION // MS
          </button>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="text-xs tracking-wider text-slate-400 uppercase transition hover:text-sky-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenSwitcher}
            className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-sky-400/10 px-4 py-1.5 font-mono text-xs text-sky-200 transition hover:bg-sky-400/20"
          >
            <Sparkles className="h-3.5 w-3.5 text-sky-400" />
            <span>Explore Experiences</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6">
        {/* SPATIAL HERO */}
        <section
          id="home"
          className="relative grid min-h-[88vh] items-center gap-10 py-16 lg:grid-cols-12"
        >
          <div className="relative z-10 space-y-6 lg:col-span-6">
            <span className="inline-block rounded-full border border-slate-400/25 bg-slate-800/40 px-4 py-1 font-mono text-xs tracking-widest text-sky-300 uppercase">
              {content.hero.name} — {content.hero.availability}
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="font-[family-name:var(--font-syne)] text-5xl leading-[0.98] font-extrabold tracking-tight text-slate-100 sm:text-7xl"
            >
              {headline}
            </motion.h1>

            <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
              {content.hero.supportingText}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="rounded-full bg-gradient-to-r from-slate-200 to-sky-300 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:shadow-[0_0_28px_rgba(56,189,248,0.4)]"
              >
                Enter Spatial Works
              </button>
              <a
                href={content.hero.resumePath}
                download="Mahanand_Sharma_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-slate-500/40 px-6 py-3 text-sm text-slate-200 transition hover:border-sky-400/50"
              >
                <Download className="h-4 w-4 text-sky-400" />
                Resume
              </a>
            </div>
          </div>

          <div className="h-[380px] sm:h-[480px] lg:col-span-6">
            <DimensionScene />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20">
          <div className="rounded-3xl border border-slate-200/10 bg-gradient-to-br from-[#12161f] to-[#0b0e14] p-8 sm:p-12">
            <span className="font-mono text-xs tracking-widest text-sky-400 uppercase">
              01 // Spatial Profile
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold sm:text-4xl">
              {content.about.title}
            </h2>
            <div className="mt-6 space-y-4 text-slate-300">
              {content.about.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-20">
          <span className="font-mono text-xs tracking-widest text-sky-400 uppercase">
            02 // Trajectory
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold sm:text-4xl">
            Experience That Builds Impact.
          </h2>
          <div className="mt-8 space-y-6">
            {content.experience.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-slate-200/10 bg-[#10141d] p-8"
              >
                <div className="flex flex-wrap justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <div className="font-mono text-xs text-sky-400 uppercase">
                      {exp.company} · {exp.location}
                    </div>
                    <h3 className="mt-1 font-[family-name:var(--font-syne)] text-2xl font-bold">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{exp.duration}</span>
                </div>
                <p className="mt-4 text-slate-300">{exp.description}</p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {exp.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-slate-200/10 bg-[#0a0c10] p-4"
                    >
                      <div className="font-[family-name:var(--font-syne)] text-2xl font-bold text-sky-300">
                        {m.value}
                        {m.suffix}
                      </div>
                      <div className="font-mono text-[11px] text-slate-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className="text-sm text-slate-300">
                      • {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-20">
          <span className="font-mono text-xs tracking-widest text-sky-400 uppercase">
            03 // Floating Stack
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold sm:text-4xl">
            My Tech Arsenal.
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.skills.map((cat) => (
              <motion.div
                key={cat.id}
                whileHover={{ y: -4 }}
                className="rounded-3xl border border-slate-200/10 bg-[#10141d] p-6"
              >
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-slate-100">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">{cat.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200/10 bg-[#0a0c10] px-3 py-1 font-mono text-xs text-sky-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20">
          <span className="font-mono text-xs tracking-widest text-sky-400 uppercase">
            04 // 3D Showcases
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold sm:text-4xl">
            Selected Works.
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {content.projects.map((proj) => (
              <motion.article
                key={proj.id}
                whileHover={{ y: -4 }}
                className="flex flex-col justify-between rounded-3xl border border-slate-200/15 bg-gradient-to-b from-[#131823] to-[#0c0f16] p-8"
              >
                <div>
                  <span className="font-mono text-xs text-sky-400 uppercase">
                    {proj.subtitle}
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-syne)] text-3xl font-bold">
                    {proj.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {proj.description}
                  </p>
                  {proj.impact && (
                    <p className="mt-4 rounded-xl border border-sky-400/20 bg-sky-400/10 p-3 text-xs text-sky-200">
                      {proj.impact}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {(proj.liveDemoUrl || proj.backendUrl || proj.githubUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-sky-300 px-5 py-2 text-xs font-semibold text-slate-950"
                      >
                        Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.backendUrl && (
                      <a
                        href={proj.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/30 px-5 py-2 text-xs text-slate-200"
                      >
                        Backend <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/30 px-5 py-2 text-xs text-slate-200"
                      >
                        GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTS */}
        <section id="education" className="grid gap-8 py-16 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200/10 bg-[#10141d] p-7">
            <span className="font-mono text-xs text-sky-400 uppercase">Education</span>
            <h3 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold">
              {content.education.degree}
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              {content.education.institution} ({content.education.graduation})
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {content.education.coursework.map((c) => (
                <span key={c} className="rounded-full bg-white/5 px-3 py-1 text-xs">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200/10 bg-[#10141d] p-7">
            <span className="font-mono text-xs text-sky-400 uppercase">
              Certifications
            </span>
            <div className="mt-4 space-y-2.5">
              {content.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[#0a0c10] p-3 text-xs"
                >
                  <span>{cert.title}</span>
                  <span className="text-sky-300">{cert.status}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 text-center">
          <h2 className="font-[family-name:var(--font-syne)] text-4xl font-bold sm:text-5xl">
            {content.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-400">
            {content.contact.supportingText}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${content.contact.email}`}
              className="rounded-full bg-sky-300 px-6 py-3 text-xs font-semibold text-slate-950"
            >
              {content.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/30 px-5 py-3 text-xs"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy Email"}
            </button>
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-400/30 px-5 py-3 text-xs"
            >
              LinkedIn
            </a>
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-400/30 px-5 py-3 text-xs"
            >
              GitHub
            </a>
          </div>
          <footer className="mt-14 border-t border-white/10 pt-6 font-mono text-xs text-slate-500">
            {content.contact.footerText} · {content.contact.location}
          </footer>
        </section>
      </main>
    </div>
  );
}
