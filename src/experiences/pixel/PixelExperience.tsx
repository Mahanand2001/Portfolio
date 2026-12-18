"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Sparkles, Volume2, VolumeX } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import type { ExperienceViewProps } from "@/components/experience-switcher/types";

function playBeep(freq = 520, duration = 0.06, muted = false) {
  if (muted || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Audio playback blocked or unavailable
  }
}

function PixelHeroSprite() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-28 w-28 sm:h-36 sm:w-36"
      shapeRendering="crispEdges"
      aria-label="8-bit developer sprite"
    >
      <rect x="4" y="1" width="8" height="2" fill="#00f0ff" />
      <rect x="3" y="3" width="10" height="5" fill="#ffd8b0" />
      <rect x="5" y="4" width="2" height="2" fill="#0c0e1d" />
      <rect x="9" y="4" width="2" height="2" fill="#0c0e1d" />
      <rect x="3" y="8" width="10" height="4" fill="#39ff14" />
      <rect x="1" y="9" width="2" height="3" fill="#ffe600" />
      <rect x="13" y="9" width="2" height="3" fill="#ffe600" />
      <rect x="4" y="12" width="3" height="3" fill="#ff2a85" />
      <rect x="9" y="12" width="3" height="3" fill="#ff2a85" />
    </svg>
  );
}

