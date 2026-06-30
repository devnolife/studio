// Static snapshot of devnolife's GitHub — latest repos + career timeline.
// Intentionally NOT fetched live: rendering does zero network I/O, so the dev
// server and production build never block on GitHub being slow, rate-limited,
// or offline. Update these arrays by hand when you want to refresh the data.

export type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
  pushedAt: string;
};

// The latest repositories, newest first.
const RECENT_REPOS: Repo[] = [
  {
    name: "capstone",
    description:
      "Capstone project management platform for informatics students — submission, review, and grading.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/capstone",
    pushedAt: "2026-06-29T00:00:00Z",
  },
  {
    name: "tajwid",
    description: "Web platform for assessing students' Qur'an recitation (tajwid) with scoring.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/tajwid",
    pushedAt: "2026-06-29T00:00:00Z",
  },
  {
    name: "llm-wizard-research",
    description:
      "Neuro-symbolic agentic system that detects synthesis gaps in scientific literature.",
    language: "Python",
    stars: 1,
    url: "https://github.com/devnolife/llm-wizard-research",
    pushedAt: "2026-06-28T00:00:00Z",
  },
  {
    name: "metito-id",
    description: "Heavy-equipment e-commerce storefront built with Next.js.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/metito-id",
    pushedAt: "2026-06-22T00:00:00Z",
  },
  {
    name: "karirku",
    description: "AI career copilot for the Indonesian job market — assess, plan, and apply.",
    language: "TypeScript",
    stars: 0,
    url: "https://github.com/devnolife/karirku",
    pushedAt: "2026-06-20T00:00:00Z",
  },
  {
    name: "magic-ide",
    description:
      "Browser-based Python learning IDE with a Monaco editor and animated visualizations.",
    language: "TypeScript",
    stars: 1,
    url: "https://github.com/devnolife/magic-ide",
    pushedAt: "2026-03-31T00:00:00Z",
  },
];

export function getRecentRepos(limit = 6): Repo[] {
  return RECENT_REPOS.slice(0, limit);
}

// ----------------------------------------------------------------------------
// Work experience ("Experience") — resume/CV style. Each entry's period spans
// from the first commit to the latest commit on GitHub, and the duration is
// derived from those years (the journey starts in 2021). Static snapshot —
// edit the list below by hand to refresh.
// ----------------------------------------------------------------------------

export type WorkEntry = {
  project: string;
  role: string;
  period: string; // e.g. "2021 – Present"
  duration: string; // e.g. "5 yrs"
  stack: string[];
  blurb: string;
  href?: string;
  linkLabel?: string; // e.g. "Google Play", "Live", "GitHub"
  links?: { href: string; label: string }[]; // multiple links (e.g. both app stores)
  live?: boolean; // ongoing / in production
};

