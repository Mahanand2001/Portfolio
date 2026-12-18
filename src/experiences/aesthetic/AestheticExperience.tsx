"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Menu, Sparkles, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import type { ExperienceViewProps } from "@/components/experience-switcher/types";

export function AestheticExperience({
  content,
  config,
  onOpenSwitcher,
}: ExperienceViewProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const headline =
    config.customHeroHeadline ||
    "Crafting digital experiences through code and creativity.";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#f6f2eb] text-[#1e1c1a] selection:bg-[#7c6855]/20">
      {/* Editorial Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#1e1c1a]/10 bg-[#f6f2eb]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("home");
            }}
            className="font-[family-name:var(--font-playfair)] text-lg font-semibold tracking-tight italic"
          >
            {content.hero.name}
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_ITEMS.slice(1).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="text-xs tracking-[0.16em] text-[#5c534a] uppercase transition hover:text-[#1e1c1a]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenSwitcher}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#7c6855]/40 bg-[#efe9df] px-4 py-1.5 text-xs font-medium text-[#1e1c1a] transition hover:bg-[#1e1c1a] hover:text-[#f6f2eb]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#7c6855]" />
              <span>Explore Experiences</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle menu"
              className="rounded-full border border-[#1e1c1a]/15 p-2 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-[#1e1c1a]/10 bg-[#efe9df] px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="text-xs tracking-[0.16em] text-[#1e1c1a] uppercase"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* HERO */}
        <section
          id="home"
          className="grid items-end gap-12 border-b border-[#1e1c1a]/12 py-20 sm:py-28 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <p className="text-xs tracking-[0.26em] text-[#7c6855] uppercase">
              {content.hero.availability} · {content.hero.role}
            </p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mt-5 font-[family-name:var(--font-playfair)] text-5xl leading-[1.02] font-normal tracking-tight text-[#1e1c1a] sm:text-7xl"
            >
              <span className="block text-sm font-sans tracking-[0.25em] text-[#7c6855] uppercase mb-4">
                {content.hero.name}
              </span>
              <span className="italic">{headline}</span>
            </motion.h1>
          </div>

          <div className="space-y-6 lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#5c534a]">
              {content.hero.supportingText}
            </p>
            <p className="border-t border-[#1e1c1a]/12 pt-4 text-xs tracking-widest text-[#7c6855] uppercase">
              {content.hero.stack}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="rounded-full bg-[#1e1c1a] px-6 py-3 text-xs tracking-widest text-[#f6f2eb] uppercase transition hover:bg-[#7c6855]"
              >
                Selected Works
              </button>
              <a
                href={content.hero.resumePath}
                download="Mahanand_Sharma_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#1e1c1a]/25 px-5 py-3 text-xs tracking-widest text-[#1e1c1a] uppercase transition hover:border-[#1e1c1a]"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="grid gap-12 border-b border-[#1e1c1a]/12 py-20 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <span className="text-xs tracking-[0.25em] text-[#7c6855] uppercase">
              01 — Profile
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-normal italic">
              {content.about.title}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {content.about.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-[#3d3732]">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 pt-4">
              {content.about.floatingTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#7c6855]/30 bg-[#efe9df] px-3.5 py-1 text-xs text-[#5c534a]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="border-b border-[#1e1c1a]/12 py-20"
        >
          <div className="mb-12">
            <span className="text-xs tracking-[0.25em] text-[#7c6855] uppercase">
              02 — Practice
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-normal italic">
              Experience That Builds Impact.
            </h2>
          </div>

          <div className="space-y-10">
            {content.experience.map((exp, idx) => (
              <article
                key={idx}
                className="rounded-3xl border border-[#1e1c1a]/12 bg-[#efe9df]/60 p-8 sm:p-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#1e1c1a]/10 pb-6">
                  <div>
                    <p className="text-xs tracking-[0.2em] text-[#7c6855] uppercase">
                      {exp.company} · {exp.location}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-2xl font-semibold sm:text-3xl">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="text-xs tracking-widest text-[#5c534a] uppercase">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#3d3732]">
                  {exp.description}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {exp.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border-l-2 border-[#7c6855]/40 pl-4"
                    >
                      <div className="font-[family-name:var(--font-playfair)] text-3xl font-semibold">
                        {m.value}
                        {m.suffix}
                      </div>
                      <div className="mt-1 text-xs text-[#5c534a]">{m.label}</div>
                    </div>
                  ))}
                </div>

                <ul className="mt-8 grid gap-2.5 sm:grid-cols-2">
                  {exp.achievements.map((a, aIdx) => (
                    <li
                      key={aIdx}
                      className="flex items-start gap-2.5 text-sm text-[#3d3732]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#7c6855]" />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="border-b border-[#1e1c1a]/12 py-20">
          <span className="text-xs tracking-[0.25em] text-[#7c6855] uppercase">
            03 — Craft &amp; Capabilities
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-normal italic">
            My Tech Arsenal.
          </h2>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {content.skills.map((cat) => (
              <div
                key={cat.id}
                className="border-t border-[#1e1c1a]/20 pt-5"
              >
                <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5c534a]">
                  {cat.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[#efe9df] px-3 py-1 text-xs text-[#3d3732]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="border-b border-[#1e1c1a]/12 py-20">
          <span className="text-xs tracking-[0.25em] text-[#7c6855] uppercase">
            04 — Editorial Case Studies
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-normal italic">
            Selected Works.
          </h2>

          <div className="mt-12 space-y-12">
            {content.projects.map((proj, idx) => (
              <article
                key={proj.id}
                className="group grid gap-8 rounded-3xl border border-[#1e1c1a]/12 bg-[#efe9df]/50 p-8 transition hover:border-[#7c6855]/50 lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <span className="text-xs tracking-[0.22em] text-[#7c6855] uppercase">
                      Case Study 0{idx + 1}
                    </span>
                    <h3 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl font-semibold">
                      {proj.title}
                    </h3>
                    <p className="mt-1 text-sm italic text-[#5c534a]">
                      {proj.subtitle}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#1e1c1a]/15 px-3 py-1 text-xs text-[#3d3732]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-5 lg:col-span-7">
                  <p className="text-base leading-relaxed text-[#3d3732]">
                    {proj.description}
                  </p>
                  {proj.impact && (
                    <p className="border-l-2 border-[#7c6855] pl-4 text-sm italic text-[#5c534a]">
                      {proj.impact}
                    </p>
                  )}
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {proj.features.map((f) => (
                      <li key={f} className="text-xs text-[#5c534a]">
                        — {f}
                      </li>
                    ))}
                  </ul>
                  {(proj.liveDemoUrl || proj.backendUrl || proj.githubUrl) && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1e1c1a] px-5 py-2 text-xs tracking-widest text-[#f6f2eb] uppercase transition hover:bg-[#7c6855]"
                        >
                          Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {proj.backendUrl && (
                        <a
                          href={proj.backendUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1e1c1a]/25 px-5 py-2 text-xs tracking-widest text-[#1e1c1a] uppercase transition hover:border-[#1e1c1a]"
                        >
                          Backend <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#1e1c1a]/25 px-5 py-2 text-xs tracking-widest text-[#1e1c1a] uppercase transition hover:border-[#1e1c1a]"
                        >
                          GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTS */}
        <section
          id="education"
          className="grid gap-12 border-b border-[#1e1c1a]/12 py-20 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <span className="text-xs tracking-[0.25em] text-[#7c6855] uppercase">
              05 — Academic Foundation
            </span>
            <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-normal italic">
              {content.education.degree}
            </h3>
            <p className="mt-2 text-sm text-[#5c534a]">
              {content.education.institution} · Class of{" "}
              {content.education.graduation}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {content.education.coursework.map((c) => (
                <span
                  key={c}
                  className="rounded-full bg-[#efe9df] px-3 py-1 text-xs text-[#3d3732]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs tracking-[0.25em] text-[#7c6855] uppercase">
              06 — Certifications
            </span>
            <div className="mt-4 divide-y divide-[#1e1c1a]/10">
              {content.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <div>
                    <div className="text-sm font-medium text-[#1e1c1a]">
                      {cert.title}
                    </div>
                    <div className="text-xs text-[#5c534a]">{cert.issuer}</div>
                  </div>
                  <span className="rounded-full border border-[#7c6855]/30 px-3 py-1 text-[11px] text-[#7c6855]">
                    {cert.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 text-center">
          <span className="text-xs tracking-[0.25em] text-[#7c6855] uppercase">
            07 — Correspondence
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-playfair)] text-4xl font-normal italic sm:text-5xl">
            {content.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5c534a]">
            {content.contact.supportingText}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${content.contact.email}`}
              className="rounded-full bg-[#1e1c1a] px-6 py-3 text-xs tracking-widest text-[#f6f2eb] uppercase transition hover:bg-[#7c6855]"
            >
              {content.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1e1c1a]/25 px-5 py-3 text-xs tracking-widest uppercase"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy Email"}
            </button>
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#1e1c1a]/25 px-5 py-3 text-xs tracking-widest uppercase"
            >
              LinkedIn
            </a>
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#1e1c1a]/25 px-5 py-3 text-xs tracking-widest uppercase"
            >
              GitHub
            </a>
            <a
              href={content.hero.resumePath}
              download="Mahanand_Sharma_Resume.pdf"
              className="rounded-full border border-[#1e1c1a]/25 px-5 py-3 text-xs tracking-widest uppercase"
            >
              Resume
            </a>
          </div>

          <p className="mt-6 text-xs text-[#7c6855]">{content.contact.location}</p>
          <footer className="mt-14 border-t border-[#1e1c1a]/10 pt-6 text-xs text-[#5c534a]">
            {content.contact.footerText}
          </footer>
        </section>
      </main>
    </div>
  );
}
