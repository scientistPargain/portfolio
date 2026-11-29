"use client";

import { useEffect, useRef, useState } from "react";
import { X, ArrowUpRight } from "lucide-react";
import { projectFilters, type Project } from "@/data/portfolio";
import { ProjectDiagram } from "./project-diagram";
import { cn } from "@/lib/utils";

function DiagnosticTag({ label }: { label: string }) {
  return <span className="rounded bg-[rgba(56,189,248,0.12)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--cyan)]">{label}</span>;
}

function Card({
  project,
  onSelect,
  dimmed,
  diagnostic,
}: {
  project: Project;
  onSelect: () => void;
  dimmed: boolean;
  diagnostic: boolean;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [dims, setDims] = useState("");
  useEffect(() => {
    if (!diagnostic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    setDims(`${Math.round(r.width)}×${Math.round(r.height)}`);
  }, [diagnostic]);

  return (
    <button
      ref={ref}
      onClick={onSelect}
      className={cn(
        "group hairline relative flex w-full flex-col overflow-hidden rounded-2xl bg-[var(--surface)] p-5 text-left transition duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_0_0_1px_rgba(56,189,248,0.12),0_20px_50px_rgba(0,0,0,0.35)]",
        project.featured ? "md:col-span-2 lg:col-span-1 xl:col-span-1" : "",
        project.size === "large" ? "lg:col-span-2" : "",
        dimmed && "opacity-35 saturate-0",
      )}
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">
            <span className="text-[var(--cyan)]">{project.categoryLabel.toUpperCase()}</span>
            {project.featured && <span className="text-[var(--emerald)]">FLAGSHIP</span>}
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-[var(--text)] sm:text-xl">{project.title}</h3>
        </div>
        <ArrowUpRight size={18} className="mt-1 shrink-0 text-[var(--steel)] transition group-hover:text-[var(--cyan)]" />
      </div>
      <div className="mb-4 rounded-xl border border-[rgba(56,189,248,0.08)] bg-[rgba(5,7,10,0.45)] p-2">
        <ProjectDiagram type={project.diagram} />
      </div>
      <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{project.short}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="rounded-md border border-[var(--border)] bg-[rgba(56,189,248,0.03)] px-2 py-1 font-mono text-[10px] text-[var(--muted)]">
            {t}
          </span>
        ))}
      </div>
      {diagnostic && (
        <div className="absolute top-3 right-3 flex gap-1">
          <DiagnosticTag label={dims || "…"} />
          <DiagnosticTag label={project.id} />
        </div>
      )}
    </button>
  );
}

function Drawer({ project, onClose, diagnostic }: { project: Project; onClose: () => void; diagnostic: boolean }) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, []);

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={project.title}>
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} />
      <aside className="absolute top-0 right-0 h-full w-full max-w-2xl overflow-y-auto border-l border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="section-label mb-2">{project.categoryLabel}</p>
            <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{project.title}</h3>
          </div>
          <button onClick={onClose} className="hairline rounded-lg p-2 text-[var(--muted)] hover:text-[var(--text)]" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="mb-6 rounded-xl border border-[rgba(56,189,248,0.08)] bg-[rgba(5,7,10,0.45)] p-3">
          <ProjectDiagram type={project.diagram} />
        </div>
        <p className="mb-6 text-sm leading-relaxed text-[var(--muted)] sm:text-base">{project.overview}</p>

        <div className="space-y-6">
          <div>
            <h4 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">ARCHITECTURE / FLOW</h4>
            <ul className="space-y-2">
              {project.architecture.map((a, i) => (
                <li key={i} className="flex gap-3 text-sm text-[var(--muted)]">
                  <span className="font-mono text-[11px] text-[var(--steel)]">0{i + 1}</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">STACK</h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="rounded-md border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]">{s}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">ENGINEERING CHALLENGES</h4>
            <ul className="space-y-2">
              {project.challenges.map((c, i) => (
                <li key={i} className="text-sm leading-relaxed text-[var(--muted)] before:mr-2 before:text-[var(--emerald)] before:content-['▸']">{c}</li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">SPECS</h4>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {project.specs.map((s) => (
                <div key={s.label} className="hairline rounded-lg bg-[rgba(5,7,10,0.35)] p-3">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--steel)]">{s.label.toUpperCase()}</div>
                  <div className="mt-1 text-sm text-[var(--text)]">{s.value}</div>
                </div>
              ))}
            </div>
            {diagnostic && (
              <div className="mt-3 flex flex-wrap gap-2">
                {project.specs.map((s) => <DiagnosticTag key={s.label} label={`${s.label}:${s.value}`} />)}
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}

export function ProjectsSection({
  projects,
  filter,
  onFilter,
  onSelect,
  selected,
  highlighted,
  diagnostic,
}: {
  projects: Project[];
  filter: string;
  onFilter: (f: string) => void;
  onSelect: (p: Project | null) => void;
  selected: Project | null;
  highlighted: Set<string> | null;
  diagnostic: boolean;
}) {
  return (
    <section id="work" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-label mb-3">02 // Dual-Core Matrix</p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Project Systems</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Software, robotics, and embedded builds—filter by domain or open a card for architecture details.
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
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <Card
              key={p.id}
              project={p}
              onSelect={() => onSelect(p)}
              dimmed={highlighted ? !highlighted.has(p.id) : false}
              diagnostic={diagnostic}
            />
          ))}
        </div>
      </div>
      {selected && <Drawer project={selected} onClose={() => onSelect(null)} diagnostic={diagnostic} />}
    </section>
  );
}
