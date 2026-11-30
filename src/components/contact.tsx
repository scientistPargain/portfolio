"use client";

import { useState, type SVGProps } from "react";
import { Copy, FileText, Send } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { copyText } from "@/lib/utils";

function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10Z" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM6.814 20.452H3.86V9h2.954v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function ContactSection({ onToast }: { onToast: (msg: string) => void }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const reduce = useReducedMotion();

  const onCopy = async () => {
    await copyText(profile.email);
    onToast("Email copied to clipboard");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "visitor"}`);
    const body = encodeURIComponent(`From: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onToast("Opening mail client...");
  };

  const fade = (delay: number) => reduce ? {} : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.55, delay } };

  return (
    <section id="contact" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1fr_1fr]">
        <motion.div {...fade(0)} className="min-w-0">
          <p className="section-label mb-3">05 // Uplink</p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Let&apos;s build something precise.</h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            Open to full-stack, embedded, robotics, and data-driven engineering work. Reach out for collaborations, roles, or technical builds.
          </p>
          <div className="mt-8 space-y-3">
            <div className="hairline flex items-center justify-between rounded-xl bg-[var(--surface)] p-4">
              <div>
                <div className="font-mono text-[10px] tracking-[0.16em] text-[var(--steel)]">EMAIL</div>
                <div className="mt-1 break-all text-sm text-[var(--text)]">{profile.email}</div>
              </div>
              <button onClick={onCopy} className="hairline inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--cyan)]">
                <Copy size={14} /> Copy
              </button>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer" className="hairline inline-flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                <GitHubIcon className="h-4 w-4" /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hairline inline-flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                <LinkedInIcon className="h-4 w-4" /> LinkedIn
              </a>
              <a href={profile.resume} className="hairline inline-flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-3 text-sm text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                <FileText size={16} /> Resume
              </a>
            </div>
          </div>
        </motion.div>
        <motion.form {...fade(0.1)} onSubmit={onSubmit} className="hairline min-w-0 rounded-2xl bg-[var(--surface)] p-5 sm:p-6">
          <div className="grid gap-4">
            <label className="grid gap-2">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--steel)]">NAME</span>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-lg border border-[var(--border)] bg-[rgba(5,7,10,0.35)] px-3 py-2.5 text-sm outline-none focus:border-[var(--border-strong)]" />
            </label>
            <label className="grid gap-2">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--steel)]">EMAIL</span>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="rounded-lg border border-[var(--border)] bg-[rgba(5,7,10,0.35)] px-3 py-2.5 text-sm outline-none focus:border-[var(--border-strong)]" />
            </label>
            <label className="grid gap-2">
              <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--steel)]">MESSAGE</span>
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-lg border border-[var(--border)] bg-[rgba(5,7,10,0.35)] px-3 py-2.5 text-sm outline-none focus:border-[var(--border-strong)] resize-none" />
            </label>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--cobalt)] px-5 py-3 text-sm font-medium text-white hover:bg-[#1d4ed8] transition">
              <Send size={15} /> Send Message
            </button>
          </div>
        </motion.form>
      </div>
      <footer className="mx-auto mt-16 flex max-w-[1440px] flex-col gap-3 border-t border-[var(--border)] pt-6 font-mono text-[11px] text-[var(--steel)] sm:flex-row sm:items-center sm:justify-between">
        <span>{profile.monogram} — {profile.name}</span>
        <span>Built with precision. © {new Date().getFullYear()}</span>
      </footer>
    </section>
  );
}