const EXPERIENCE: WorkEntry[] = [
  {
    project: "Saku Sultan",
    role: "Full-Stack & Mobile Engineer",
    period: "2021 – Present",
    duration: "5 yrs",
    stack: ["React Native", "Expo", "NestJS", "Go", "Next.js"],
    blurb:
      "Digital e-wallet shipped to both Google Play and the App Store — 10K+ installs and 4.7★. Built the mobile app, the NestJS→Go backend, and the admin dashboard.",
    links: [
      {
        href: "https://play.google.com/store/apps/details?id=com.saku_sultan",
        label: "Google Play",
      },
      { href: "https://apps.apple.com/id/app/saku-sultan/id6444094885", label: "App Store" },
    ],
    live: true,
  },
  {
    project: "SINTEKMu",
    role: "Full-Stack Engineer",
    period: "2025 – Present",
    duration: "1 yr+",
    stack: ["Next.js", "TypeScript", "Prisma", "RBAC"],
    blurb:
      "Integrated faculty information system with six roles, running in production — 580+ commits and counting.",
    href: "https://simtekmu.teknik.unismuh.ac.id",
    linkLabel: "Live",
    live: true,
  },
  {
    project: "Turnitin Plagiarism Platform",
    role: "Full-Stack Engineer",
    period: "2023 – Present",
    duration: "3 yrs",
    stack: ["Next.js", "Node.js", "Python", "OCR"],
    blurb:
      "Plagiarism-detection platform with OCR and semantic similarity, plus a Next.js review dashboard.",
    href: "https://github.com/devnolife/turnitin",
    linkLabel: "GitHub",
    live: true,
  },
  {
    project: "PemiluDigital E-Voting",
    role: "Backend & Full-Stack Engineer",
    period: "2023 – 2024",
    duration: "1 yr",
    stack: ["TypeScript", "Node.js", "Real-time"],
    blurb:
      "End-to-end e-voting platform with real-time tallying, role-based access, and a full audit trail — our largest codebase.",
  },
  {
    project: "LPKA Management System",
    role: "Full-Stack Engineer",
    period: "2025 – 2026",
    duration: "1 yr · 135 commits",
    stack: ["Next.js", "TypeScript", "Prisma", "RBAC"],
    blurb:
      "Management platform for a juvenile development institution (LPKA) — role-based access across residents, staff, activities, and reporting. 135 commits over a year.",
  },
  {
    project: "SaaS GuruPintar",
    role: "Full-Stack Engineer",
    period: "2025 – Present",
    duration: "1 yr+",
    stack: ["Next.js", "TypeScript", "Multi-tenant", "AI"],
    blurb:
      "Multi-tenant AI platform that helps Indonesian teachers generate lesson plans, syllabi, and materials.",
    live: true,
  },
  {
    project: "WhatsApp API Service",
    role: "Backend Engineer",
    period: "2024 – 2025",
    duration: "1 yr",
    stack: ["Node.js", "Express", "Messaging"],
    blurb:
      "Reusable WhatsApp gateway for OTP delivery, notifications, and bots — wired into multiple products in production.",
    href: "https://github.com/devnolife/whatsapp-api",
    linkLabel: "GitHub",
  },
  {
    project: "APRO Makassar",
    role: "Full-Stack Engineer",
    period: "2025 – Present",
    duration: "1 yr",
    stack: ["Next.js", "TypeScript"],
    blurb: "Form & approval platform for the Makassar area — designed and built end to end.",
    live: true,
  },
  {
    project: "ARDEV Institute",
    role: "Full-Stack Engineer",
    period: "2025 – Present",
    duration: "1 yr",
    stack: ["Next.js", "TypeScript"],
    blurb: "Education-institute web platform built with Next.js and TypeScript.",
    live: true,
  },
  {
    project: "Studio Revisi",
    role: "Full-Stack Engineer",
    period: "2025 – Present",
    duration: "1 yr",
    stack: ["Next.js", "TypeScript"],
    blurb: "Creative studio platform managing the design-and-revision workflow.",
    live: true,
  },
  {
    project: "Magic IDE",
    role: "Creator · Full-Stack Engineer",
    period: "2025 – 2026",
    duration: "8 mo · 58 commits",
    stack: ["Next.js", "TypeScript", "Monaco"],
    blurb:
      "Browser-based Python learning IDE with a Monaco editor and animated visualizations that show how code runs, step by step.",
    href: "https://github.com/devnolife/magic-ide",
    linkLabel: "GitHub",
  },
  {
    project: "CostPilot",
    role: "Full-Stack Engineer",
    period: "2025",
    duration: "<1 yr",
    stack: ["Next.js", "TypeScript", "PDF Export"],
    blurb: "Cost-management web app with role-based access and PDF/Excel export.",
    href: "https://github.com/devnolife/costpilot",
    linkLabel: "GitHub",
  },
  {
    project: "Karirku (Career AI)",
    role: "Full-Stack Engineer",
    period: "2026 – Present",
    duration: "<1 yr",
    stack: ["Next.js", "TypeScript", "AI"],
    blurb: "AI career copilot for the Indonesian job market — assess, plan, and apply.",
    href: "https://github.com/devnolife/karirku",
    linkLabel: "GitHub",
    live: true,
  },
  {
    project: "LLM Wizard Research",
    role: "Researcher · ML Engineer",
    period: "2025 – Present",
    duration: "8 mo · 43 commits",
    stack: ["Python", "LLM", "Neuro-symbolic"],
    blurb:
      "Neuro-symbolic agentic system that detects synthesis gaps in scientific literature — ongoing AI research.",
    href: "https://github.com/devnolife/llm-wizard-research",
    linkLabel: "GitHub",
    live: true,
  },
  {
    project: "Renovasi Makassar",
    role: "Full-Stack Engineer",
    period: "2026",
    duration: "<1 yr",
    stack: ["Next.js", "TypeScript"],
    blurb: "Home-renovation marketplace serving the Makassar area.",
    live: true,
  },
];

export function getExperience(): WorkEntry[] {
  return EXPERIENCE;
}
