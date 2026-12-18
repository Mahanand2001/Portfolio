"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap } from "lucide-react";
import {
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  type CertificationItem,
  type PortfolioContent,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationCertsSection({
  education = EDUCATION_DATA,
  certifications = CERTIFICATIONS_DATA,
}: {
  education?: PortfolioContent["education"];
  certifications?: CertificationItem[];
}) {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Education Column */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Education"
              title="Academic Foundation."
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="glass-panel glass-panel-hover mt-8 rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs text-cyan-300">
                  Class of {education.graduation}
                </span>
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-syne)] text-2xl font-bold text-white">
                {education.degree}
              </h3>
              <p className="mt-2 text-base text-slate-300">
                {education.institution}
              </p>

              <div className="mt-6 border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-slate-400 uppercase">
                  <BookOpen className="h-3.5 w-3.5 text-cyan-400" />
                  Relevant Coursework
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-xl border border-white/10 bg-[#04060b]/80 px-3 py-1.5 text-xs text-slate-200"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Credentials"
              title="Certifications."
            />

            <div className="mt-8 space-y-4">
              {certifications.map((cert, idx) => {
                const isPursuing = cert.status.toLowerCase().includes("pursuing");
                return (
                  <motion.div
                    key={cert.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="glass-panel glass-panel-hover flex items-start justify-between gap-4 rounded-2xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                        <Award className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-slate-400">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] ${
                        isPursuing
                          ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                          : "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                      }`}
                    >
                      {cert.status}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
