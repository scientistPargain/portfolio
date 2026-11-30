"use client";

import { motion, useReducedMotion } from "framer-motion";
import { stackTiers } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function StackSection({
  activeTier,
  onActiveTier,
}: {
  activeTier: string | null;
  onActiveTier: (id: string | null) => void;
}) {
  const reduce = useReducedMotion();
  return (
    <section id="stack" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1440px]">
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }} className="mb-10">
          <p className="section-label mb-3">03 // Layered Architecture</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">System Stack</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Four layers, from application interfaces down to hardware and infrastructure. Select a layer to highlight related projects.
          </p>
        </motion.div>
        <div className="space-y-3">
          {stackTiers.map((tier, idx) => {
            const active = activeTier === tier.id;
            return (
              <motion.button
                key={tier.id}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                onClick={() => onActiveTier(active ? null : tier.id)}
                onMouseEnter={() => onActiveTier(tier.id)}
                onMouseLeave={() => onActiveTier(null)}
                className={cn(
                  "hairline w-full rounded-2xl bg-[var(--surface)] p-5 text-left transition duration-300 sm:p-6",
                  active ? "border-[var(--border-strong)] bg-[rgba(56,189,248,0.06)] shadow-[0_0_0_1px_rgba(56,189,248,0.1)]" : "hover:border-[rgba(56,189,248,0.22)]",
                )}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
                  <div className="lg:w-64 shrink-0">
                    <div className="font-mono text-xs tracking-[0.16em] text-[var(--cyan)]">{tier.label}</div>
                    <div className="mt-2 font-mono text-[11px] text-[var(--steel)]">
                      {active ? "HIGHLIGHTING RELATED PROJECTS" : "HOVER / CLICK TO MAP PROJECTS"}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {tier.items.map((item) => (
                      <span
                        key={item}
                        className={cn(
                          "rounded-md border px-2.5 py-1.5 font-mono text-[11px] transition",
                          active ? "border-[rgba(56,189,248,0.28)] text-[var(--text)]" : "border-[var(--border)] text-[var(--muted)]",
                        )}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 h-px w-full bg-gradient-to-r from-[rgba(56,189,248,0.22)] via-[rgba(56,189,248,0.06)] to-transparent" style={{ opacity: 1 - idx * 0.15 }} />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
