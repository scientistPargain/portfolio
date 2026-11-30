"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/data/portfolio";

export function ExperienceSection() {
  const reduce = useReducedMotion();
  return (
    <section id="experience" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1440px]">
        <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }}>
          <p className="section-label mb-3">04 // Lab Logs</p>
          <h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">Engineering Experience</h2>
        </motion.div>
        <div className="space-y-0">
          {experience.map((item, i) => (
            <motion.article
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="grid gap-4 border-t border-[var(--border)] py-8 md:grid-cols-[220px_1fr] md:gap-8"
            >
              <div>
                <div className="font-mono text-[11px] tracking-[0.16em] text-[var(--cyan)]">{item.period.toUpperCase()}</div>
                <div className="mt-2 text-sm text-[var(--steel)]">{item.org}</div>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight text-[var(--text)]">{item.title}</h3>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">{item.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span key={t} className="rounded-md border border-[var(--border)] px-2 py-1 font-mono text-[10px] text-[var(--muted)]">{t}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
          <div className="border-t border-[var(--border)]" />
        </div>
      </div>
    </section>
  );
}
