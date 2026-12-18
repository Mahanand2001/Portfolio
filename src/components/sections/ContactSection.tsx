"use client";

import { useState, type FormEvent } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { CONTACT_DATA, HERO_DATA, type PortfolioContent } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DefaultWebGLFallback } from "@/components/three/WebGLGuard";

const ContactPortalScene = dynamic(
  () =>
    import("@/components/three/ContactPortalScene").then(
      (m) => m.ContactPortalScene
    ),
  {
    ssr: false,
    loading: () => <DefaultWebGLFallback label="Loading Closing 3D Portal" />,
  }
);

export function ContactSection({
  data = CONTACT_DATA,
  resumePath = HERO_DATA.resumePath,
}: {
  data?: PortfolioContent["contact"];
  resumePath?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(data.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden pt-24 pb-12 sm:pt-32"
    >
      {/* Closing 3D Portal Background */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-45">
        <ContactPortalScene />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Get In Touch"
          title={data.title}
          subtitle={data.supportingText}
          align="center"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
                  Direct Channels
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                  Connect With Me
                </h3>
              </div>

              {/* Email + Copy */}
              <div className="rounded-2xl border border-white/10 bg-[#04060b]/80 p-4">
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${data.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-200 transition hover:text-cyan-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="truncate">{data.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#04060b]/80 p-4 text-sm text-slate-300">
                <MapPin className="h-4 w-4 shrink-0 text-violet-400" />
                <span>{data.location}</span>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  href={data.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current text-cyan-400"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>LinkedIn</span>
                </MagneticButton>

                <MagneticButton
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current text-cyan-400"
                  >
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                  </svg>
                  <span>GitHub</span>
                </MagneticButton>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <MagneticButton
                href={resumePath}
                download="Mahanand_Sharma_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.28)] transition hover:shadow-[0_0_36px_rgba(34,211,238,0.48)]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Animated Mailto Composer Form */}
          <motion.form
            onSubmit={handleComposeSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                Send a Message
              </h3>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-400">
                Opens your email client
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-xs text-slate-400 uppercase"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full rounded-xl border border-white/10 bg-[#04060b]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-xs text-slate-400 uppercase"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#04060b]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs text-slate-400 uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the opportunity, project, or collaboration..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#04060b]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-slate-400">
                Submits directly via your default email client to{" "}
                <span className="text-slate-200">{data.email}</span>.
              </p>

              <MagneticButton
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <span>Compose Email</span>
                <Send className="h-4 w-4" />
              </MagneticButton>
            </div>
          </motion.form>
        </div>

        {/* Footer */}
        <footer className="mt-20 border-t border-white/10 pt-8 text-center">
          <p className="font-mono text-xs tracking-wider text-slate-400">
            {data.footerText}
          </p>
        </footer>
      </div>
    </section>
  );
}
