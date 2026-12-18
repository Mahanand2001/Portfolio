"use client";

import type { ExperienceConfigItem } from "@/data/portfolio";

export function ExperiencePreviewCard({
  item,
  isActive,
}: {
  item: ExperienceConfigItem;
  isActive: boolean;
}) {
  switch (item.id) {
    case "aesthetic":
      return (
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#7c6855]/30 bg-[#f6f2eb] p-3 text-[#1e1c1a]">
          <div className="flex items-center justify-between text-[9px] tracking-widest text-[#7c6855] uppercase">
            <span>ISSUE 01</span>
            <span>EDITORIAL</span>
          </div>
          <div className="mt-2 font-[family-name:var(--font-playfair)] text-base leading-tight font-semibold italic">
            The Aesthete
          </div>
          <div className="mt-2 h-[1px] w-12 bg-[#7c6855]/60 transition-all duration-300 group-hover:w-24" />
          <div className="mt-1.5 text-[9px] text-[#5c534a]">
            Serif · Warm Cream · Case Studies
          </div>
          {isActive && (
            <span className="absolute right-2 bottom-2 rounded-full bg-[#1e1c1a] px-2 py-0.5 text-[8px] font-medium text-[#f6f2eb]">
              ACTIVE
            </span>
          )}
        </div>
      );

    case "futuristic":
      return (
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-cyan-400/30 bg-[#04060b] p-3 text-white">
          <div className="pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full bg-cyan-500/25 blur-xl transition-transform duration-500 group-hover:scale-125" />
          <div className="font-mono text-[9px] tracking-widest text-cyan-400 uppercase">
            02 // WEBGL
          </div>
          <div className="mt-2 font-[family-name:var(--font-syne)] text-base font-bold">
            NEO DIGITAL
          </div>
          <div className="mt-2 flex gap-1.5">
            <span className="h-1.5 w-6 rounded-full bg-cyan-400" />
            <span className="h-1.5 w-4 rounded-full bg-violet-500" />
          </div>
          <div className="mt-1.5 text-[9px] text-slate-400">
            3D Core · Glass · Electric Cyan
          </div>
        </div>
      );

    case "pixel":
      return (
        <div className="relative h-28 w-full overflow-hidden rounded-xl border-2 border-[#39ff14]/70 bg-[#0c0e1d] p-3 text-[#39ff14]">
          <div className="flex justify-between font-[family-name:var(--font-pixel)] text-[8px] text-[#ffe600]">
            <span>P1</span>
            <span>LVL 25</span>
          </div>
          <div className="mt-3 font-[family-name:var(--font-pixel)] text-[10px] leading-snug text-white">
            PIXELVERSE
          </div>
          <div className="mt-2 flex gap-1">
            <span className="h-2 w-2 bg-[#39ff14]" />
            <span className="h-2 w-2 bg-[#00f0ff]" />
            <span className="h-2 w-2 bg-[#ff2a85]" />
          </div>
          <div className="mt-1.5 font-mono text-[9px] text-cyan-300">
            8-Bit HUD · Sprites · SFX
          </div>
        </div>
      );

    case "swiss":
      return (
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-neutral-300 bg-white p-3 text-neutral-950">
          <div className="flex items-center justify-between border-b border-neutral-900 pb-1 font-mono text-[9px] font-bold">
            <span>04 / GRID</span>
            <span className="h-2 w-2 bg-red-600" />
          </div>
          <div className="mt-2 text-base font-black tracking-tight uppercase">
            GRID SYSTEM
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1">
            <span className="h-1 bg-neutral-900" />
            <span className="h-1 bg-red-600" />
            <span className="h-1 bg-neutral-300" />
            <span className="h-1 bg-neutral-300" />
          </div>
          <div className="mt-1.5 text-[9px] text-neutral-600">
            12-Col · Swiss Red · Precision
          </div>
        </div>
      );

    case "creative":
      return (
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-[#d9ff00]/40 bg-[#111111] p-3 text-white">
          <div className="inline-block -rotate-2 bg-[#d9ff00] px-1.5 py-0.5 font-mono text-[8px] font-bold text-black">
            EXPERIMENTAL
          </div>
          <div className="mt-2 font-[family-name:var(--font-syne)] text-base font-extrabold tracking-tight text-[#ff4d4d] transition-transform duration-300 group-hover:translate-x-1">
            CREATIVE CHAOS
          </div>
          <div className="mt-2 text-[9px] text-neutral-300">
            Kinetic Type · Collage · Bold
          </div>
        </div>
      );

    case "terminal":
      return (
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-emerald-500/35 bg-[#0a0e12] p-3 font-mono text-emerald-400">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-rose-500/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <div className="mt-2 text-[10px] text-emerald-300">
            $ whoami
          </div>
          <div className="text-xs font-bold text-white">DEV TERMINAL</div>
          <div className="mt-1.5 text-[9px] text-amber-300">
            Interactive CLI · OS Shell
          </div>
        </div>
      );

    case "dimension":
      return (
        <div className="relative h-28 w-full overflow-hidden rounded-xl border border-slate-400/25 bg-[#0a0c10] p-3 text-slate-100">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.22),transparent_60%)]" />
          <div className="font-mono text-[9px] tracking-widest text-sky-400 uppercase">
            SPATIAL 3D
          </div>
          <div className="mt-2 font-[family-name:var(--font-syne)] text-base font-bold tracking-wide text-slate-100">
            DIMENSION
          </div>
          <div className="mt-2 h-2 w-2 rounded-full border border-sky-400 shadow-[0_0_10px_#38bdf8]" />
          <div className="mt-1.5 text-[9px] text-slate-400">
            Graphite · Metallic Silver · R3F
          </div>
        </div>
      );
  }
}
