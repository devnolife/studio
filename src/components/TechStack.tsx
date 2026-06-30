"use client";

import { useState } from "react";

type Tech = { name: string; short: string; bg: string; fg: string };

const CATEGORIES: Record<string, Tech[]> = {
  Web: [
    { name: "TypeScript", short: "TS", bg: "#3178C6", fg: "#ffffff" },
    { name: "JavaScript", short: "JS", bg: "#F7DF1E", fg: "#000000" },
    { name: "React", short: "Re", bg: "#61DAFB", fg: "#000000" },
    { name: "Next.js", short: "N", bg: "#000000", fg: "#ffffff" },
    { name: "Tailwind", short: "TW", bg: "#06B6D4", fg: "#ffffff" },
  ],
  "AI & NLP": [
    { name: "Python", short: "Py", bg: "#3776AB", fg: "#FFD43B" },
    { name: "IndoBERT", short: "IB", bg: "#1E88E5", fg: "#ffffff" },
    { name: "mT5", short: "mT5", bg: "#4285F4", fg: "#ffffff" },
    { name: "OpenCV", short: "CV", bg: "#5C3EE8", fg: "#ffffff" },
    { name: "LLM APIs", short: "AI", bg: "#10A37F", fg: "#ffffff" },
  ],
  Mobile: [
    { name: "React Native", short: "RN", bg: "#61DAFB", fg: "#000000" },
    { name: "Expo", short: "EX", bg: "#000000", fg: "#ffffff" },
    { name: "NativeWind", short: "NW", bg: "#06B6D4", fg: "#ffffff" },
    { name: "Android", short: "An", bg: "#3DDC84", fg: "#000000" },
    { name: "Kotlin", short: "Kt", bg: "#7F52FF", fg: "#ffffff" },
  ],
  Backend: [
    { name: "Node.js", short: "No", bg: "#5FA04E", fg: "#ffffff" },
    { name: "NestJS", short: "Ne", bg: "#E0234E", fg: "#ffffff" },
    { name: "Express", short: "Ex", bg: "#111827", fg: "#ffffff" },
    { name: "Prisma", short: "Pr", bg: "#2D3748", fg: "#ffffff" },
    { name: "Go", short: "Go", bg: "#00ADD8", fg: "#ffffff" },
  ],
  Database: [
    { name: "PostgreSQL", short: "PG", bg: "#4169E1", fg: "#ffffff" },
    { name: "Prisma", short: "Pr", bg: "#2D3748", fg: "#ffffff" },
    { name: "Redis", short: "Rd", bg: "#DC382D", fg: "#ffffff" },
    { name: "MongoDB", short: "Mo", bg: "#47A248", fg: "#ffffff" },
    { name: "Qdrant", short: "Qd", bg: "#DC244C", fg: "#ffffff" },
  ],
};

const TABS = Object.keys(CATEGORIES);

export default function TechStack() {
  const [active, setActive] = useState<string>("Web");
  const tiles = CATEGORIES[active];

  return (
    <div className="mt-24">
      <div className="text-center">
        <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoBlue reveal">
          {"// the stack"}
        </p>
        <h3 className="text-2xl font-black reveal font-display md:text-3xl">Engineering expertise</h3>
      </div>

      {/* Tabs */}
      <div
        className="flex flex-wrap justify-center gap-2.5 mt-8 mb-12 text-[10px] font-bold uppercase tracking-[0.2em] reveal"
        data-delay="1"
        role="tablist"
        aria-label="Technology categories"
      >
        {TABS.map((tab) => {
          const isActive = tab === active;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              {...{ "aria-selected": isActive }}
              onClick={() => setActive(tab)}
              className={`px-4 py-2 rounded-full transition-colors ${isActive ? "bg-mogoBlue text-white" : "text-ink/55 hover:text-ink hover:bg-ink/[0.06]"
                }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Tech tiles */}
      <div
        className="grid max-w-4xl grid-cols-2 gap-4 mx-auto sm:grid-cols-3 lg:grid-cols-5"
        role="tabpanel"
      >
        {tiles.map((t) => (
          <div
            key={t.name}
            className="flex flex-col items-center p-6 transition-colors bg-white border rounded-2xl border-ink/10 hover:border-mogoBlue/40 reveal is-visible"
          >
            <svg viewBox="0 0 256 256" className="w-11 h-11" aria-hidden="true">
              <rect width="256" height="256" rx="40" fill={t.bg} />
              <text
                x="128"
                y="128"
                dominantBaseline="central"
                textAnchor="middle"
                fontFamily="var(--font-display), Arial, sans-serif"
                fontWeight="800"
                fontSize={t.short.length > 2 ? 96 : 120}
                fill={t.fg}
              >
                {t.short}
              </text>
            </svg>
            <span className="mt-3 text-xs font-bold tracking-widest uppercase text-ink">
              {t.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
