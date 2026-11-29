"use client";

import { useRef, useState } from "react";
import { terminalCommands } from "@/data/portfolio";
import { cn } from "@/lib/utils";

type Line = { kind: "cmd" | "out"; text: string };

const presets = ["whoami", "projects", "hardware", "stack", "contact"];

export function Terminal() {
  const [lines, setLines] = useState<Line[]>([
    { kind: "out", text: "System Inspector ready. Type 'help' or pick a command." },
  ]);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setLines([{ kind: "out", text: "Console cleared." }]);
      setValue("");
      return;
    }
    const out = terminalCommands[cmd] ?? `Unknown command: ${cmd}. Try 'help'.`;
    setLines((prev) => {
      const next: Line[] = [...prev, { kind: "cmd", text: cmd }, { kind: "out", text: out }];
      return next.slice(-12);
    });
    setValue("");
  };

  return (
    <div className="hairline rounded-2xl bg-[var(--surface)]/90 p-4 sm:p-5 shadow-[0_0_0_1px_rgba(56,189,248,0.04)]">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--emerald)] shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--muted)]">SYSTEM INSPECTOR</span>
        </div>
        <span className="font-mono text-[11px] text-[var(--steel)]">~/deepanshu</span>
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p}
            onClick={() => run(p)}
            className="rounded-md border border-[var(--border)] bg-[rgba(56,189,248,0.04)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--cyan)]"
          >
            {p}
          </button>
        ))}
      </div>
      <div role="log" aria-live="polite" className="mb-4 min-h-[180px] space-y-2 font-mono text-xs leading-relaxed sm:min-h-[220px]">
        {lines.map((l, i) => (
          <div key={i} className={cn(l.kind === "cmd" ? "text-[var(--cyan)]" : "text-[var(--muted)]")}>
            {l.kind === "cmd" ? <span className="text-[var(--steel)]">$ </span> : <span className="text-[var(--emerald)]">› </span>}
            {l.text}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
        className="flex items-center gap-2 border-t border-[var(--border)] pt-3 font-mono text-xs"
      >
        <span className="text-[var(--cyan)]">$</span>
        <input
          id="terminal-input"
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Terminal command"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          className="w-full bg-transparent text-[var(--text)] placeholder:text-[var(--steel)] outline-none"
          placeholder="type a command..."
        />
      </form>
    </div>
  );
}
