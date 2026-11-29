"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import { profile } from "@/data/portfolio";
import { copyText, cn } from "@/lib/utils";

type Action = { id: string; label: string; hint?: string; run: () => void };

export function CommandPalette({
  open,
  onClose,
  onFilter,
  onDiagnostic,
  onToast,
}: {
  open: boolean;
  onClose: () => void;
  onFilter: (f: string) => void;
  onDiagnostic: () => void;
  onToast: (msg: string) => void;
}) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions: Action[] = useMemo(
    () => [
      { id: "nav-work", label: "Go to Projects", hint: "#work", run: () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-stack", label: "Go to System Stack", hint: "#stack", run: () => document.getElementById("stack")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-exp", label: "Go to Experience", hint: "#experience", run: () => document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "nav-contact", label: "Go to Contact", hint: "#contact", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
      { id: "f-all", label: "Filter: All Projects", run: () => onFilter("all") },
      { id: "f-sw", label: "Filter: Software & Cloud", run: () => onFilter("software") },
      { id: "f-robo", label: "Filter: Robotics & Drones", run: () => onFilter("robotics") },
      { id: "f-emb", label: "Filter: Embedded & Systems", run: () => onFilter("embedded") },
      { id: "copy-email", label: "Copy Email", hint: profile.email, run: async () => { await copyText(profile.email); onToast("Email copied"); } },
      { id: "copy-github", label: "Copy GitHub Link", hint: "GitHub", run: async () => { await copyText(profile.github); onToast("GitHub link copied"); } },
      { id: "copy-linkedin", label: "Copy LinkedIn Link", hint: "LinkedIn", run: async () => { await copyText(profile.linkedin); onToast("LinkedIn link copied"); } },
      { id: "copy-resume", label: "Copy Resume Link", hint: "Resume", run: async () => { await copyText(profile.resume); onToast("Resume link copied"); } },
      { id: "diag", label: "Toggle Diagnostic Mode", hint: "telemetry/specs", run: () => { onDiagnostic(); onToast("Diagnostic mode toggled"); } },
    ],
    [onDiagnostic, onFilter, onToast],
  );

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return actions;
    return actions.filter((a) => `${a.label} ${a.hint || ""}`.toLowerCase().includes(s));
  }, [actions, q]);

  useEffect(() => {
    if (open) {
      setQ("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => { setActive(0); }, [q]);

  if (!open) return null;

  const runAction = (a: Action) => {
    a.run();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[90] px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} />
      <div className="hairline relative mx-auto max-w-xl overflow-hidden rounded-2xl bg-[var(--surface)] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <Search size={16} className="text-[var(--steel)]" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") { e.preventDefault(); setActive((i) => Math.min(i + 1, filtered.length - 1)); }
              if (e.key === "ArrowUp") { e.preventDefault(); setActive((i) => Math.max(i - 1, 0)); }
              if (e.key === "Enter" && filtered[active]) { e.preventDefault(); runAction(filtered[active]); }
              if (e.key === "Escape") onClose();
            }}
            placeholder="Navigate, filter, copy, toggle diagnostic..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--steel)]"
            aria-label="Command search"
          />
          <span className="font-mono text-[10px] text-[var(--steel)]">ESC</span>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {filtered.length === 0 && <div className="px-3 py-6 text-center text-sm text-[var(--steel)]">No commands found.</div>}
          {filtered.map((a, i) => (
            <button
              key={a.id}
              onMouseEnter={() => setActive(i)}
              onClick={() => runAction(a)}
              className={cn(
                "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition",
                i === active ? "bg-[rgba(56,189,248,0.1)] text-[var(--text)]" : "text-[var(--muted)] hover:bg-[rgba(56,189,248,0.05)]",
              )}
            >
              <span>{a.label}</span>
              {a.hint && <span className="font-mono text-[10px] text-[var(--steel)]">{a.hint}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