export function PixelExperience({
  content,
  config,
  onOpenSwitcher,
}: ExperienceViewProps) {
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false);
  const [copied, setCopied] = useState(false);

  const subtitle =
    config.customHeroHeadline ||
    "FULL-STACK DEVELOPER | LEVEL UP YOUR DIGITAL EXPERIENCE";

  const scrollTo = useCallback(
    (id: string) => {
      playBeep(640, 0.05, muted);
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    },
    [muted]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < NAV_ITEMS.length) {
        scrollTo(NAV_ITEMS[idx].id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [scrollTo]);

  const handleCopy = async () => {
    playBeep(780, 0.07, muted);
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0e1d] text-white selection:bg-[#39ff14] selection:text-black">
      {/* Subtle CRT Scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-15"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.6) 0px, rgba(0,0,0,0.6) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* Retro HUD Bar */}
      <header className="sticky top-0 z-40 border-b-4 border-[#39ff14] bg-[#0c0e1d]/95 px-4 py-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <span className="font-[family-name:var(--font-pixel)] text-[10px] text-[#ffe600]">
              PLAYER 01
            </span>
            <span className="hidden font-mono text-xs text-[#39ff14] sm:inline">
              HP [██████████] 100%
            </span>
          </div>

          <nav className="hidden items-center gap-3 lg:flex">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="border border-white/20 bg-[#151833] px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-[#39ff14] hover:text-[#39ff14]"
              >
                [{i + 1}] {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? "Unmute 8-bit sound" : "Mute 8-bit sound"}
              className="border-2 border-[#00f0ff] bg-[#151833] p-2 text-[#00f0ff] hover:bg-[#00f0ff] hover:text-black"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                playBeep(720, 0.06, muted);
                onOpenSwitcher();
              }}
              className="inline-flex items-center gap-1.5 border-2 border-[#ffe600] bg-[#ffe600] px-3 py-1.5 font-[family-name:var(--font-pixel)] text-[9px] text-black transition hover:bg-transparent hover:text-[#ffe600]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Explore Experiences</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6">
        {/* HERO / START SCREEN */}
        <section
          id="home"
          className="border-4 border-[#00f0ff] bg-[#12152b] p-6 shadow-[8px_8px_0_#ff2a85] sm:p-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-8">
              <div className="inline-block border-2 border-[#39ff14] bg-[#39ff14]/15 px-3 py-1 font-[family-name:var(--font-pixel)] text-[9px] text-[#39ff14]">
                STATUS: {content.hero.availability.toUpperCase()}
              </div>

              <h1 className="font-[family-name:var(--font-pixel)] text-lg leading-relaxed text-[#ffe600] sm:text-2xl">
                PLAYER 01: {content.hero.name}
              </h1>

              <p className="font-[family-name:var(--font-pixel)] text-[10px] leading-loose text-[#00f0ff] sm:text-xs">
                {subtitle}
              </p>

              <p className="max-w-2xl font-mono text-sm leading-relaxed text-slate-200">
                {content.hero.supportingText}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setStarted(true);
                    playBeep(880, 0.08, muted);
                    scrollTo("projects");
                  }}
                  className="border-2 border-[#39ff14] bg-[#39ff14] px-5 py-3 font-[family-name:var(--font-pixel)] text-[10px] text-black shadow-[4px_4px_0_#00f0ff] transition active:translate-x-0.5 active:translate-y-0.5"
                >
                  {started ? "▶ QUEST ACTIVE" : "▶ PRESS START"}
                </button>

                <a
                  href={content.hero.resumePath}
                  download="Mahanand_Sharma_Resume.pdf"
                  onClick={() => playBeep(580, 0.06, muted)}
                  className="inline-flex items-center gap-2 border-2 border-white/40 bg-[#0c0e1d] px-5 py-3 font-[family-name:var(--font-pixel)] text-[10px] text-white hover:border-[#ffe600] hover:text-[#ffe600]"
                >
                  <Download className="h-3.5 w-3.5" />
                  SAVE FILE (PDF)
                </a>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center border-2 border-dashed border-[#ff2a85]/60 bg-[#0c0e1d] p-6 lg:col-span-4">
              <PixelHeroSprite />
              <span className="mt-4 font-mono text-xs text-[#39ff14]">
                CLASS: {content.hero.role}
              </span>
              <span className="mt-1 text-center font-mono text-[11px] text-slate-400">
                Press keys 1–7 to fast-travel
              </span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="border-4 border-[#ffe600] bg-[#12152b] p-6 sm:p-10">
          <div className="font-[family-name:var(--font-pixel)] text-xs text-[#ffe600]">
            STAGE 01 // CHARACTER LORE
          </div>
          <h2 className="mt-3 font-[family-name:var(--font-pixel)] text-base text-white sm:text-xl">
            {content.about.title}
          </h2>
          <div className="mt-5 space-y-4 font-mono text-sm leading-relaxed text-slate-200">
            {content.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* EXPERIENCE AS PLAYER LEVELS */}
        <section id="experience" className="space-y-6">
          <div className="font-[family-name:var(--font-pixel)] text-xs text-[#39ff14]">
            STAGE 02 // PLAYER LEVELS &amp; GUILD QUESTS
          </div>
          {content.experience.map((exp, idx) => (
            <div
              key={idx}
              className="border-4 border-[#39ff14] bg-[#12152b] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-white/15 pb-4">
                <div>
                  <span className="font-[family-name:var(--font-pixel)] text-[10px] text-[#00f0ff]">
                    LVL {idx + 1} — {exp.company}
                  </span>
                  <h3 className="mt-2 font-mono text-xl font-bold text-white">
                    {exp.role}
                  </h3>
                </div>
                <span className="border border-[#ffe600] px-3 py-1 font-mono text-xs text-[#ffe600]">
                  {exp.duration}
                </span>
              </div>

              <p className="mt-4 font-mono text-sm text-slate-200">{exp.description}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {exp.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="border-2 border-[#00f0ff] bg-[#0c0e1d] p-3 text-center"
                  >
                    <div className="font-[family-name:var(--font-pixel)] text-sm text-[#39ff14]">
                      +{m.value}
                      {m.suffix}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-300">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-6 grid gap-2 font-mono text-xs text-slate-200 sm:grid-cols-2">
                {exp.achievements.map((a, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#ffe600]">★</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* SKILLS AS UNLOCKED ABILITIES */}
        <section id="skills" className="space-y-6">
          <div className="font-[family-name:var(--font-pixel)] text-xs text-[#00f0ff]">
            STAGE 03 // UNLOCKED ABILITIES
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.skills.map((cat) => (
              <div
                key={cat.id}
                className="border-2 border-[#00f0ff] bg-[#12152b] p-5"
              >
                <h3 className="font-[family-name:var(--font-pixel)] text-[11px] text-[#ffe600]">
                  {cat.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      onMouseEnter={() => playBeep(440, 0.03, muted)}
                      className="border border-[#39ff14]/60 bg-[#0c0e1d] px-2.5 py-1 font-mono text-xs text-[#39ff14]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS AS COMPLETED MISSIONS */}
        <section id="projects" className="space-y-6">
          <div className="font-[family-name:var(--font-pixel)] text-xs text-[#ff2a85]">
            STAGE 04 // COMPLETED MISSIONS
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {content.projects.map((proj, idx) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between border-4 border-[#ff2a85] bg-[#12152b] p-6"
              >
                <div>
                  <span className="font-[family-name:var(--font-pixel)] text-[9px] text-[#39ff14]">
                    MISSION 0{idx + 1} — CLEARED
                  </span>
                  <h3 className="mt-2 font-[family-name:var(--font-pixel)] text-sm text-white">
                    {proj.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#00f0ff]">{proj.subtitle}</p>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-slate-200">
                    {proj.description}
                  </p>
                  {proj.impact && (
                    <p className="mt-3 border border-[#ffe600] bg-[#ffe600]/10 p-2 font-mono text-xs text-[#ffe600]">
                      BONUS XP: {proj.impact}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-[#0c0e1d] px-2.5 py-1 font-mono text-[11px] text-cyan-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {(proj.liveDemoUrl || proj.backendUrl || proj.githubUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3 border-t-2 border-white/10 pt-4">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-2 border-[#39ff14] bg-[#39ff14] px-4 py-2 font-[family-name:var(--font-pixel)] text-[9px] text-black"
                      >
                        PLAY DEMO <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.backendUrl && (
                      <a
                        href={proj.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-2 border-[#00f0ff] px-4 py-2 font-[family-name:var(--font-pixel)] text-[9px] text-[#00f0ff]"
                      >
                        SERVER <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 border-2 border-white/40 px-4 py-2 font-[family-name:var(--font-pixel)] text-[9px] text-white"
                      >
                        CODE <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION & TROPHY ROOM */}
        <section id="education" className="grid gap-6 lg:grid-cols-2">
          <div className="border-2 border-[#ffe600] bg-[#12152b] p-6">
            <div className="font-[family-name:var(--font-pixel)] text-[10px] text-[#ffe600]">
              TRAINING ACADEMY
            </div>
            <h3 className="mt-3 font-mono text-lg font-bold text-white">
              {content.education.degree}
            </h3>
            <p className="mt-1 font-mono text-xs text-slate-300">
              {content.education.institution} ({content.education.graduation})
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {content.education.coursework.map((c) => (
                <span key={c} className="bg-[#0c0e1d] px-2.5 py-1 font-mono text-xs text-slate-300">
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="border-2 border-[#39ff14] bg-[#12152b] p-6">
            <div className="font-[family-name:var(--font-pixel)] text-[10px] text-[#39ff14]">
              BADGE INVENTORY
            </div>
            <div className="mt-4 space-y-2.5">
              {content.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-2 bg-[#0c0e1d] p-3 font-mono text-xs"
                >
                  <span>{cert.title}</span>
                  <span className="text-[#ffe600]">{cert.status}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL MISSION: CONTACT */}
        <section
          id="contact"
          className="border-4 border-[#39ff14] bg-[#12152b] p-8 text-center"
        >
          <div className="font-[family-name:var(--font-pixel)] text-xs text-[#39ff14]">
            FINAL MISSION // CO-OP INVITE
          </div>
          <h2 className="mt-3 font-[family-name:var(--font-pixel)] text-base text-white sm:text-xl">
            {content.contact.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-mono text-sm text-slate-300">
            {content.contact.supportingText}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${content.contact.email}`}
              className="border-2 border-[#39ff14] bg-[#39ff14] px-5 py-2.5 font-mono text-xs font-bold text-black"
            >
              {content.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 border-2 border-[#00f0ff] px-4 py-2.5 font-mono text-xs text-[#00f0ff]"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "COPIED!" : "COPY EMAIL"}
            </button>
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white/40 px-4 py-2.5 font-mono text-xs text-white"
            >
              LINKEDIN
            </a>
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-white/40 px-4 py-2.5 font-mono text-xs text-white"
            >
              GITHUB
            </a>
          </div>

          <footer className="mt-10 border-t-2 border-white/10 pt-5 font-mono text-xs text-slate-400">
            {content.contact.footerText} · {content.contact.location}
          </footer>
        </section>
      </main>
    </div>
  );
}
