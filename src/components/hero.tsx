"use client";

import { ArrowRight, TerminalSquare } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { Terminal } from "./terminal";

export function Hero({ onOpenCmd }: { onOpenCmd: () => void }) {
  const reduce = useReducedMotion();
  const openTerminal = () => {
    const el = document.getElementById("terminal-input") as HTMLInputElement | null;
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.setTimeout(() => el?.focus(), 350);
  };
  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } };

  return (
    <section className="relative px-4 pt-32 pb-20 sm:px-6 sm:pt-36 lg:pt-40 lg:pb-28">
      <div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="min-w-0">
          <motion.div {...fade(0)} className="mb-8 inline-flex items-center gap-2 rounded-full border border-[rgba(16,185,129,0.25)] bg-[rgba(16,185,129,0.06)] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[var(--emerald)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)] shadow-[0_0_8px_rgba(16,185,129,0.9)]" />
            {profile.status}
          </motion.div>
          <motion.div {...fade(0.04)} className="mb-6 flex items-center gap-4">
            <img src={profile.avatar} alt={profile.name} className="h-16 w-16 rounded-2xl border border-[var(--border-strong)] object-cover sm:h-20 sm:w-20" loading="eager" />
            <p className="section-label">Full-Stack / Embedded / Data</p>
          </motion.div>
          <motion.h1 {...fade(0.1)} className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {profile.name}
            <span className="mt-3 block text-[var(--muted)]">{profile.headline}</span>
          </motion.h1>
          <motion.p {...fade(0.18)} className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            {profile.subtext}
          </motion.p>
          <motion.div {...fade(0.26)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--cobalt)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1d4ed8] hover:shadow-[0_0_24px_rgba(37,99,235,0.35)]"
            >
              Explore Work <ArrowRight size={16} />
            </a>
            <button
              onClick={openTerminal}
              className="hairline inline-flex items-center gap-2 rounded-xl bg-[rgba(56,189,248,0.04)] px-5 py-3 text-sm font-medium text-[var(--text)] transition hover:border-[var(--border-strong)] hover:bg-[rgba(56,189,248,0.08)]"
            >
              <TerminalSquare size={16} className="text-[var(--cyan)]" /> Open Terminal
            </button>
          </motion.div>
          <motion.div {...fade(0.34)} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.12em] text-[var(--steel)]">
            <span>FULL-STACK SYSTEMS</span>
            <span>FLIGHT CONTROLLERS</span>
            <span>DATA SCIENCE</span>
          </motion.div>
        </div>
        <motion.div {...(reduce ? {} : { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 }, transition: { duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } })} className="relative min-w-0">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.12),transparent_60%)]" />
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
