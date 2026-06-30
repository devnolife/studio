"use client";

import { useEffect, useRef } from "react";

type Stat = { target: number; suffix: string; label: string };

const stats: Stat[] = [
  { target: 212, suffix: "", label: "Original repositories" },
  { target: 200, suffix: "+", label: "Projects shipped" },
  { target: 16, suffix: " mo", label: "Longest single build" },
  { target: 5, suffix: "+ yrs", label: "Building daily" },
];

export default function Stats() {
  const refs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = refs.current.filter((el): el is HTMLSpanElement => el !== null);

    const runCount = (el: HTMLSpanElement) => {
      const target = Number(el.dataset.target);
      const duration = 1500;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target).toString();
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((el) => (el.textContent = el.dataset.target ?? "0"));
      return;
    }

    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCount(entry.target as HTMLSpanElement);
            co.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );
    els.forEach((el) => co.observe(el));

    return () => co.disconnect();
  }, []);

  return (
    <div className="grid max-w-5xl grid-cols-2 gap-6 mx-auto mt-14 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="p-8 text-center bg-white border border-ink/10 rounded-2xl shadow-card reveal"
          {...(i > 0 ? { "data-delay": String(i) } : {})}
        >
          <div className="text-4xl font-black md:text-5xl font-display text-mogoBlue">
            <span
              className="count"
              data-target={stat.target}
              ref={(el) => {
                refs.current[i] = el;
              }}
            >
              0
            </span>
            {stat.suffix}
          </div>
          <p className="mt-2 text-xs font-bold tracking-wide uppercase text-ink/60">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
