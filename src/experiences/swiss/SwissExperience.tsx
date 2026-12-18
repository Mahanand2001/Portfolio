"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Menu, Sparkles, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import type { ExperienceViewProps } from "@/components/experience-switcher/types";

export function SwissExperience({
  content,
  config,
  onOpenSwitcher,
}: ExperienceViewProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const headline =
    config.customHeroHeadline || `${content.hero.name} / ${content.hero.role}`;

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
    <div className="min-h-screen bg-white text-neutral-950 selection:bg-red-600 selection:text-white">
      {/* Strict Architectural Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-900 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 bg-red-600" />
            <span className="font-mono text-xs font-bold tracking-widest uppercase">
              GRID // {content.hero.name}
            </span>
          </div>

          <nav className="hidden items-center gap-5 lg:flex">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className="font-mono text-[11px] font-medium text-neutral-600 uppercase transition hover:text-red-600"
              >
                0{idx + 1}.{item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSwitcher}
              className="inline-flex items-center gap-1.5 border border-neutral-900 bg-neutral-950 px-3.5 py-2 font-mono text-[11px] font-semibold text-white uppercase transition hover:border-red-600 hover:bg-red-600"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Explore Experiences</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label="Toggle menu"
              className="border border-neutral-900 p-2 lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-neutral-900 bg-neutral-50 px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className="border border-neutral-300 px-3 py-2 font-mono text-xs uppercase"
                >
                  0{idx + 1}. {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl border-x border-neutral-200">
        {/* 01 HERO */}
        <section id="home" className="grid border-b border-neutral-900 lg:grid-cols-12">
          <div className="border-b border-neutral-200 p-6 sm:p-12 lg:col-span-8 lg:border-r lg:border-b-0">
            <div className="font-mono text-xs font-bold tracking-widest text-red-600 uppercase">
              01 / INDEX — {content.hero.availability}
            </div>
            <h1 className="mt-6 text-4xl leading-[0.95] font-black tracking-tighter uppercase sm:text-6xl lg:text-7xl">
              {headline}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-700">
              {content.hero.supportingText}
            </p>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-4">
            <div className="space-y-4">
              <div className="border-b border-neutral-200 pb-3">
                <div className="font-mono text-[10px] text-neutral-500 uppercase">
                  Discipline
                </div>
                <div className="mt-1 font-bold">{content.hero.role}</div>
              </div>
              <div className="border-b border-neutral-200 pb-3">
                <div className="font-mono text-[10px] text-neutral-500 uppercase">
                  Primary Stack
                </div>
                <div className="mt-1 font-mono text-xs">{content.hero.stack}</div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="w-full bg-neutral-950 px-5 py-3 font-mono text-xs font-bold text-white uppercase transition hover:bg-red-600"
              >
                Inspect Projects →
              </button>
              <a
                href={content.hero.resumePath}
                download="Mahanand_Sharma_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 border border-neutral-900 px-5 py-3 font-mono text-xs font-bold uppercase transition hover:bg-neutral-100"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>
            </div>
          </div>
        </section>

        {/* 02 ABOUT */}
        <section id="about" className="grid border-b border-neutral-900 lg:grid-cols-12">
          <div className="border-b border-neutral-200 p-6 sm:p-10 lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="font-mono text-xs font-bold text-red-600 uppercase">
              02 / ABOUT
            </div>
            <h2 className="mt-3 text-3xl font-black tracking-tight uppercase">
              {content.about.title}
            </h2>
          </div>
          <div className="space-y-4 p-6 sm:p-10 lg:col-span-8">
            {content.about.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-neutral-700 sm:text-base">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* 03 EXPERIENCE */}
        <section id="experience" className="border-b border-neutral-900 p-6 sm:p-10">
          <div className="font-mono text-xs font-bold text-red-600 uppercase">
            03 / PROFESSIONAL EXPERIENCE
          </div>
          <h2 className="mt-2 text-3xl font-black tracking-tight uppercase">
            Experience That Builds Impact.
          </h2>

          <div className="mt-8 space-y-6">
            {content.experience.map((exp, idx) => (
              <div key={idx} className="border border-neutral-900 p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-neutral-200 pb-4">
                  <div>
                    <div className="font-mono text-xs font-bold text-red-600 uppercase">
                      {exp.company} — {exp.location}
                    </div>
                    <h3 className="mt-1 text-2xl font-black uppercase">{exp.role}</h3>
                  </div>
                  <span className="font-mono text-xs text-neutral-600">{exp.duration}</span>
                </div>

                <p className="mt-4 text-sm text-neutral-700">{exp.description}</p>

                <div className="mt-6 grid grid-cols-2 border border-neutral-200 sm:grid-cols-4">
                  {exp.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border-r border-b border-neutral-200 p-4 last:border-r-0 sm:border-b-0"
                    >
                      <div className="text-2xl font-black text-red-600">
                        {m.value}
                        {m.suffix}
                      </div>
                      <div className="font-mono text-[10px] text-neutral-600 uppercase">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {exp.achievements.map((a, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-neutral-800">
                      <span className="font-mono font-bold text-red-600">■</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 04 SKILLS */}
        <section id="skills" className="border-b border-neutral-900 p-6 sm:p-10">
          <div className="font-mono text-xs font-bold text-red-600 uppercase">
            04 / TECHNICAL MATRIX
          </div>
          <h2 className="mt-2 text-3xl font-black tracking-tight uppercase">
            My Tech Arsenal.
          </h2>

          <div className="mt-8 grid border-t border-l border-neutral-300 sm:grid-cols-2 lg:grid-cols-3">
            {content.skills.map((cat, idx) => (
              <div
                key={cat.id}
                className="border-r border-b border-neutral-300 p-6"
              >
                <div className="font-mono text-[10px] text-red-600 uppercase">
                  0{idx + 1} / {cat.title}
                </div>
                <p className="mt-1 text-xs text-neutral-600">{cat.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="border border-neutral-300 bg-neutral-50 px-2.5 py-1 font-mono text-[11px] text-neutral-900"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 05 PROJECTS */}
        <section id="projects" className="border-b border-neutral-900 p-6 sm:p-10">
          <div className="font-mono text-xs font-bold text-red-600 uppercase">
            05 / TECHNICAL CASE STUDIES
          </div>
          <h2 className="mt-2 text-3xl font-black tracking-tight uppercase">
            Selected Works.
          </h2>

          <div className="mt-8 space-y-6">
            {content.projects.map((proj, idx) => (
              <article
                key={proj.id}
                className="grid border border-neutral-900 lg:grid-cols-12"
              >
                <div className="border-b border-neutral-900 bg-neutral-50 p-6 lg:col-span-4 lg:border-r lg:border-b-0">
                  <div className="font-mono text-xs font-bold text-red-600">
                    SPEC-0{idx + 1}
                  </div>
                  <h3 className="mt-2 text-2xl font-black uppercase">{proj.title}</h3>
                  <p className="mt-1 font-mono text-xs text-neutral-600">
                    {proj.subtitle}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-neutral-900 px-2.5 py-0.5 font-mono text-[10px] text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 p-6 lg:col-span-8">
                  <p className="text-sm leading-relaxed text-neutral-800">
                    {proj.description}
                  </p>
                  {proj.impact && (
                    <div className="border-l-4 border-red-600 bg-red-50 px-4 py-2 font-mono text-xs text-neutral-900">
                      {proj.impact}
                    </div>
                  )}
                  <div className="grid gap-1.5 sm:grid-cols-2">
                    {proj.features.map((f) => (
                      <div key={f} className="font-mono text-xs text-neutral-700">
                        + {f}
                      </div>
                    ))}
                  </div>
                  {(proj.liveDemoUrl || proj.backendUrl || proj.githubUrl) && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-red-600 px-4 py-2 font-mono text-xs font-bold text-white uppercase hover:bg-neutral-950"
                        >
                          Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {proj.backendUrl && (
                        <a
                          href={proj.backendUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 border border-neutral-900 px-4 py-2 font-mono text-xs font-bold uppercase hover:bg-neutral-100"
                        >
                          Backend <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 border border-neutral-900 px-4 py-2 font-mono text-xs font-bold uppercase hover:bg-neutral-100"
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

        {/* 06 EDUCATION & CERTS */}
        <section id="education" className="grid border-b border-neutral-900 lg:grid-cols-12">
          <div className="border-b border-neutral-200 p-6 sm:p-10 lg:col-span-6 lg:border-r lg:border-b-0">
            <div className="font-mono text-xs font-bold text-red-600 uppercase">
              06 / EDUCATION
            </div>
            <h3 className="mt-2 text-2xl font-black uppercase">
              {content.education.degree}
            </h3>
            <p className="mt-1 font-mono text-xs text-neutral-600">
              {content.education.institution} ({content.education.graduation})
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {content.education.coursework.map((c) => (
                <span
                  key={c}
                  className="border border-neutral-300 px-2.5 py-1 font-mono text-[11px]"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:col-span-6">
            <div className="font-mono text-xs font-bold text-red-600 uppercase">
              07 / CERTIFICATIONS
            </div>
            <div className="mt-4 divide-y divide-neutral-200">
              {content.certifications.map((cert) => (
                <div key={cert.title} className="flex items-center justify-between py-3">
                  <div>
                    <div className="text-sm font-bold">{cert.title}</div>
                    <div className="font-mono text-xs text-neutral-500">{cert.issuer}</div>
                  </div>
                  <span className="border border-neutral-900 px-2.5 py-0.5 font-mono text-[10px] uppercase">
                    {cert.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 CONTACT */}
        <section id="contact" className="p-6 sm:p-10">
          <div className="font-mono text-xs font-bold text-red-600 uppercase">
            08 / CONTACT
          </div>
          <h2 className="mt-2 text-3xl font-black uppercase sm:text-5xl">
            {content.contact.title}
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-neutral-700">
            {content.contact.supportingText}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`mailto:${content.contact.email}`}
              className="bg-neutral-950 px-5 py-2.5 font-mono text-xs font-bold text-white uppercase hover:bg-red-600"
            >
              {content.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 border border-neutral-900 px-4 py-2.5 font-mono text-xs font-bold uppercase"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-neutral-900 px-4 py-2.5 font-mono text-xs font-bold uppercase"
            >
              LinkedIn
            </a>
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-neutral-900 px-4 py-2.5 font-mono text-xs font-bold uppercase"
            >
              GitHub
            </a>
          </div>

          <footer className="mt-12 border-t border-neutral-200 pt-6 font-mono text-xs text-neutral-500">
            {content.contact.footerText} · {content.contact.location}
          </footer>
        </section>
      </main>
    </div>
  );
}
