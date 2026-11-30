"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { projectFilters, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function DiagnosticTag({ label }: { label: string }) {
  return <span className="rounded bg-[rgba(56,189,248,0.12)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--cyan)]">{label}</span>;
}

function Card({
  project,
  dimmed,
  diagnostic,
  index,
}: {
  project: Project;
  dimmed: boolean;
  diagnostic: boolean;
  index: number;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [dims, setDims] = useState("");
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!diagnostic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setDims(`${Math.round(r.width)}×${Math.round(r.height)}`);
  }, [diagnostic]);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: reduce ? 0 : index * 0.05, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className={cn(project.size === "large" ? "lg:col-span-2" : "")}
    >
      <Link
        ref={ref}
        href={`/projects/${project.id}`}
        className={cn(
          "group hairline relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-[var(--surface)] p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12),0_20px_50px_rgba(0,0,0,0.35)]",
          dimmed && "opacity-35 saturate-0",
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">
              <span className="text-[var(--cyan)]">{project.categoryLabel.toUpperCase()}</span>
              {project.featured && <span className="text-[var(--emerald)]">FLAGSHIP</span>}
              {project.status && <span className="text-[var(--emerald)]">{project.status.toUpperCase()}</span>}
            </div>
            <h3 className="text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl">{project.title}</h3>
          </div>
          <ArrowUpRight size={18} className="mt-1 shrink-0 text-[var(--steel)] transition group-hover:text-[var(--cyan)]" />
        </div>
        <div className="mb-4 overflow-hidden rounded-xl border border-[rgba(56,189,248,0.08)] bg-[rgba(5,7,10,0.45)]">
          <img src={project.image} alt={project.title} loading="lazy" className="h-40 w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100 sm:h-44" />
        </div>
        <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{project.short}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2">
          {project.tags.map((t) => (
            <span key={t} className="rounded-md border border-[var(--border)] bg-[rgba(56,189,248,0.03)] px-2 py-1 font-mono text-[10px] text-[var(--muted)]">
              {t}
            </span>
          ))}
          <div className="ml-auto flex gap-2">
            {project.github && (
              <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(project.github, "_blank", "noopener,noreferrer"); }} className="rounded-md border border-[var(--border)] px-2 py-1 font-mono text-[10px] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--cyan)]">GitHub</button>
            )}
            {project.live && (
              <button type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(project.live, "_blank", "noopener,noreferrer"); }} className="rounded-md border border-[var(--border)] px-2 py-1 font-mono text-[10px] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--cyan)]">Live</button>
            )}
          </div>
        </div>
        {diagnostic && (
          <div className="absolute top-3 right-3 flex gap-1">
            <DiagnosticTag label={dims || "…"} />
            <DiagnosticTag label={project.id} />
          </div>
        )}
      </Link>
    </motion.div>
  );
}

export function ProjectsSection({
  projects,
  filter,
  onFilter,
  highlighted,
  diagnostic,
}: {
  projects: Project[];
  filter: string;
  onFilter: (f: string) => void;
  highlighted: Set<string> | null;
  diagnostic: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <section id="work" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="section-label mb-3">02 // Dual-Core Matrix</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Project Systems</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Software, robotics, and embedded builds—filter by domain or open a project for full architecture depth.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {projectFilters.map((f) => (
              <button
                key={f.id}
                onClick={() => onFilter(f.id)}
                className={cn(
                  "rounded-lg border px-3 py-2 font-mono text-[11px] tracking-[0.08em] transition",
                  filter === f.id
                    ? "border-[var(--border-strong)] bg-[rgba(56,189,248,0.1)] text-[var(--cyan)]"
                    : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Card
              key={p.id}
              project={p}
              index={i}
              dimmed={highlighted ? !highlighted.has(p.id) : false}
              diagnostic={diagnostic}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
