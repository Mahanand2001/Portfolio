"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ABOUT_DATA, type PortfolioContent } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DefaultWebGLFallback } from "@/components/three/WebGLGuard";

const AboutOrbScene = dynamic(
  () => import("@/components/three/AboutOrbScene").then((m) => m.AboutOrbScene),
  {
    ssr: false,
    loading: () => <DefaultWebGLFallback label="Loading 3D Profile Orb" />,
  }
);

export function AboutSection({
  data = ABOUT_DATA,
}: {
  data?: PortfolioContent["about"];
}) {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Narrative */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About Me"
              title={data.title}
            />

            <div className="mt-8 space-y-5">
              {data.paragraphs.map((text, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="text-base leading-relaxed text-slate-300 sm:text-lg"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            {/* Floating Technology Elements */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: 0.25 }}
              className="mt-8 flex flex-wrap gap-2.5"
            >
              {data.floatingTech.map((tech, idx) => (
                <motion.span
                  key={tech}
                  whileHover={{ y: -3, borderColor: "rgba(34,211,238,0.55)" }}
                  transition={{ duration: 0.2 }}
                  className="rounded-full border border-white/10 bg-[#090d16]/90 px-4 py-1.5 font-mono text-xs text-slate-200 shadow-sm"
                  style={{
                    animationDelay: `${idx * 0.15}s`,
                  }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Interactive 3D Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="glass-panel relative aspect-square w-full overflow-hidden rounded-3xl p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(34,211,238,0.14),transparent_65%)]"
              />
              <div className="relative h-full w-full">
                <AboutOrbScene />
              </div>
              <div className="pointer-events-none absolute right-5 bottom-5 left-5 flex items-center justify-between rounded-2xl border border-white/10 bg-[#04060b]/75 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="font-mono text-[10px] tracking-widest text-cyan-400 uppercase">
                    Engineering Focus
                  </p>
                  <p className="text-sm font-medium text-white">
                    Scalable Frontend &amp; MERN Systems
                  </p>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
