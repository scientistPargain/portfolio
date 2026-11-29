"use client";

import { useEffect, useState } from "react";

export function DiagnosticOverlay({ on }: { on: boolean }) {
  const [fps, setFps] = useState(0);
  const [vp, setVp] = useState("");

  useEffect(() => {
    if (!on) return;
    let frame = 0;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      frame++;
      if (now - last >= 500) {
        setFps(Math.round((frame * 1000) / (now - last)));
        frame = 0;
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const onResize = () => setVp(`${window.innerWidth}×${window.innerHeight}`);
    onResize();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div className="fixed bottom-4 left-4 z-[80] rounded-lg border border-[rgba(16,185,129,0.35)] bg-[rgba(11,15,23,0.92)] px-3 py-2 font-mono text-[10px] text-[var(--emerald)] shadow-lg backdrop-blur">
      <div>DIAGNOSTIC MODE: ON</div>
      <div className="text-[var(--muted)]">FPS: <span className="text-[var(--emerald)]">{fps}</span></div>
      <div className="text-[var(--muted)]">VIEWPORT: <span className="text-[var(--emerald)]">{vp}</span></div>
    </div>
  );
}
