"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Download, Sparkles, Terminal } from "lucide-react";
import { NAV_ITEMS } from "@/data/portfolio";
import type { ExperienceViewProps } from "@/components/experience-switcher/types";

interface LogEntry {
  cmd: string;
  output: string;
}

export function TerminalExperience({
  content,
  onOpenSwitcher,
}: ExperienceViewProps) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([
    { cmd: "whoami", output: content.hero.name },
    { cmd: "role", output: `${content.hero.role} | ${content.hero.stack}` },
    {
      cmd: "skills",
      output: content.skills
        .slice(0, 2)
        .flatMap((s) => s.items.slice(0, 4))
        .join(", "),
    },
    { cmd: "status", output: content.hero.availability },
  ]);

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

  const handleCommand = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    setInput("");

    if (cmd === "clear") {
      setLogs([]);
      return;
    }
    if (cmd === "explore") {
      setLogs((prev) => [
        ...prev,
        { cmd: raw, output: "Opening Experience Switcher..." },
      ]);
      onOpenSwitcher();
      return;
    }
    if (cmd === "resume") {
      setLogs((prev) => [
        ...prev,
        { cmd: raw, output: `Downloading ${content.hero.resumePath}...` },
      ]);
      const a = document.createElement("a");
      a.href = content.hero.resumePath;
      a.download = "Mahanand_Sharma_Resume.pdf";
      a.click();
      return;
    }
    if (
      ["home", "about", "experience", "skills", "projects", "education", "contact"].includes(
        cmd
      )
    ) {
      setLogs((prev) => [
        ...prev,
        { cmd: raw, output: `Navigating to #${cmd}...` },
      ]);
      scrollTo(cmd);
      return;
    }
    if (cmd === "help") {
      setLogs((prev) => [
        ...prev,
        {
          cmd: raw,
          output:
            "Available commands: help, about, experience, skills, projects, education, contact, resume, explore, clear",
        },
      ]);
      return;
    }

    setLogs((prev) => [
      ...prev,
      {
        cmd: raw,
        output: `Command not found: ${raw}. Type "help" for available commands.`,
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-[#0a0e12] font-mono text-slate-200 selection:bg-emerald-400 selection:text-black">
      {/* OS Top Bar */}
      <header className="sticky top-0 z-40 border-b border-emerald-500/25 bg-[#0a0e12]/95 px-4 py-3 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-400">
              mahanand@dev-os:~
            </span>
          </div>

          <nav className="hidden items-center gap-3 md:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className="rounded px-2 py-1 text-xs text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-300"
              >
                ./{item.id}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={onOpenSwitcher}
            className="inline-flex items-center gap-1.5 rounded border border-emerald-400/40 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300 transition hover:bg-emerald-400 hover:text-black"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Explore Experiences</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6">
        {/* HERO TERMINAL WINDOW */}
        <section
          id="home"
          className="overflow-hidden rounded-xl border border-emerald-500/30 bg-[#0d1319] shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#121922] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[11px] text-slate-400">
              bash — 80x24 — {content.hero.availability}
            </span>
          </div>

          <div className="space-y-4 p-6 text-sm sm:p-8">
            <div className="text-xs text-amber-300">
              Welcome to DEV TERMINAL v2.0. Type &quot;help&quot; or click any
              section command below.
            </div>

            <div className="space-y-3">
              {logs.map((entry, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-emerald-400">
                    <span className="text-cyan-400">$</span> {entry.cmd}
                  </div>
                  <div className="pl-4 text-slate-200">{entry.output}</div>
                </div>
              ))}
            </div>

            <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2">
              <span className="text-cyan-400">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="type a command (e.g. projects, skills, about, resume, help)..."
                aria-label="Terminal command input"
                className="w-full bg-transparent text-emerald-300 placeholder:text-slate-600 focus:outline-none"
              />
            </form>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4">
              {["about", "experience", "skills", "projects", "education", "contact"].map(
                (cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => scrollTo(cmd)}
                    className="rounded border border-emerald-500/30 bg-emerald-500/5 px-3 py-1 text-xs text-emerald-300 hover:bg-emerald-500/20"
                  >
                    $ {cmd}
                  </button>
                )
              )}
              <a
                href={content.hero.resumePath}
                download="Mahanand_Sharma_Resume.pdf"
                className="inline-flex items-center gap-1.5 rounded border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300 hover:bg-cyan-500/20"
              >
                <Download className="h-3.5 w-3.5" />$ download-resume
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="rounded-xl border border-white/10 bg-[#0d1319] p-6 sm:p-8"
        >
          <div className="text-xs text-amber-300">$ cat ./about.md</div>
          <h2 className="mt-2 text-2xl font-bold text-white">{content.about.title}</h2>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
            {content.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* EXPERIENCE */}
        <section
          id="experience"
          className="rounded-xl border border-white/10 bg-[#0d1319] p-6 sm:p-8"
        >
          <div className="text-xs text-amber-300">$ git log --experience</div>
          <div className="mt-5 space-y-6">
            {content.experience.map((exp, idx) => (
              <div key={idx} className="border-l-2 border-emerald-400/50 pl-5">
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-lg font-bold text-emerald-300">
                    {exp.role} @ {exp.company}
                  </h3>
                  <span className="text-xs text-cyan-300">
                    [{exp.duration}] · {exp.location}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{exp.description}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {exp.metrics.map((m) => (
                    <span
                      key={m.label}
                      className="rounded border border-emerald-500/30 bg-black/40 px-3 py-1 text-xs text-emerald-300"
                    >
                      {m.value}
                      {m.suffix} {m.label}
                    </span>
                  ))}
                </div>
                <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
                  {exp.achievements.map((a, i) => (
                    <li key={i}>
                      <span className="text-emerald-400">+</span> {a}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          className="rounded-xl border border-white/10 bg-[#0d1319] p-6 sm:p-8"
        >
          <div className="text-xs text-amber-300">$ ls ./skills/</div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.skills.map((cat) => (
              <div
                key={cat.id}
                className="rounded-lg border border-white/10 bg-[#0a0e12] p-4"
              >
                <div className="text-xs font-bold text-cyan-300">
                  /{cat.id} ({cat.title})
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs text-emerald-300"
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
        <section
          id="projects"
          className="rounded-xl border border-white/10 bg-[#0d1319] p-6 sm:p-8"
        >
          <div className="text-xs text-amber-300">$ ls -la ./projects/</div>
          <div className="mt-5 grid gap-6 lg:grid-cols-2">
            {content.projects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-lg border border-emerald-500/25 bg-[#0a0e12] p-5"
              >
                <div>
                  <div className="text-xs text-cyan-400">./{proj.id}</div>
                  <h3 className="mt-1 text-xl font-bold text-white">{proj.title}</h3>
                  <p className="text-xs text-amber-300">{proj.subtitle}</p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    {proj.description}
                  </p>
                  {proj.impact && (
                    <p className="mt-3 text-xs text-emerald-300">
                      # {proj.impact}
                    </p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-white/10 px-2 py-0.5 text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {(proj.liveDemoUrl || proj.backendUrl || proj.githubUrl) && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-emerald-400 px-3 py-1.5 text-xs font-bold text-black"
                      >
                        open --live <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.backendUrl && (
                      <a
                        href={proj.backendUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-cyan-400/40 px-3 py-1.5 text-xs text-cyan-300"
                      >
                        open --api <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded border border-white/20 px-3 py-1.5 text-xs text-white"
                      >
                        git --repo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTS */}
        <section
          id="education"
          className="grid gap-6 rounded-xl border border-white/10 bg-[#0d1319] p-6 sm:p-8 lg:grid-cols-2"
        >
          <div>
            <div className="text-xs text-amber-300">$ cat ./education.json</div>
            <h3 className="mt-2 text-lg font-bold text-white">
              {content.education.degree}
            </h3>
            <p className="text-xs text-slate-400">
              {content.education.institution} ({content.education.graduation})
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {content.education.coursework.map((c) => (
                <span
                  key={c}
                  className="rounded bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs text-amber-300">$ cat ./certifications.json</div>
            <div className="mt-3 space-y-2">
              {content.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-2 rounded bg-[#0a0e12] p-2.5 text-xs"
                >
                  <span className="text-slate-200">{cert.title}</span>
                  <span className="text-emerald-300">[{cert.status}]</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          className="rounded-xl border border-emerald-500/30 bg-[#0d1319] p-6 text-center sm:p-8"
        >
          <div className="text-xs text-amber-300">$ ./connect.sh</div>
          <h2 className="mt-2 text-2xl font-bold text-white">{content.contact.title}</h2>
          <p className="mx-auto mt-2 max-w-xl text-xs text-slate-400">
            {content.contact.supportingText}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${content.contact.email}`}
              className="rounded bg-emerald-400 px-4 py-2 text-xs font-bold text-black"
            >
              {content.contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded border border-cyan-400/40 px-4 py-2 text-xs text-cyan-300"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy Email"}
            </button>
            <a
              href={content.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-white/20 px-4 py-2 text-xs text-white"
            >
              LinkedIn
            </a>
            <a
              href={content.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded border border-white/20 px-4 py-2 text-xs text-white"
            >
              GitHub
            </a>
          </div>
          <footer className="mt-8 border-t border-white/10 pt-4 text-xs text-slate-500">
            {content.contact.footerText} · {content.contact.location}
          </footer>
        </section>
      </main>
    </div>
  );
}
