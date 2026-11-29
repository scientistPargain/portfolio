"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { projects, type Project } from "@/data/portfolio";
import { Spotlight } from "./spotlight";
import { Nav } from "./nav";
import { Hero } from "./hero";
import { ProjectsSection } from "./projects";
import { StackSection } from "./stack";
import { ExperienceSection } from "./experience";
import { ContactSection } from "./contact";
import { CommandPalette } from "./command-palette";
import { DiagnosticOverlay } from "./diagnostic";

export function Portfolio() {
  const [filter, setFilter] = useState("all");
  const [activeTier, setActiveTier] = useState<string | null>(null);
  const [selected, setSelected] = useState<Project | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [diagnostic, setDiagnostic] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 1800);
  }, []);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  const highlighted = useMemo(() => {
    if (!activeTier) return null;
    const tier = {
      "app-cloud": ["zaikuu", "criclly", "transit"],
      data: ["drone", "ac-motor", "transit"],
      firmware: ["drone", "ac-motor", "rover", "hid", "criclly"],
      hardware: ["drone", "combat-bot", "ac-motor", "rover", "transit"],
    }[activeTier];
    return tier ? new Set(tier) : null;
  }, [activeTier]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
        setSelected(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Spotlight />
      <div className="relative z-10">
        <Nav onOpenCmd={() => setCmdOpen(true)} />
        <main>
          <Hero onOpenCmd={() => setCmdOpen(true)} />
          <ProjectsSection
            projects={filtered}
            filter={filter}
            onFilter={setFilter}
            onSelect={setSelected}
            selected={selected}
            highlighted={highlighted}
            diagnostic={diagnostic}
          />
          <StackSection activeTier={activeTier} onActiveTier={setActiveTier} />
          <ExperienceSection />
          <ContactSection onToast={showToast} />
        </main>
      </div>
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onFilter={(f) => { setFilter(f); document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }); }}
        onDiagnostic={() => setDiagnostic((d) => !d)}
        onToast={showToast}
      />
      <DiagnosticOverlay on={diagnostic} />
      {toast && (
        <div className="fixed bottom-6 right-6 z-[80] rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--cyan)] shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
