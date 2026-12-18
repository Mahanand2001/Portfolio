"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Download, Menu, Sparkles, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import type { ExperienceViewProps } from "@/components/experience-switcher/types";

export function CreativeExperience({
  content,
  config,
  onOpenSwitcher,
}: ExperienceViewProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const headline = config.customHeroHeadline || "THINK. BUILD. BREAK. CREATE.";

  const scrollTo = (id: string) => {
    setMenuOpen(false);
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
    <div className="relative min-h-screen overflow-x-hidden bg-[#111111] text-white selection:bg-[#d9ff00] selection:text-black">
      {/* Organic Background Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-[-10%] left-[-8%] h-96 w-96 rounded-full bg-[#ff4d4d]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed right-[-8%] bottom-[-10%] h-96 w-96 rounded-full bg-[#d9ff00]/15 blur-[130px]"
      />

      {/* Expressive Header */}
      <header className="sticky top-0 z-40 border-b-2 border-[#d9ff00]/30 bg-[#111111]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5">
          <button
            type="button"
            onClick={() => scrollTo("home")}
            className="-rotate-2 bg-[#d9ff00] px-3 py-1 font-[family-name:var(--font-syne)] text-sm font-extrabold text-black uppercase"
          >
            {content.hero.name}
          </button>

          <nav className="hidden items-center gap-5 md:flex">
            {NAV_ITEMS.slice(1).map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="font-mono text-xs uppercase transition hover:text-[#d9ff00]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSwitcher}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#d9ff00] bg-[#d9ff00] px-4 py-1.5 font-mono text-xs font-bold text-black uppercase transition hover:bg-transparent hover:text-[#d9ff00]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Explore Experiences</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle menu"
              className="rounded-xl border border-white/20 p-2 md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#181818] px-5 py-4 md:hidden">
            <div className="flex flex-wrap gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="rounded-full border border-white/20 px-3 py-1.5 font-mono text-xs uppercase"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-5">
        {/* HERO */}
        <section id="home" className="py-20 sm:py-28">
          <div className="inline-block rotate-1 rounded-full border border-[#ff4d4d] bg-[#ff4d4d]/15 px-4 py-1 font-mono text-xs text-[#ff4d4d] uppercase">
            {`${content.hero.availability} // ${content.hero.role}`}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mt-6 font-[family-name:var(--font-syne)] text-5xl leading-[0.94] font-extrabold tracking-tight uppercase sm:text-7xl lg:text-8xl"
          >
            {headline.split(" ").map((word, idx) => (
              <span
                key={idx}
                className={`mr-4 inline-block ${
                  idx % 2 === 1 ? "text-[#d9ff00] -rotate-1" : "text-white"
                }`}
              >
                {word}
              </span>
            ))}
          </motion.h1>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <p className="text-lg leading-relaxed text-neutral-300 lg:col-span-7">
              {content.hero.supportingText}
            </p>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="rounded-2xl bg-[#ff4d4d] px-7 py-3.5 font-[family-name:var(--font-syne)] text-sm font-bold text-white uppercase transition hover:-rotate-1 hover:bg-[#d9ff00] hover:text-black"
              >
                See The Chaos →
              </button>
              <a
                href={content.hero.resumePath}
                download="Mahanand_Sharma_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-white/25 px-6 py-3.5 font-mono text-xs uppercase transition hover:border-[#d9ff00] hover:text-[#d9ff00]"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>
          </div>

          {/* Kinetic Ticker */}
          <div className="mt-14 overflow-hidden border-y border-white/15 py-3 font-mono text-xs tracking-widest text-[#d9ff00] uppercase">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
              className="flex w-max gap-8 whitespace-nowrap"
            >
              {[...content.about.floatingTech, ...content.about.floatingTech].map(
                (t, i) => (
                  <span key={i}>★ {t}</span>
                )
              )}
            </motion.div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="grid gap-8 py-16 lg:grid-cols-12">
          <div className="rounded-3xl border-2 border-[#d9ff00] bg-[#d9ff00] p-8 text-black lg:col-span-5 lg:-rotate-1">
            <span className="font-mono text-xs font-bold uppercase">01 / MANIFESTO</span>
            <h2 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase">
              {content.about.title}
            </h2>
          </div>
          <div className="space-y-4 rounded-3xl border border-white/15 bg-[#181818] p-8 lg:col-span-7">
            {content.about.paragraphs.map((p, idx) => (
              <p key={idx} className="text-base leading-relaxed text-neutral-300">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-16">
          <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase sm:text-5xl">
            Experience <span className="text-[#ff4d4d]">That Hits.</span>
          </h2>
          <div className="mt-8 space-y-6">
            {content.experience.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-white/15 bg-[#171717] p-7 sm:p-10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="inline-block rounded-full bg-[#3b82f6] px-3 py-1 font-mono text-xs font-bold text-white">
                      {exp.company}
                    </span>
                    <h3 className="mt-3 font-[family-name:var(--font-syne)] text-2xl font-bold sm:text-3xl">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[#d9ff00]">
                    {exp.duration} · {exp.location}
                  </span>
                </div>
                <p className="mt-4 text-neutral-300">{exp.description}</p>
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {exp.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-[#d9ff00]/30 bg-black/50 p-4"
                    >
                      <div className="font-[family-name:var(--font-syne)] text-3xl font-extrabold text-[#d9ff00]">
                        {m.value}
                        {m.suffix}
                      </div>
                      <div className="font-mono text-[11px] text-neutral-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className="text-sm text-neutral-300">
                      ⚡ {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-16">
          <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase">
            My Tech <span className="text-[#d9ff00]">Arsenal.</span>
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {content.skills.map((cat, idx) => (
              <div
                key={cat.id}
                className={`rounded-3xl border border-white/15 bg-[#181818] p-6 transition hover:-translate-y-1 hover:border-[#d9ff00] ${
                  idx % 2 === 0 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"
                }`}
              >
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#d9ff00]">
                  {cat.title}
                </h3>
                <p className="mt-1 text-xs text-neutral-400">{cat.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs text-white"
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
        <section id="projects" className="py-16">
          <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase">
            Selected <span className="text-[#ff4d4d]">Works.</span>
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {content.projects.map((proj, idx) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-3xl border-2 border-white/15 bg-[#161616] p-7 transition hover:border-[#ff4d4d]"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#ff4d4d] px-3 py-0.5 font-mono text-[11px] font-bold text-white uppercase">
                    {`0${idx + 1} // ${proj.subtitle}`}
                  </span>
                  <h3 className="mt-4 font-[family-name:var(--font-syne)] text-3xl font-extrabold">
                    {proj.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-300">
                    {proj.description}
                  </p>
                  {proj.impact && (
                    <p className="mt-4 rounded-xl bg-[#d9ff00]/10 p-3 font-mono text-xs text-[#d9ff00]">
                      {proj.impact}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs"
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
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#d9ff00] px-5 py-2 font-mono text-xs font-bold text-black uppercase"
                      >
                        Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.backendUrl && (
                      <a
                        href={proj.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2 font-mono text-xs uppercase"
                      >
                        Backend <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-2 font-mono text-xs uppercase"
                      >
                        GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTS */}
        <section id="education" className="grid gap-8 py-16 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/15 bg-[#181818] p-7">
            <span className="font-mono text-xs text-[#d9ff00] uppercase">
              Academic Foundation
            </span>
            <h3 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold">
              {content.education.degree}
            </h3>
            <p className="mt-1 text-sm text-neutral-400">
              {content.education.institution} ({content.education.graduation})
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {content.education.coursework.map((c) => (
                <span key={c} className="rounded-full bg-white/10 px-3 py-1 text-xs">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-[#181818] p-7">
            <span className="font-mono text-xs text-[#ff4d4d] uppercase">
              Certifications
            </span>
            <div className="mt-4 space-y-3">
              {content.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-3 rounded-xl bg-black/40 p-3"
                >
                  <div>
                    <div className="text-sm font-semibold">{cert.title}</div>
                    <div className="text-xs text-neutral-400">{cert.issuer}</div>
                  </div>
                  <span className="rounded-full bg-[#d9ff00]/15 px-2.5 py-0.5 font-mono text-[10px] text-[#d9ff00]">
                    {cert.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-20 text-center">
          <h2 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold uppercase sm:text-6xl">
            {content.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-300">
            {content.contact.supportingText}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${content.contact.email}`}
              className="rounded-full bg-[#d9ff00] px-6 py-3 font-mono text-xs font-bold text-black uppercase"
            >
              {content.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-5 py-3 font-mono text-xs uppercase"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-5 py-3 font-mono text-xs uppercase"
            >
              LinkedIn
            </a>
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/25 px-5 py-3 font-mono text-xs uppercase"
            >
              GitHub
            </a>
          </div>
          <footer className="mt-14 border-t border-white/10 pt-6 font-mono text-xs text-neutral-500">
            {content.contact.footerText}
          </footer>
        </section>
      </main>
    </div>
  );
}
