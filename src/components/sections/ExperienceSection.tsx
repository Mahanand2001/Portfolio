"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Calendar, ChevronDown, MapPin } from "lucide-react";
import { EXPERIENCE_DATA, type ExperienceItem } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

function MetricCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const obj = { val: 0 };
    const anim = gsap.to(obj, {
      val: value,
      duration: reduced ? 0.01 : 1.2,
      ease: "power2.out",
      onUpdate: () => setDisplay(Math.round(obj.val)),
    });

    return () => {
      anim.kill();
    };
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-[#04060b]/70 p-4 transition-colors hover:border-cyan-400/35"
    >
      <div className="font-[family-name:var(--font-syne)] text-2xl font-bold text-white sm:text-3xl">
        <span className="text-gradient-electric">
          {display}
          {suffix}
        </span>
      </div>
      <div className="mt-1 font-mono text-[11px] tracking-wide text-slate-400 uppercase">
        {label}
      </div>
    </div>
  );
}

export function ExperienceSection({
  data = EXPERIENCE_DATA,
}: {
  data?: ExperienceItem[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [showAllAchievements, setShowAllAchievements] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !lineRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Experience That Builds Impact."
          subtitle="Enterprise frontend engineering focused on reliability, performance, and measurable operational efficiency."
        />

        <div className="relative mt-14 pl-6 sm:pl-10">
          {/* Animated Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-[2px] bg-slate-800 sm:left-3"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_14px_#22d3ee]"
            />
          </div>

          {data.map((exp, expIdx) => (
            <motion.article
              key={`${exp.company}-${expIdx}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel glass-panel-hover relative rounded-3xl p-6 sm:p-10"
            >
              {/* Timeline Node Dot */}
              <span
                aria-hidden="true"
                className="absolute top-10 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border border-cyan-300 bg-[#04060b] shadow-[0_0_16px_#22d3ee] sm:-left-[37px]"
              >
                <span className="h-2 w-2 rounded-full bg-cyan-400" />
              </span>

              {/* Header */}
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs tracking-widest text-cyan-400 uppercase">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.company}
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-bold text-white sm:text-3xl">
                    {exp.role}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3 font-mono text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-slate-300">
                {exp.description}
              </p>

              {/* Animated Metric Counters */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {exp.metrics.map((metric) => (
                  <MetricCounter
                    key={metric.label}
                    value={metric.value}
                    suffix={metric.suffix}
                    label={metric.label}
                  />
                ))}
              </div>

              {/* Achievements Toggle & List */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => setShowAllAchievements((prev) => !prev)}
                  className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-cyan-300 uppercase transition hover:text-cyan-200"
                >
                  <span>Key Contributions &amp; Impact</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      showAllAchievements ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {showAllAchievements && (
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {exp.achievements.map((item, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.35, delay: idx * 0.03 }}
                        className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.02] p-3.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
