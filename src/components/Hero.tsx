export default function Hero() {
  return (
    <header id="top" className="relative overflow-hidden pt-36 pb-28 md:pt-44 md:pb-36">
      <div className="absolute inset-0 pointer-events-none grid-overlay"></div>

      <div className="relative px-6 mx-auto max-w-7xl md:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Copy */}
          <div>
            <p className="reveal mb-5 text-[11px] font-bold tracking-[0.35em] uppercase text-mogoYellow">
              Full-Stack · AI/ML · Makassar
            </p>
            <h1
              className="reveal text-5xl font-black leading-[0.95] font-display md:text-7xl xl:text-8xl"
              data-delay="1"
            >
              WE SHIP
              <br />
              <span className="text-mogoYellow">REAL</span> PRODUCTS
            </h1>
            <p className="max-w-md text-base leading-relaxed mt-7 reveal text-white/85" data-delay="2">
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
                <span className="text-lg text-mogoYellow">★</span>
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
                <span className="flex items-center justify-center text-[10px] font-bold w-9 h-9 rounded-full border-2 border-mogoBlue bg-white/15">
                  200+
                </span>
              </div>
              <p className="text-xs font-medium text-white/70">200+ products shipped end-to-end</p>
            </div>
          </div>

          {/* Visual: floating glass composition */}
          <div className="relative h-[420px] md:h-[520px] reveal" data-delay="2">
            <div className="absolute -right-4 -bottom-2 w-40 h-40 rounded-full border-[10px] border-white/20 animate-float"></div>

            {/* Big canvas card */}
            <div className="absolute left-0 top-6 w-[78%] rounded-3xl glass-strong shadow-glow p-5 animate-float">
              <div className="flex items-center gap-1.5 mb-4">
                <span className="w-3 h-3 rounded-full bg-mogoYellow"></span>
                <span className="w-3 h-3 rounded-full bg-white/40"></span>
                <span className="w-3 h-3 rounded-full bg-white/40"></span>
              </div>
              <div className="space-y-3">
                <div className="h-24 rounded-xl bg-gradient-to-br from-white/25 to-white/5"></div>
                <div className="w-3/4 h-3 rounded-full bg-white/30"></div>
                <div className="w-1/2 h-3 rounded-full bg-white/20"></div>
                <div className="flex gap-2 pt-1">
                  <span className="px-3 py-1 text-[10px] font-bold rounded-full bg-mogoYellow text-ink">
                    Web
                  </span>
                  <span className="px-3 py-1 text-[10px] font-bold rounded-full bg-white/15">AI</span>
                </div>
              </div>
            </div>

            {/* Floating rating chip */}
            <div className="absolute px-4 py-3 right-2 top-2 glass rounded-2xl shadow-soft animate-floatSlow">
              <div className="flex items-center gap-2">
                <span className="text-mogoYellow">★★★★★</span>
              </div>
              <p className="mt-1 text-[10px] font-semibold text-white/80">5+ years shipping daily</p>
            </div>

            {/* Floating stat chip */}
            <div className="absolute bottom-0 px-5 py-4 left-6 glass-strong rounded-2xl shadow-glow animate-float">
              <p className="text-2xl font-black font-display text-mogoYellow">212</p>
              <p className="text-[10px] font-semibold text-white/75 tracking-wide">original repos</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
