import Stats from "./Stats";

type Project = {
  name: string;
  blurb: string;
  stack: string;
  meta: string;
  live?: boolean;
  href?: string;
};

const projects: Project[] = [
  {
    name: "SINTEKMu",
    blurb:
      "An integrated faculty information system with six roles — students, lecturers, staff, admin, dean, and leadership — in one platform. Live in production.",
    stack: "Next.js",
    meta: "6 roles",
    live: true,
    href: "https://simtekmu.teknik.unismuh.ac.id",
  },
  {
    name: "PemiluDigital E-Voting",
    blurb:
      "Our most complex build: an end-to-end e-voting platform with real-time tallying, role-based access, and a full audit trail. ~224 MB — our largest codebase.",
    stack: "TypeScript",
    meta: "224 MB",
  },
  {
    name: "Turnitin Plagiarism Platform",
    blurb:
      "Document plagiarism detection with OCR and semantic similarity — uploads parsed, compared, and scored, with a Next.js review dashboard.",
    stack: "Node.js",
    meta: "OCR + NLP",
  },
  {
    name: "SaaS GuruPintar",
    blurb:
      "An AI platform that helps Indonesian teachers generate lesson plans, syllabi, and materials — multi-tenant, with analytics dashboards.",
    stack: "TypeScript",
    meta: "Multi-tenant",
  },
  {
    name: "Navi-MU Indoor Wayfinding",
    blurb:
      "Turns hospital floor plans into a web-based indoor map — six floors, room search, and shortest-route navigation with MapLibre GL + Turf.js.",
    stack: "Next.js",
    meta: "MapLibre",
  },
  {
    name: "WhatsApp API Service",
    blurb:
      "A reusable WhatsApp gateway for notifications, OTP delivery, and bots — wired into multiple products in production.",
    stack: "Node.js",
    meta: "Messaging",
  },
  {
    name: "crud-node-prisma",
    blurb:
      "An open-source Node.js + Prisma CRUD starter — my most-starred public repo, used as a clean backend reference.",
    stack: "JavaScript",
    meta: "★ 21",
    href: "https://github.com/devnolife/crud-node-prisma",
  },
  {
    name: "LPKA Management System",
    blurb:
      "End-to-end activity, achievement, and scholarship management built on Next.js and Prisma, with role-based access and messaging.",
    stack: "Next.js · Prisma",
    meta: "RBAC",
  },
  {
    name: "Magic IDE",
    blurb:
      "A browser-based Python learning IDE — Monaco editor, live code execution, and animated visualizations in a split-screen layout.",
    stack: "TypeScript",
    meta: "Browser IDE",
    href: "https://github.com/devnolife/magic-ide",
  },
  {
    name: "CostPilot",
    blurb:
      "A web app that estimates project cost and timeline from a description and auto-generates a downloadable BRD — with role-based login.",
    stack: "TypeScript",
    meta: "★ 5",
  },
];

function ProjectCard({ p, dup }: { p: Project; dup?: boolean }) {
  const inner = (
    <>
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-mogoBlue/10 text-mogoBlue">
          {p.stack}
        </span>
        <span className="text-[11px] font-bold text-ink/45">{p.meta}</span>
      </div>
      <h3 className="mt-5 text-lg font-black font-display">
        {p.name}
        {p.href ? <span className="text-mogoBlue"> ↗</span> : null}
      </h3>
      <p className="flex-1 mt-3 text-[15px] leading-relaxed text-ink/70">{p.blurb}</p>
      <figcaption className="flex items-center gap-2 mt-6">
        <span className={`w-2 h-2 rounded-full ${p.live ? "bg-green-500" : "bg-mogoYellow"}`}></span>
        <span className="text-xs font-semibold text-ink/55">
          {p.live ? "Live in production" : "Shipped & maintained"}
        </span>
      </figcaption>
    </>
  );

  const cls =
    "w-[330px] shrink-0 flex flex-col p-7 text-left border bg-ink/[0.02] border-ink/10 rounded-3xl";

  return p.href ? (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={dup ? -1 : undefined}
      className={`${cls} transition-colors hover:border-mogoBlue/40 hover:bg-mogoBlue/[0.04]`}
    >
      {inner}
    </a>
  ) : (
    <figure className={cls}>{inner}</figure>
  );
}

export default function Results() {
  return (
    <section
      id="results"
      className="px-6 py-24 text-ink bg-white md:py-32 rounded-t-[2.5rem] md:rounded-t-[4rem]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Stats band */}
        <div className="text-center">
          <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoBlue reveal">
            {"// by the numbers"}
          </p>
          <h2 className="text-3xl font-black reveal font-display md:text-5xl">
            Built by shipping daily
            <br className="hidden sm:block" /> for over five years
          </h2>
        </div>

        <Stats />

        {/* Flagship projects */}
        <div className="mt-24 text-center">
          <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoBlue reveal">
            {"// selected work"}
          </p>
          <h2 className="text-3xl font-black reveal font-display md:text-5xl">Flagship projects</h2>
        </div>

        <div className="mt-14 marquee [--duration:46s] [--gap:1.5rem]">
          <div className="marquee__track">
            {projects.map((p) => (
              <ProjectCard key={p.name} p={p} />
            ))}
          </div>
          <div className="marquee__track" aria-hidden="true">
            {projects.map((p) => (
              <ProjectCard key={p.name} p={p} dup />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
