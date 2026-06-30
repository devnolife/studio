const STATS = [
  { value: "212", label: "Original repos" },
  { value: "200+", label: "Products shipped" },
  { value: "16 mo", label: "Longest single build" },
  { value: "5+ yrs", label: "Building daily" },
];

export default function Hero() {
  return (
    <header
      id="top"
      className="relative overflow-hidden sec-light pt-36 pb-28 md:pt-44 md:pb-36"
    >
      <div className="absolute inset-0 pointer-events-none grid-overlay-light"></div>

      <div className="relative px-6 mx-auto max-w-7xl md:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Copy */}
          <div>
            <p className="reveal mb-5 font-mono text-[11px] font-bold tracking-[0.25em] uppercase text-mogoBlue">
              {"// full-stack · ai/ml · makassar"}
            </p>
            <h1
              className="reveal text-5xl font-black leading-[0.95] font-display md:text-7xl xl:text-8xl"
              data-delay="1"
            >
              WE SHIP
              <br />
              <span className="text-mogoBlue">REAL</span> PRODUCTS
            </h1>
            <p className="max-w-md text-base leading-relaxed mt-7 reveal text-ink/70" data-delay="2">
              devnolife studio is a full-stack &amp; AI software studio in Makassar. We turn vague
              ideas into reliable, production-grade products — web apps, SaaS dashboards, and AI tools
              — and stay with them for the long haul.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-9 reveal" data-delay="3">
              <a
                href="#work"
                className="flex items-center px-5 py-3 space-x-2 text-xs font-bold transition-all rounded-full glass hover:bg-white/20"
              >
                <span className="flex items-center justify-center text-black rounded-full w-7 h-7 bg-mogoYellow">
                  ▶
                </span>
                <span>Our work</span>
              </a>
              <a
                href="https://github.com/devnolife"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-5 py-3 space-x-2 text-xs font-bold transition-all rounded-full glass hover:bg-white/20"
              >
                <span className="text-lg text-mogoBlue">★</span>
                <span>GitHub</span>
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 text-xs font-black uppercase tracking-wider text-ink transition-transform rounded-full shadow-glow bg-mogoYellow hover:bg-yellow-300 active:scale-95"
              >
                Start a project
              </a>
            </div>

            {/* Trust line */}
            <div className="flex items-center gap-4 mt-12 reveal" data-delay="4">
              <div className="flex -space-x-3">
                <span className="border-2 rounded-full w-9 h-9 border-mogoBlue bg-gradient-to-br from-yellow-200 to-mogoYellow"></span>
                <span className="border-2 rounded-full w-9 h-9 border-mogoBlue bg-gradient-to-br from-sky-200 to-sky-400"></span>
                <span className="border-2 rounded-full w-9 h-9 border-mogoBlue bg-gradient-to-br from-rose-200 to-rose-400"></span>
                <span className="flex items-center justify-center text-[10px] font-bold w-9 h-9 rounded-full border-2 border-mogoBlue bg-mogoBlue/10 text-mogoBlue">
                  200+
                </span>
              </div>
              <p className="text-xs font-medium text-ink/60">200+ products shipped end-to-end</p>
            </div>
          </div>

          {/* Visual: floating glass composition */}
          <div className="relative h-[420px] md:h-[520px] reveal" data-delay="2">
            {/* Terminal window */}
            <div className="absolute left-0 top-6 w-[82%] overflow-hidden font-mono border rounded-2xl bg-ink border-white/10 shadow-glow">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]"></span>
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]"></span>
                <span className="w-3 h-3 rounded-full bg-[#27C93F]"></span>
                <span className="ml-3 text-[10px] text-white/40">devnolife — zsh</span>
              </div>
              <div className="p-5 space-y-2 text-[12px] leading-relaxed">
                <p className="text-white/45">
                  $ <span className="text-white/90">whoami</span>
                </p>
                <p className="text-mogoYellow">devnolife — developer, no life</p>
                <p className="text-white/45">
                  $ <span className="text-white/90">cat stack.txt</span>
                </p>
                <p className="text-white/80">TypeScript · Next.js · Node · Python · RN</p>
                <p className="text-white/45">
                  $ <span className="text-white/90">git log --oneline | wc -l</span>
                </p>
                <p className="text-emerald-400">212 repos · 5+ yrs · shipping daily</p>
                <p className="flex items-center text-white/45">
                  $
                  <span className="inline-block w-2 h-4 ml-2 bg-mogoYellow animate-blink"></span>
                </p>
              </div>
            </div>

            {/* Floating rating chip */}
            <div className="absolute px-4 py-3 right-2 top-2 glass rounded-2xl shadow-soft">
              <div className="flex items-center gap-2">
                <span className="text-amber-500">★★★★★</span>
              </div>
              <p className="mt-1 text-[10px] font-semibold text-ink/60">5+ years shipping daily</p>
            </div>

            {/* Floating stat chip */}
            <div className="absolute bottom-0 px-5 py-4 left-6 glass-strong rounded-2xl shadow-glow">
              <p className="text-2xl font-black font-display text-mogoBlue">212</p>
              <p className="text-[10px] font-semibold text-ink/55 tracking-wide">original repos</p>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 gap-4 mt-20 md:grid-cols-4 reveal">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className="px-6 text-center bg-white border py-7 rounded-2xl border-ink/10"
              {...(i > 0 ? { "data-delay": String(Math.min(i, 4)) } : {})}
            >
              <div className="text-3xl font-black md:text-4xl font-display text-mogoBlue">
                {s.value}
              </div>
              <p className="mt-1.5 text-[11px] font-bold tracking-wide uppercase text-ink/55">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
