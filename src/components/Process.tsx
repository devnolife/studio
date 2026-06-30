import CodeBackdrop from "./illustrations/CodeBackdrop";

const loopPath =
  "M300,160 C270,90 230,60 180,60 C110,60 80,110 80,160 C80,210 110,260 180,260 C230,260 270,230 300,160 C330,90 370,60 420,60 C490,60 520,110 520,160 C520,210 490,260 420,260 C370,260 330,230 300,160 Z";

const desktopStages = [
  { label: "Plan", dot: "bg-mogoYellow", pos: "left-[30%] top-[18.75%]" },
  { label: "Code", dot: "bg-mogoYellow", pos: "left-[13.3%] top-1/2" },
  { label: "Build", dot: "bg-mogoYellow", pos: "left-[30%] top-[81.25%]" },
  { label: "Test", dot: "bg-mogoYellow", pos: "left-[43.7%] top-[69.4%]" },
  { label: "Release", dot: "bg-white", pos: "left-[57.5%] top-[27.5%]" },
  { label: "Deploy", dot: "bg-white", pos: "left-[70%] top-[18.75%]" },
  { label: "Operate", dot: "bg-white", pos: "left-[86.7%] top-1/2" },
  { label: "Monitor", dot: "bg-white", pos: "left-[70%] top-[81.25%]" },
];

const mobileStages = [
  { n: 1, label: "Plan", badge: "bg-mogoYellow text-ink" },
  { n: 2, label: "Code", badge: "bg-mogoYellow text-ink" },
  { n: 3, label: "Build", badge: "bg-mogoYellow text-ink" },
  { n: 4, label: "Test", badge: "bg-mogoYellow text-ink" },
  { n: 5, label: "Release", badge: "bg-white text-ink" },
  { n: 6, label: "Deploy", badge: "bg-white text-ink" },
  { n: 7, label: "Operate", badge: "bg-white text-ink" },
  { n: 8, label: "Monitor", badge: "bg-white text-ink" },
];

export default function Process() {
  return (
    <section className="relative px-6 py-24 overflow-hidden md:py-32">
      <CodeBackdrop />
      <div className="max-w-5xl mx-auto">
        <div className="text-center">
          <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoYellow reveal">
            {"// how we work"}
          </p>
          <h2 className="text-4xl font-black reveal font-display md:text-5xl">
            A continuous delivery loop
          </h2>
          <p className="max-w-xl mx-auto mt-6 text-sm reveal text-white/75" data-delay="1">
            We run every engagement like a DevOps lifecycle — plan, build, ship, and learn on repeat,
            so your product never stops improving.
          </p>
        </div>

        {/* Loop visual (desktop) */}
        <div className="relative hidden mt-14 md:block reveal" data-delay="1">
          <span className="absolute left-[30%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-black text-white/[0.06] font-display tracking-widest pointer-events-none">
            DEV
          </span>
          <span className="absolute left-[70%] top-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-black text-white/[0.06] font-display tracking-widest pointer-events-none">
            OPS
          </span>

          <svg id="loopSvg" viewBox="0 0 600 320" className="w-full" fill="none" aria-hidden="true">
            <defs>
              <filter id="loopGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#FFC80B" floodOpacity="0.45" />
              </filter>
            </defs>
            <path id="infPath" d={loopPath} stroke="rgba(255,255,255,0.16)" strokeWidth={2} />
            <path
              d={loopPath}
              className="loop-flow"
              stroke="#FFC80B"
              strokeWidth={2.5}
              strokeLinecap="round"
              filter="url(#loopGlow)"
            />
            {/* stage nodes */}
            <circle cx="180" cy="60" r="6" fill="#FFC80B" />
            <circle cx="80" cy="160" r="6" fill="#FFC80B" />
            <circle cx="180" cy="260" r="6" fill="#FFC80B" />
            <circle cx="262" cy="222" r="6" fill="#FFC80B" />
            <circle cx="345" cy="88" r="6" fill="#fff" />
            <circle cx="420" cy="60" r="6" fill="#fff" />
            <circle cx="520" cy="160" r="6" fill="#fff" />
            <circle cx="420" cy="260" r="6" fill="#fff" />
            {/* center crossing */}
            <circle cx="300" cy="160" r="4" fill="rgba(255,255,255,0.5)" />
            {/* travelling pulse */}
            <circle r="7" fill="#fff">
              <animateMotion dur="7s" repeatCount="indefinite" rotate="auto">
                <mpath href="#infPath" />
              </animateMotion>
            </circle>
          </svg>

          {/* stage labels */}
          {desktopStages.map((stage) => (
            <div
              key={stage.label}
              className={`absolute ${stage.pos} -translate-x-1/2 -translate-y-1/2`}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-full glass whitespace-nowrap">
                <span className={`w-1.5 h-1.5 rounded-full ${stage.dot}`}></span>
                {stage.label}
              </span>
            </div>
          ))}
        </div>

        {/* Loop stages (mobile fallback) */}
        <div className="grid grid-cols-2 gap-3 mt-12 md:hidden">
          {mobileStages.map((stage) => (
            <div key={stage.label} className="flex items-center gap-3 px-4 py-3 glass rounded-xl reveal">
              <span
                className={`flex items-center justify-center text-xs font-black rounded-full w-7 h-7 ${stage.badge}`}
              >
                {stage.n}
              </span>
              <span className="text-sm font-bold">{stage.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
