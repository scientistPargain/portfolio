"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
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
            <div className="mt-6 flex flex-wrap gap-3">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="hairline inline-flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10Z"/></svg>
                  GitHub
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="hairline inline-flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                  <ExternalLink size={16} /> Live
                </a>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.12} className="space-y-4">
            <div className="hairline overflow-hidden rounded-2xl bg-[var(--surface)]">
              <img src={project.image} alt={project.title} loading="lazy" className="h-56 w-full object-cover sm:h-64" />
            </div>
            <div className="hairline rounded-2xl bg-[var(--surface)] p-4 sm:p-5">
              <div className="mb-3 font-mono text-[10px] tracking-[0.16em] text-[var(--steel)]">SYSTEM DIAGRAM</div>
              <div className="rounded-xl border border-[rgba(56,189,248,0.08)] bg-[rgba(5,7,10,0.45)] p-3">
                <ProjectDiagram type={project.diagram} />
              </div>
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
