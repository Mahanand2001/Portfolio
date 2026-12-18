"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Eye,
  FolderKanban,
  GraduationCap,
  Lock,
  LogOut,
  Mail,
  Palette,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  User,
} from "lucide-react";
import {
  DEFAULT_PORTFOLIO_CONTENT,
  type PortfolioContent,
} from "@/data/portfolio";
import {
  FieldLabel,
  StringListEditor,
  TagListEditor,
  inputClassName,
} from "./AdminFormPrimitives";

type SectionTab =
  | "hero"
  | "about"
  | "experience"
  | "skills"
  | "projects"
  | "education"
  | "contact"
  | "experiences";

const TABS: { id: SectionTab; label: string; icon: typeof Sparkles }[] = [
  { id: "hero", label: "Hero", icon: Sparkles },
  { id: "about", label: "About Me", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills", icon: Cpu },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "education", label: "Education & Certs", icon: GraduationCap },
  { id: "contact", label: "Contact & Footer", icon: Mail },
  { id: "experiences", label: "Design Experiences", icon: Palette },
];

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [databaseConfigured, setDatabaseConfigured] = useState(true);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<SectionTab>("hero");
  const [content, setContent] = useState<PortfolioContent>(
    DEFAULT_PORTFOLIO_CONTENT
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    async function init() {
      try {
        const [authRes, dataRes] = await Promise.all([
          fetch("/api/admin/auth"),
          fetch("/api/portfolio"),
        ]);
        if (!active) return;
        const authJson = (await authRes.json()) as {
          authenticated?: boolean;
          databaseConfigured?: boolean;
        };
        setAuthenticated(Boolean(authJson.authenticated));
        setDatabaseConfigured(authJson.databaseConfigured !== false);
        if (dataRes.ok) {
          const portfolioJson = (await dataRes.json()) as PortfolioContent;
          setContent(portfolioJson);
        }
      } finally {
        if (active) setAuthChecked(true);
      }
    }
    init();
    return () => {
      active = false;
    };
  }, []);

  const updateContent = (updater: (prev: PortfolioContent) => PortfolioContent) => {
    setContent((prev) => updater(prev));
    setDirty(true);
    setStatusMessage(null);
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setAuthError(err.error || "Authentication failed.");
        return;
      }
      setAuthenticated(true);
      setPassword("");
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      if (!res.ok) {
        const err = (await res.json()) as { error?: string };
        setStatusMessage({
          type: "error",
          text: err.error || "Failed to save changes.",
        });
        return;
      }
      const saved = (await res.json()) as PortfolioContent;
      setContent(saved);
      setDirty(false);
      setStatusMessage({
        type: "success",
        text: "All changes saved and published to the home page.",
      });
    } catch {
      setStatusMessage({
        type: "error",
        text: "Network error while saving changes.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm(
        "Reset all home page sections back to their original default content?"
      )
    ) {
      return;
    }
    setSaving(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      if (!res.ok) {
        setStatusMessage({
          type: "error",
          text: "Failed to reset portfolio content.",
        });
        return;
      }
      const reset = (await res.json()) as PortfolioContent;
      setContent(reset);
      setDirty(false);
      setStatusMessage({
        type: "success",
        text: "Portfolio content reset to factory defaults.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#04060b] text-slate-300">
        <div className="font-mono text-xs tracking-widest uppercase">
          Loading Admin Console...
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#04060b] px-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/4 left-1/3 h-96 w-96 rounded-full bg-blue-600/15 blur-[140px]"
        />
        <form
          onSubmit={handleLogin}
          className="glass-panel relative z-10 w-full max-w-md rounded-3xl p-8 shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
              <Lock className="h-5 w-5" />
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-widest text-cyan-400 uppercase">
                MS // Portfolio CMS
              </p>
              <h1 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                Admin Sign In
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm text-slate-400">
            Enter your admin password to edit all sections of the portfolio home
            page.
          </p>

          <div className="mt-6">
            <FieldLabel label="Admin Password">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                className={inputClassName}
              />
            </FieldLabel>
          </div>

          {authError && (
            <p className="mt-3 text-xs text-rose-400">{authError}</p>
          )}

          <div className="mt-6 flex items-center justify-between gap-3">
            <Link
              href="/"
              className="font-mono text-xs text-slate-400 transition hover:text-cyan-300"
            >
              ← Back to Site
            </Link>
            <button
              type="submit"
              disabled={authLoading}
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2.5 text-sm font-semibold text-slate-950 transition hover:shadow-[0_0_24px_rgba(34,211,238,0.4)] disabled:opacity-50"
            >
              {authLoading ? "Verifying..." : "Unlock Admin"}
            </button>
          </div>

          <p className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] leading-relaxed text-slate-500">
            Tip: Configure <code className="text-slate-300">ADMIN_PASSWORD</code>{" "}
            in <code className="text-slate-300">.env.local</code> (local default:{" "}
            <code className="text-cyan-400">mahanand-admin</code>).
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#04060b] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#04060b]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 font-mono text-xs font-bold text-slate-950">
              MS
            </span>
            <div>
              <h1 className="font-[family-name:var(--font-syne)] text-base font-bold text-white sm:text-lg">
                Portfolio Admin Studio
              </h1>
              <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                Edit All Home Page Sections
              </p>
            </div>
            {dirty && (
              <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
                Unsaved changes
              </span>
            )}
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                databaseConfigured
                  ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-300"
                  : "border-rose-400/35 bg-rose-500/10 text-rose-300"
              }`}
            >
              {databaseConfigured ? "Neon PostgreSQL" : "DATABASE_URL Missing"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-white"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-rose-400/40 hover:text-rose-300 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Reset Defaults</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2 text-xs font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)] transition hover:shadow-[0_0_32px_rgba(34,211,238,0.45)] disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:border-white/25 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-8 lg:grid-cols-12">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Admin sections"
            className="glass-panel flex gap-1.5 overflow-x-auto rounded-2xl p-2 lg:flex-col"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition ${
                    isActive
                      ? "border border-cyan-400/35 bg-cyan-400/15 text-white shadow-[0_0_18px_rgba(34,211,238,0.15)]"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? "text-cyan-300" : "text-slate-500"
                    }`}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Editor Canvas */}
        <main className="lg:col-span-9">
          {statusMessage && (
            <div
              className={`mb-6 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm ${
                statusMessage.type === "success"
                  ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                  : "border-rose-400/30 bg-rose-500/10 text-rose-300"
              }`}
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{statusMessage.text}</span>
            </div>
          )}

          {/* HERO TAB */}
          {activeTab === "hero" && (
            <section className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                Hero &amp; Identity
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <FieldLabel label="Display Name">
                  <input
                    type="text"
                    value={content.hero.name}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, name: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
                <FieldLabel label="Role Title">
                  <input
                    type="text"
                    value={content.hero.role}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, role: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FieldLabel label="Tech Stack Subtitle">
                  <input
                    type="text"
                    value={content.hero.stack}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, stack: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
                <FieldLabel label="Availability Badge">
                  <input
                    type="text"
                    value={content.hero.availability}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        hero: { ...prev.hero, availability: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
              </div>

              <FieldLabel label="Main Headline">
                <input
                  type="text"
                  value={content.hero.headline}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, headline: e.target.value },
                    }))
                  }
                  className={inputClassName}
                />
              </FieldLabel>

              <FieldLabel label="Supporting Text">
                <textarea
                  rows={3}
                  value={content.hero.supportingText}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, supportingText: e.target.value },
                    }))
                  }
                  className={inputClassName}
                />
              </FieldLabel>

              <FieldLabel label="Resume File Path / URL">
                <input
                  type="text"
                  value={content.hero.resumePath}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, resumePath: e.target.value },
                    }))
                  }
                  className={inputClassName}
                />
              </FieldLabel>
            </section>
          )}

          {/* ABOUT TAB */}
          {activeTab === "about" && (
            <section className="glass-panel space-y-6 rounded-3xl p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                About Me Section
              </h2>
              <FieldLabel label="Section Title">
                <input
                  type="text"
                  value={content.about.title}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      about: { ...prev.about, title: e.target.value },
                    }))
                  }
                  className={inputClassName}
                />
              </FieldLabel>

              <StringListEditor
                label="Narrative Paragraphs"
                items={content.about.paragraphs}
                multiline
                addLabel="Add Paragraph"
                onChange={(paragraphs) =>
                  updateContent((prev) => ({
                    ...prev,
                    about: { ...prev.about, paragraphs },
                  }))
                }
              />

              <TagListEditor
                label="Floating Technology Pills"
                items={content.about.floatingTech}
                onChange={(floatingTech) =>
                  updateContent((prev) => ({
                    ...prev,
                    about: { ...prev.about, floatingTech },
                  }))
                }
              />
            </section>
          )}

          {/* EXPERIENCE TAB */}
          {activeTab === "experience" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                  Professional Experience
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      experience: [
                        ...prev.experience,
                        {
                          company: "New Company",
                          role: "Software Engineer",
                          location: "Location",
                          duration: "2025 – Present",
                          description: "",
                          metrics: [],
                          achievements: [],
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400/20"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Experience
                </button>
              </div>

              {content.experience.map((exp, expIdx) => (
                <div
                  key={expIdx}
                  className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="font-mono text-xs text-cyan-400 uppercase">
                      Role #{expIdx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          experience: prev.experience.filter(
                            (_, i) => i !== expIdx
                          ),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <FieldLabel label="Company">
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.experience];
                            next[expIdx] = { ...exp, company: e.target.value };
                            return { ...prev, experience: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Role">
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.experience];
                            next[expIdx] = { ...exp, role: e.target.value };
                            return { ...prev, experience: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Location">
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.experience];
                            next[expIdx] = { ...exp, location: e.target.value };
                            return { ...prev, experience: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Duration">
                      <input
                        type="text"
                        value={exp.duration}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.experience];
                            next[expIdx] = { ...exp, duration: e.target.value };
                            return { ...prev, experience: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                  </div>

                  <FieldLabel label="Description">
                    <textarea
                      rows={3}
                      value={exp.description}
                      onChange={(e) =>
                        updateContent((prev) => {
                          const next = [...prev.experience];
                          next[expIdx] = {
                            ...exp,
                            description: e.target.value,
                          };
                          return { ...prev, experience: next };
                        })
                      }
                      className={inputClassName}
                    />
                  </FieldLabel>

                  {/* Metrics */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase">
                        Animated Metric Counters
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateContent((prev) => {
                            const next = [...prev.experience];
                            next[expIdx] = {
                              ...exp,
                              metrics: [
                                ...exp.metrics,
                                { value: 10, suffix: "+", label: "Metric" },
                              ],
                            };
                            return { ...prev, experience: next };
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-300"
                      >
                        <Plus className="h-3 w-3" />
                        Add Metric
                      </button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {exp.metrics.map((metric, mIdx) => (
                        <div
                          key={mIdx}
                          className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#04060b]/60 p-3"
                        >
                          <input
                            type="number"
                            value={metric.value}
                            onChange={(e) =>
                              updateContent((prev) => {
                                const next = [...prev.experience];
                                const metrics = [...exp.metrics];
                                metrics[mIdx] = {
                                  ...metric,
                                  value: Number(e.target.value) || 0,
                                };
                                next[expIdx] = { ...exp, metrics };
                                return { ...prev, experience: next };
                              })
                            }
                            className="w-16 rounded-lg border border-white/10 bg-[#04060b] px-2 py-1.5 text-xs text-white"
                          />
                          <input
                            type="text"
                            value={metric.suffix}
                            placeholder="%"
                            onChange={(e) =>
                              updateContent((prev) => {
                                const next = [...prev.experience];
                                const metrics = [...exp.metrics];
                                metrics[mIdx] = {
                                  ...metric,
                                  suffix: e.target.value,
                                };
                                next[expIdx] = { ...exp, metrics };
                                return { ...prev, experience: next };
                              })
                            }
                            className="w-12 rounded-lg border border-white/10 bg-[#04060b] px-2 py-1.5 text-xs text-white"
                          />
                          <input
                            type="text"
                            value={metric.label}
                            placeholder="Label"
                            onChange={(e) =>
                              updateContent((prev) => {
                                const next = [...prev.experience];
                                const metrics = [...exp.metrics];
                                metrics[mIdx] = {
                                  ...metric,
                                  label: e.target.value,
                                };
                                next[expIdx] = { ...exp, metrics };
                                return { ...prev, experience: next };
                              })
                            }
                            className="min-w-0 flex-1 rounded-lg border border-white/10 bg-[#04060b] px-2.5 py-1.5 text-xs text-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateContent((prev) => {
                                const next = [...prev.experience];
                                next[expIdx] = {
                                  ...exp,
                                  metrics: exp.metrics.filter(
                                    (_, i) => i !== mIdx
                                  ),
                                };
                                return { ...prev, experience: next };
                              })
                            }
                            className="text-slate-400 hover:text-rose-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <StringListEditor
                    label="Achievements"
                    items={exp.achievements}
                    addLabel="Add Achievement"
                    onChange={(achievements) =>
                      updateContent((prev) => {
                        const next = [...prev.experience];
                        next[expIdx] = { ...exp, achievements };
                        return { ...prev, experience: next };
                      })
                    }
                  />
                </div>
              ))}
            </section>
          )}

          {/* SKILLS TAB */}
          {activeTab === "skills" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                  Technical Skills Universe
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      skills: [
                        ...prev.skills,
                        {
                          id: `category-${prev.skills.length + 1}`,
                          title: "New Category",
                          accent: "#22d3ee",
                          description: "Category description",
                          items: [],
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400/20"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Category
                </button>
              </div>

              {content.skills.map((cat, idx) => (
                <div
                  key={`${cat.id}-${idx}`}
                  className="glass-panel space-y-4 rounded-3xl p-6"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-cyan-400 uppercase">
                      {cat.title}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          skills: prev.skills.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <FieldLabel label="Category Title">
                      <input
                        type="text"
                        value={cat.title}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.skills];
                            next[idx] = { ...cat, title: e.target.value };
                            return { ...prev, skills: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Slug ID">
                      <input
                        type="text"
                        value={cat.id}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.skills];
                            next[idx] = { ...cat, id: e.target.value };
                            return { ...prev, skills: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Node Accent Color">
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={cat.accent}
                          onChange={(e) =>
                            updateContent((prev) => {
                              const next = [...prev.skills];
                              next[idx] = { ...cat, accent: e.target.value };
                              return { ...prev, skills: next };
                            })
                          }
                          className="h-10 w-12 cursor-pointer rounded-lg border border-white/10 bg-transparent"
                        />
                        <input
                          type="text"
                          value={cat.accent}
                          onChange={(e) =>
                            updateContent((prev) => {
                              const next = [...prev.skills];
                              next[idx] = { ...cat, accent: e.target.value };
                              return { ...prev, skills: next };
                            })
                          }
                          className={inputClassName}
                        />
                      </div>
                    </FieldLabel>
                  </div>

                  <FieldLabel label="Description">
                    <input
                      type="text"
                      value={cat.description}
                      onChange={(e) =>
                        updateContent((prev) => {
                          const next = [...prev.skills];
                          next[idx] = { ...cat, description: e.target.value };
                          return { ...prev, skills: next };
                        })
                      }
                      className={inputClassName}
                    />
                  </FieldLabel>

                  <TagListEditor
                    label="Skills"
                    items={cat.items}
                    onChange={(items) =>
                      updateContent((prev) => {
                        const next = [...prev.skills];
                        next[idx] = { ...cat, items };
                        return { ...prev, skills: next };
                      })
                    }
                  />
                </div>
              ))}
            </section>
          )}

          {/* PROJECTS TAB */}
          {activeTab === "projects" && (
            <section className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                  Featured Projects
                </h2>
                <button
                  type="button"
                  onClick={() =>
                    updateContent((prev) => ({
                      ...prev,
                      projects: [
                        ...prev.projects,
                        {
                          id: `project-${prev.projects.length + 1}`,
                          title: "New Project",
                          subtitle: "Full-Stack Web Application",
                          description: "",
                          tech: [],
                          features: [],
                          accentFrom: "#22d3ee",
                          accentTo: "#3b82f6",
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400/20"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Project
                </button>
              </div>

              {content.projects.map((proj, idx) => (
                <div
                  key={`${proj.id}-${idx}`}
                  className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-cyan-400 uppercase">
                      Project #{idx + 1} — {proj.title}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateContent((prev) => ({
                          ...prev,
                          projects: prev.projects.filter((_, i) => i !== idx),
                        }))
                      }
                      className="inline-flex items-center gap-1 text-xs text-rose-400 hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <FieldLabel label="Title">
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.projects];
                            next[idx] = { ...proj, title: e.target.value };
                            return { ...prev, projects: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Subtitle">
                      <input
                        type="text"
                        value={proj.subtitle}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.projects];
                            next[idx] = { ...proj, subtitle: e.target.value };
                            return { ...prev, projects: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Slug ID">
                      <input
                        type="text"
                        value={proj.id}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.projects];
                            next[idx] = { ...proj, id: e.target.value };
                            return { ...prev, projects: next };
                          })
                        }
                        className={inputClassName}
                      />
                    </FieldLabel>
                  </div>

                  <FieldLabel label="Description">
                    <textarea
                      rows={3}
                      value={proj.description}
                      onChange={(e) =>
                        updateContent((prev) => {
                          const next = [...prev.projects];
                          next[idx] = { ...proj, description: e.target.value };
                          return { ...prev, projects: next };
                        })
                      }
                      className={inputClassName}
                    />
                  </FieldLabel>

                  <FieldLabel label="Impact Callout (Optional)">
                    <input
                      type="text"
                      value={proj.impact ?? ""}
                      onChange={(e) =>
                        updateContent((prev) => {
                          const next = [...prev.projects];
                          next[idx] = {
                            ...proj,
                            impact: e.target.value || undefined,
                          };
                          return { ...prev, projects: next };
                        })
                      }
                      className={inputClassName}
                    />
                  </FieldLabel>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <FieldLabel label="Live Demo URL">
                      <input
                        type="url"
                        value={proj.liveDemoUrl ?? ""}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.projects];
                            next[idx] = {
                              ...proj,
                              liveDemoUrl: e.target.value || undefined,
                            };
                            return { ...prev, projects: next };
                          })
                        }
                        placeholder="https://..."
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="Backend URL">
                      <input
                        type="url"
                        value={proj.backendUrl ?? ""}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.projects];
                            next[idx] = {
                              ...proj,
                              backendUrl: e.target.value || undefined,
                            };
                            return { ...prev, projects: next };
                          })
                        }
                        placeholder="https://..."
                        className={inputClassName}
                      />
                    </FieldLabel>
                    <FieldLabel label="GitHub URL">
                      <input
                        type="url"
                        value={proj.githubUrl ?? ""}
                        onChange={(e) =>
                          updateContent((prev) => {
                            const next = [...prev.projects];
                            next[idx] = {
                              ...proj,
                              githubUrl: e.target.value || undefined,
                            };
                            return { ...prev, projects: next };
                          })
                        }
                        placeholder="https://github.com/..."
                        className={inputClassName}
                      />
                    </FieldLabel>
                  </div>

                  <TagListEditor
                    label="Technology Stack"
                    items={proj.tech}
                    onChange={(tech) =>
                      updateContent((prev) => {
                        const next = [...prev.projects];
                        next[idx] = { ...proj, tech };
                        return { ...prev, projects: next };
                      })
                    }
                  />

                  <TagListEditor
                    label="Key Features"
                    items={proj.features}
                    onChange={(features) =>
                      updateContent((prev) => {
                        const next = [...prev.projects];
                        next[idx] = { ...proj, features };
                        return { ...prev, projects: next };
                      })
                    }
                  />
                </div>
              ))}
            </section>
          )}

          {/* EDUCATION & CERTS TAB */}
          {activeTab === "education" && (
            <section className="space-y-6">
              <div className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                  Education
                </h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  <FieldLabel label="Degree">
                    <input
                      type="text"
                      value={content.education.degree}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          education: {
                            ...prev.education,
                            degree: e.target.value,
                          },
                        }))
                      }
                      className={inputClassName}
                    />
                  </FieldLabel>
                  <FieldLabel label="Institution">
                    <input
                      type="text"
                      value={content.education.institution}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          education: {
                            ...prev.education,
                            institution: e.target.value,
                          },
                        }))
                      }
                      className={inputClassName}
                    />
                  </FieldLabel>
                  <FieldLabel label="Graduation Year">
                    <input
                      type="text"
                      value={content.education.graduation}
                      onChange={(e) =>
                        updateContent((prev) => ({
                          ...prev,
                          education: {
                            ...prev.education,
                            graduation: e.target.value,
                          },
                        }))
                      }
                      className={inputClassName}
                    />
                  </FieldLabel>
                </div>

                <TagListEditor
                  label="Relevant Coursework"
                  items={content.education.coursework}
                  onChange={(coursework) =>
                    updateContent((prev) => ({
                      ...prev,
                      education: { ...prev.education, coursework },
                    }))
                  }
                />
              </div>

              <div className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Award className="h-5 w-5 text-violet-300" />
                    <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                      Certifications
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      updateContent((prev) => ({
                        ...prev,
                        certifications: [
                          ...prev.certifications,
                          {
                            title: "New Certification",
                            issuer: "Issuer",
                            status: "Verified Certificate",
                          },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-medium text-cyan-300"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Certification
                  </button>
                </div>

                <div className="space-y-3">
                  {content.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="grid items-end gap-3 rounded-2xl border border-white/10 bg-[#04060b]/70 p-4 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-5">
                        <FieldLabel label="Title">
                          <input
                            type="text"
                            value={cert.title}
                            onChange={(e) =>
                              updateContent((prev) => {
                                const next = [...prev.certifications];
                                next[idx] = { ...cert, title: e.target.value };
                                return { ...prev, certifications: next };
                              })
                            }
                            className={inputClassName}
                          />
                        </FieldLabel>
                      </div>
                      <div className="sm:col-span-3">
                        <FieldLabel label="Issuer">
                          <input
                            type="text"
                            value={cert.issuer}
                            onChange={(e) =>
                              updateContent((prev) => {
                                const next = [...prev.certifications];
                                next[idx] = { ...cert, issuer: e.target.value };
                                return { ...prev, certifications: next };
                              })
                            }
                            className={inputClassName}
                          />
                        </FieldLabel>
                      </div>
                      <div className="sm:col-span-3">
                        <FieldLabel label="Status">
                          <input
                            type="text"
                            value={cert.status}
                            onChange={(e) =>
                              updateContent((prev) => {
                                const next = [...prev.certifications];
                                next[idx] = { ...cert, status: e.target.value };
                                return { ...prev, certifications: next };
                              })
                            }
                            className={inputClassName}
                          />
                        </FieldLabel>
                      </div>
                      <div className="flex justify-end sm:col-span-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateContent((prev) => ({
                              ...prev,
                              certifications: prev.certifications.filter(
                                (_, i) => i !== idx
                              ),
                            }))
                          }
                          aria-label="Remove certification"
                          className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-400 hover:text-rose-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* CONTACT TAB */}
          {activeTab === "contact" && (
            <section className="glass-panel space-y-5 rounded-3xl p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                Contact &amp; Footer
              </h2>

              <FieldLabel label="Section Title">
                <input
                  type="text"
                  value={content.contact.title}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, title: e.target.value },
                    }))
                  }
                  className={inputClassName}
                />
              </FieldLabel>

              <FieldLabel label="Supporting Text">
                <textarea
                  rows={3}
                  value={content.contact.supportingText}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      contact: {
                        ...prev.contact,
                        supportingText: e.target.value,
                      },
                    }))
                  }
                  className={inputClassName}
                />
              </FieldLabel>

              <div className="grid gap-4 sm:grid-cols-2">
                <FieldLabel label="Email Address">
                  <input
                    type="email"
                    value={content.contact.email}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, email: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
                <FieldLabel label="Location">
                  <input
                    type="text"
                    value={content.contact.location}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, location: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
                <FieldLabel label="LinkedIn URL">
                  <input
                    type="url"
                    value={content.contact.linkedin}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, linkedin: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
                <FieldLabel label="GitHub URL">
                  <input
                    type="url"
                    value={content.contact.github}
                    onChange={(e) =>
                      updateContent((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, github: e.target.value },
                      }))
                    }
                    className={inputClassName}
                  />
                </FieldLabel>
              </div>

              <FieldLabel label="Footer Text">
                <input
                  type="text"
                  value={content.contact.footerText}
                  onChange={(e) =>
                    updateContent((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, footerText: e.target.value },
                    }))
                  }
                  className={inputClassName}
                />
              </FieldLabel>
            </section>
          )}

          {/* DESIGN EXPERIENCE MANAGER TAB */}
          {activeTab === "experiences" && (
            <section className="space-y-6">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                      Design Experience Manager
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">
                      Enable, disable, reorder, customize, and set the default
                      portfolio experience for visitors.
                    </p>
                  </div>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                    {content.experiences.items.filter((i) => i.enabled).length}{" "}
                    / {content.experiences.items.length} Enabled
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {[...content.experiences.items]
                  .sort((a, b) => a.order - b.order)
                  .map((expItem, idx, sortedArr) => {
                    const isDefault =
                      content.experiences.defaultExperienceId === expItem.id;
                    const enabledCount = content.experiences.items.filter(
                      (i) => i.enabled
                    ).length;

                    const moveItem = (dir: -1 | 1) => {
                      const targetIdx = idx + dir;
                      if (targetIdx < 0 || targetIdx >= sortedArr.length) return;
                      const reordered = [...sortedArr];
                      const [moved] = reordered.splice(idx, 1);
                      reordered.splice(targetIdx, 0, moved);
                      const withOrder = reordered.map((it, orderIdx) => ({
                        ...it,
                        order: orderIdx + 1,
                      }));
                      updateContent((prev) => ({
                        ...prev,
                        experiences: {
                          ...prev.experiences,
                          items: withOrder,
                        },
                      }));
                    };

                    return (
                      <div
                        key={expItem.id}
                        className={`glass-panel space-y-4 rounded-3xl p-6 ${
                          !expItem.enabled ? "opacity-65" : ""
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-slate-400">
                              #{expItem.order}
                            </span>
                            <span className="font-[family-name:var(--font-syne)] text-lg font-bold text-white">
                              {expItem.name}
                            </span>
                            {isDefault && (
                              <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300 uppercase">
                                Default
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => moveItem(-1)}
                              disabled={idx === 0}
                              aria-label={`Move ${expItem.name} up`}
                              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:border-cyan-400/40 disabled:opacity-30"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveItem(1)}
                              disabled={idx === sortedArr.length - 1}
                              aria-label={`Move ${expItem.name} down`}
                              className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:border-cyan-400/40 disabled:opacity-30"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>

                            <Link
                              href={`/?exp=${expItem.id}`}
                              target="_blank"
                              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200 hover:border-cyan-400/40"
                            >
                              <Eye className="h-3.5 w-3.5 text-cyan-400" />
                              Preview
                            </Link>

                            <button
                              type="button"
                              disabled={!expItem.enabled || isDefault}
                              onClick={() =>
                                updateContent((prev) => ({
                                  ...prev,
                                  experiences: {
                                    ...prev.experiences,
                                    defaultExperienceId: expItem.id,
                                  },
                                }))
                              }
                              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition hover:border-emerald-400/40 disabled:opacity-40"
                            >
                              {isDefault ? "Default Active" : "Set Default"}
                            </button>

                            <button
                              type="button"
                              disabled={expItem.enabled && enabledCount <= 1}
                              onClick={() =>
                                updateContent((prev) => {
                                  const nextItems = prev.experiences.items.map(
                                    (item) =>
                                      item.id === expItem.id
                                        ? { ...item, enabled: !item.enabled }
                                        : item
                                  );
                                  let nextDefault =
                                    prev.experiences.defaultExperienceId;
                                  if (
                                    expItem.id === nextDefault &&
                                    expItem.enabled
                                  ) {
                                    nextDefault =
                                      nextItems.find((i) => i.enabled)?.id ??
                                      nextDefault;
                                  }
                                  return {
                                    ...prev,
                                    experiences: {
                                      defaultExperienceId: nextDefault,
                                      items: nextItems,
                                    },
                                  };
                                })
                              }
                              className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                                expItem.enabled
                                  ? "border border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                                  : "border border-slate-500/40 bg-slate-800/60 text-slate-400"
                              }`}
                            >
                              {expItem.enabled ? "Enabled" : "Disabled"}
                            </button>
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-3">
                          <FieldLabel label="Display Name">
                            <input
                              type="text"
                              value={expItem.name}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  experiences: {
                                    ...prev.experiences,
                                    items: prev.experiences.items.map((item) =>
                                      item.id === expItem.id
                                        ? { ...item, name: e.target.value }
                                        : item
                                    ),
                                  },
                                }))
                              }
                              className={inputClassName}
                            />
                          </FieldLabel>

                          <FieldLabel label="Tagline">
                            <input
                              type="text"
                              value={expItem.tagline}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  experiences: {
                                    ...prev.experiences,
                                    items: prev.experiences.items.map((item) =>
                                      item.id === expItem.id
                                        ? { ...item, tagline: e.target.value }
                                        : item
                                    ),
                                  },
                                }))
                              }
                              className={inputClassName}
                            />
                          </FieldLabel>

                          <FieldLabel label="Accent Color">
                            <div className="flex items-center gap-2">
                              <input
                                type="color"
                                value={expItem.accentColor}
                                onChange={(e) =>
                                  updateContent((prev) => ({
                                    ...prev,
                                    experiences: {
                                      ...prev.experiences,
                                      items: prev.experiences.items.map((item) =>
                                        item.id === expItem.id
                                          ? {
                                              ...item,
                                              accentColor: e.target.value,
                                            }
                                          : item
                                      ),
                                    },
                                  }))
                                }
                                className="h-10 w-12 cursor-pointer rounded-lg border border-white/10 bg-transparent"
                              />
                              <input
                                type="text"
                                value={expItem.accentColor}
                                onChange={(e) =>
                                  updateContent((prev) => ({
                                    ...prev,
                                    experiences: {
                                      ...prev.experiences,
                                      items: prev.experiences.items.map((item) =>
                                        item.id === expItem.id
                                          ? {
                                              ...item,
                                              accentColor: e.target.value,
                                            }
                                          : item
                                      ),
                                    },
                                  }))
                                }
                                className={inputClassName}
                              />
                            </div>
                          </FieldLabel>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <FieldLabel label="Switcher Description">
                            <input
                              type="text"
                              value={expItem.description}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  experiences: {
                                    ...prev.experiences,
                                    items: prev.experiences.items.map((item) =>
                                      item.id === expItem.id
                                        ? {
                                            ...item,
                                            description: e.target.value,
                                          }
                                        : item
                                    ),
                                  },
                                }))
                              }
                              className={inputClassName}
                            />
                          </FieldLabel>

                          <FieldLabel label="Custom Hero Headline">
                            <input
                              type="text"
                              value={expItem.customHeroHeadline ?? ""}
                              onChange={(e) =>
                                updateContent((prev) => ({
                                  ...prev,
                                  experiences: {
                                    ...prev.experiences,
                                    items: prev.experiences.items.map((item) =>
                                      item.id === expItem.id
                                        ? {
                                            ...item,
                                            customHeroHeadline: e.target.value,
                                          }
                                        : item
                                    ),
                                  },
                                }))
                              }
                              className={inputClassName}
                            />
                          </FieldLabel>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
