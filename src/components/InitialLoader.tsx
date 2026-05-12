"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  durationMs?: number; // total time to reach 100
};

export default function InitialLoader({ durationMs = 1800 }: Props) {
  const totalTicks = 12;
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);
  const [hidden, setHidden] = useState(false);

  const steps = useMemo(() => {
    const frames = Math.max(35, Math.floor(durationMs / 28));
    const arr: number[] = [];
    for (let i = 0; i <= frames; i++) {
      const t = i / frames;
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      arr.push(Math.min(100, Math.round(eased * 100)));
    }
    return arr;
  }, [durationMs]);

  useEffect(() => {
    // lock scroll while loader is visible
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    let i = 0;
    const interval = setInterval(() => {
      setProgress(steps[i] ?? 100);
      i++;
      if (i >= steps.length) {
        clearInterval(interval);

        // hold at 100% briefly, then fade out
        setTimeout(() => setClosing(true), 250);
        setTimeout(() => setHidden(true), 550);
      }
    }, Math.max(16, Math.floor(durationMs / steps.length)));

    return () => {
      clearInterval(interval);
      document.body.style.overflow = prev;
    };
  }, [durationMs, steps]);

  if (hidden) return null;

  const filledTicks = Math.round((progress / 100) * totalTicks);

  return (
    <div
      className={[
        "fixed inset-0 z-[10000] flex items-center justify-center",
        "bg-white text-black dark:bg-black dark:text-white", // SOLID overlay
        "transition-opacity duration-300",
        closing ? "opacity-0" : "opacity-100",
      ].join(" ")}
    >
      {/* loader card */}
      <div className="w-[380px] max-w-[90vw] rounded-2xl border border-black/10 bg-white/90 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.12)] backdrop-blur-md dark:border-white/10 dark:bg-black/60 dark:shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-[11px] font-medium tracking-widest opacity-70">
            LOADER
          </div>
          <div className="flex gap-1.5 opacity-60">
            <span className="h-2 w-2 rounded-full border border-current" />
            <span className="h-2 w-2 rounded-full border border-current" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex flex-1 gap-1.5">
            {Array.from({ length: totalTicks }).map((_, idx) => {
              const active = idx < filledTicks;
              return (
                <span
                  key={idx}
                  className={[
                    "h-5 flex-1 rounded-md border",
                    active
                      ? "bg-black/70 border-black/20 dark:bg-white/70 dark:border-white/20"
                      : "bg-black/10 border-black/10 dark:bg-white/10 dark:border-white/10",
                  ].join(" ")}
                />
              );
            })}
          </div>

          <div className="w-12 text-right text-xs font-medium opacity-70 tabular-nums">
            {progress}%
          </div>
        </div>
      </div>
    </div>
  );
}
