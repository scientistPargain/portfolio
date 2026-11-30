"use client";

import { useState } from "react";
import { Menu, X, Command } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { navLinks, profile } from "@/data/portfolio";

export function Nav({ onOpenCmd }: { onOpenCmd?: () => void }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: -16 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav className="glass hairline mx-auto flex max-w-[1440px] items-center justify-between rounded-2xl px-4 py-3 sm:px-5">
        <a href="/" className="font-mono text-sm tracking-[0.2em] text-[var(--cyan)]">
          {profile.monogram}
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-[var(--muted)] transition hover:text-[var(--text)]">
              {l.label}
            </a>
          ))}
          {onOpenCmd && (
            <button
              onClick={onOpenCmd}
              className="hairline flex items-center gap-2 rounded-lg bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
              aria-label="Open command palette"
            >
              <Command size={13} /> <span>⌘K</span>
            </button>
          )}
        </div>
        <button className="md:hidden text-[var(--muted)]" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="glass hairline mx-auto mt-2 max-w-[1440px] rounded-2xl p-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm text-[var(--muted)] hover:text-[var(--text)]">
                {l.label}
              </a>
            ))}
            {onOpenCmd && (
              <button onClick={() => { setOpen(false); onOpenCmd(); }} className="text-left font-mono text-xs text-[var(--cyan)]">
                Open Command Palette ⌘K
              </button>
            )}
          </div>
        </div>
      )}
    </motion.div>
  );
}
