"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import { HERO_DATA, type PortfolioContent } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { DefaultWebGLFallback } from "@/components/three/WebGLGuard";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => m.HeroScene),
  {
    ssr: false,
    loading: () => <DefaultWebGLFallback label="Loading 3D Environment" />,
  }
);

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.11, delayChildren: 0.25 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroSection({
  data = HERO_DATA,
}: {
  data?: PortfolioContent["hero"];
}) {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const renderHeadline = () => {
    const highlight = "Digital Experiences";
    if (!data.headline.includes(highlight)) {
      return data.headline;
    }
    const [before, after] = data.headline.split(highlight);
    return (
      <>
        {before}
        <span className="text-gradient-electric">{highlight}</span>
        {after}
      </>
    );
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden pt-24 pb-16"
    >
      {/* Atmospheric Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-15%] left-[-10%] h-[520px] w-[520px] rounded-full bg-blue-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />

      {/* 3D Canvas Layer */}
      <div className="pointer-events-auto absolute inset-0 z-0 opacity-85 lg:left-[28%]">
        <HeroScene />
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* Availability Indicator */}
          <motion.div variants={itemVariants} className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-emerald-300 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {data.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-slate-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              {data.stack}
            </span>
          </motion.div>

          {/* Identity */}
          <motion.div variants={itemVariants} className="mb-4">
            <p className="font-mono text-xs font-semibold tracking-[0.28em] text-cyan-400 uppercase sm:text-sm">
              {data.name} — {data.role}
            </p>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-[family-name:var(--font-syne)] text-4xl leading-[1.06] font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {renderHeadline()}
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {data.supportingText}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_32px_rgba(34,211,238,0.32)] transition-all hover:shadow-[0_0_46px_rgba(34,211,238,0.5)]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href={data.resumePath}
              download="Mahanand_Sharma_Resume.pdf"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-cyan-400/10"
            >
              <Download className="h-4 w-4 text-cyan-400" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition hover:text-cyan-300"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">
          Scroll
        </span>
        <span className="flex h-8 w-5 justify-center rounded-full border border-slate-600/80 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-cyan-400"
          />
        </span>
      </motion.a>
    </section>
  );
}
