"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { projects, type Project } from "@/data/portfolio";
import { ProjectDiagram } from "./project-diagram";
import { Nav } from "./nav";
import { Spotlight } from "./spotlight";

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
    >
      {children}
    </motion.div>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.id === project.id);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Spotlight />
      <Nav />
      <main className="relative z-10 px-4 pt-28 pb-20 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-6xl">
        <Reveal>
          <Link href="/#work" className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] transition hover:text-[var(--cyan)]">
            <ArrowLeft size={14} /> Back to projects
          </Link>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <Reveal delay={0.05}>
            <p className="section-label mb-3">{project.categoryLabel}</p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{project.title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{project.overview}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span key={t} className="rounded-md border border-[var(--border)] bg-[rgba(56,189,248,0.03)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">{t}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12} className="hairline rounded-2xl bg-[var(--surface)] p-4 sm:p-5">
            <div className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[var(--steel)]">SYSTEM DIAGRAM</div>
            <div className="rounded-xl border border-[rgba(56,189,248,0.08)] bg-[rgba(5,7,10,0.45)] p-3">
              <ProjectDiagram type={project.diagram} />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal className="hairline rounded-2xl bg-[var(--surface)] p-6">
            <h2 className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">ARCHITECTURE / FLOW</h2>
            <ul className="space-y-4">
              {project.architecture.map((a, i) => (
                <li key={i} className="flex gap-4 text-sm leading-relaxed text-[var(--muted)]">
                  <span className="font-mono text-[11px] text-[var(--steel)]">0{i + 1}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="hairline rounded-2xl bg-[var(--surface)] p-6">
            <h2 className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">ENGINEERING CHALLENGES</h2>
            <ul className="space-y-3">
              {project.challenges.map((c, i) => (
                <li key={i} className="text-sm leading-relaxed text-[var(--muted)] before:mr-2 before:text-[var(--emerald)] before:content-['▸']">{c}</li>
              ))}
            </ul>
            <h2 className="mt-8 mb-4 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">STACK</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">{s}</span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6 hairline rounded-2xl bg-[var(--surface)] p-6">
          <h2 className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">HARDWARE / SYSTEM SPECS</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.specs.map((s) => (
              <div key={s.label} className="rounded-lg border border-[var(--border)] bg-[rgba(5,7,10,0.35)] p-4">
                <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">{s.label.toUpperCase()}</div>
                <div className="mt-1 text-sm text-[var(--text)]">{s.value}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2">
          <Link href={`/projects/${prev.id}`} className="hairline group rounded-2xl bg-[var(--surface)] p-5 transition hover:border-[var(--border-strong)]">
            <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">PREVIOUS</div>
            <div className="mt-2 flex items-center justify-between gap-4 text-sm font-medium text-[var(--text)]">
              <span>{prev.title}</span><ArrowLeft size={16} className="text-[var(--steel)] group-hover:text-[var(--cyan)]" />
            </div>
          </Link>
          <Link href={`/projects/${next.id}`} className="hairline group rounded-2xl bg-[var(--surface)] p-5 transition hover:border-[var(--border-strong)]">
            <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">NEXT</div>
            <div className="mt-2 flex items-center justify-between gap-4 text-sm font-medium text-[var(--text)]">
              <span>{next.title}</span><ArrowUpRight size={16} className="text-[var(--steel)] group-hover:text-[var(--cyan)]" />
            </div>
          </Link>
        </Reveal>
        </div>
      </main>
    </div>
  );
}
