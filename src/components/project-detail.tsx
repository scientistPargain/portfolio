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

function MediaItem({ item }: { item: NonNullable<Project["media"]>[number] }) {
  if (item.type === "video") {
    return (
      <div className="hairline overflow-hidden rounded-2xl bg-[var(--surface)]">
        <video controls className="w-full" preload="metadata">
          <source src={item.src} />
        </video>
        {item.caption && <p className="px-4 py-3 text-xs leading-relaxed text-[var(--muted)]">{item.caption}</p>}
      </div>
    );
  }
  if (item.type === "embed") {
    return (
      <div className="hairline overflow-hidden rounded-2xl bg-[var(--surface)]">
        <div className="aspect-video w-full overflow-hidden bg-black/30">
          <iframe src={item.src} title={item.alt} className="h-[125%] w-[125%] origin-top-left scale-[0.8]" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen loading="lazy" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs text-[var(--muted)]">
          <span>{item.caption || item.alt}</span>
          <a href={item.src} target="_blank" rel="noreferrer" className="font-mono text-[11px] text-[var(--cyan)] hover:underline">Open link</a>
        </div>
      </div>
    );
  }
  return (
    <div className="hairline overflow-hidden rounded-2xl bg-[var(--surface)]">
      <img src={item.src} alt={item.alt} loading="lazy" className="w-full object-cover" />
      {item.caption && <p className="px-4 py-3 text-xs leading-relaxed text-[var(--muted)]">{item.caption}</p>}
    </div>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const idx = projects.findIndex((p) => p.id === project.id);
  const next = projects[(idx + 1) % projects.length];
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const links = project.links ?? [
    ...(project.live ? [{ label: "Live", url: project.live }] : []),
    ...(project.github ? [{ label: "GitHub", url: project.github }] : []),
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <Spotlight />
      <Nav />
      <main className="relative z-10 px-4 pt-28 pb-20 sm:px-6 sm:pt-32">
        <div className="mx-auto max-w-[1440px]">
          <Reveal>
            <Link href="/#work" className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] transition hover:text-[var(--cyan)]">
              <ArrowLeft size={14} /> Back to projects
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <Reveal delay={0.05}>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <p className="section-label">{project.categoryLabel}</p>
                {project.status && <span className="rounded-full border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.08)] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[var(--emerald)]">{project.status.toUpperCase()}</span>}
              </div>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{project.title}</h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">{project.overview}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <span key={t} className="rounded-md border border-[var(--border)] bg-[rgba(56,189,248,0.03)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">{t}</span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {links.map((l) => (
                  <a key={l.url + l.label} href={l.url} target="_blank" rel="noreferrer" className="hairline inline-flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                    <ExternalLink size={15} /> {l.label}
                  </a>
                ))}
              </div>
              {(project.role || project.platforms) && (
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.role && <div className="hairline rounded-xl bg-[rgba(5,7,10,0.35)] p-4"><div className="font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">ROLE</div><div className="mt-1 text-sm text-[var(--text)]">{project.role}</div></div>}
                  {project.platforms && <div className="hairline rounded-xl bg-[rgba(5,7,10,0.35)] p-4"><div className="font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">PLATFORMS</div><div className="mt-1 text-sm text-[var(--text)]">{project.platforms.join(" • ")}</div></div>}
                </div>
              )}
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

          {project.originStory && (
            <Reveal className="mt-10 hairline rounded-2xl bg-[var(--surface)] p-6 sm:p-8">
              <h2 className="mb-5 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">THE STORY BEHIND THE PROJECT</h2>
              <div className="space-y-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {project.originStory.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </Reveal>
          )}

          {project.highlights && (
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {project.highlights.map((h, i) => (
                <Reveal key={h.label} delay={i * 0.05} className="hairline rounded-2xl bg-[var(--surface)] p-5">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">{h.label.toUpperCase()}</div>
                  <div className="mt-2 text-xl font-semibold text-[var(--text)]">{h.value}</div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{h.detail}</p>
                </Reveal>
              ))}
            </div>
          )}

          {project.featureGroups && (
            <Reveal className="mt-6">
              <h2 className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">KEY CAPABILITIES</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {project.featureGroups.map((f) => (
                  <div key={f.title} className="hairline rounded-2xl bg-[var(--surface)] p-5">
                    <h3 className="text-sm font-semibold text-[var(--text)]">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{f.description}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {project.media && (
            <Reveal className="mt-6">
              <h2 className="mb-4 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">MEDIA / ARTIFACTS</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {project.media.map((m, i) => <MediaItem key={m.src + i} item={m} />)}
              </div>
            </Reveal>
          )}

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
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
