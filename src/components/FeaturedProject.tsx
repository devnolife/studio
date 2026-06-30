const tasks = [
  { letter: "T", badge: "bg-mogoYellow text-ink", w1: "w-2/3", w2: "w-1/3" },
  { letter: "I", badge: "bg-white/20", w1: "w-3/4", w2: "w-2/5" },
  { letter: "B", badge: "bg-white/20", w1: "w-1/2", w2: "w-1/4" },
];

export default function FeaturedProject() {
  return (
    <section id="work" className="px-6 py-24 md:py-32">
      <div className="grid items-center max-w-6xl gap-16 mx-auto lg:grid-cols-2">
        {/* Phone mockups */}
        <div className="relative flex justify-center reveal">
          <div className="w-[260px] h-[520px] rounded-[2.75rem] bg-mogoYellow/90 rotate-[-8deg] absolute left-10 top-6 shadow-glow"></div>
          <div className="relative w-[270px] h-[540px] rounded-[2.75rem] glass-strong border-[10px] border-white/15 shadow-glow overflow-hidden animate-float">
            {/* app UI mock */}
            <div className="h-full p-5 bg-gradient-to-b from-white/10 to-white/0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold tracking-wide">9:41</span>
                <span className="w-10 h-2 rounded-full bg-white/30"></span>
              </div>
              <div className="mt-6">
                <p className="text-[11px] uppercase tracking-widest text-white/60">Saldo aktif</p>
                <h4 className="mt-1 text-2xl font-black font-display">Saku Sultan</h4>
              </div>
              <div className="mt-5 space-y-3">
                {tasks.map((task) => (
                  <div key={task.letter} className="flex items-center gap-3 p-3 glass rounded-xl">
                    <span
                      className={`flex items-center justify-center text-sm font-bold rounded-lg w-9 h-9 ${task.badge}`}
                    >
                      {task.letter}
                    </span>
                    <span className="flex-1">
                      <span className={`block ${task.w1} h-2.5 rounded-full bg-white/40`}></span>
                      <span className={`block ${task.w2} h-2 mt-2 rounded-full bg-white/20`}></span>
                    </span>
                  </div>
                ))}
              </div>
              <div className="absolute left-0 right-0 flex justify-center bottom-5">
                <span className="px-6 py-3 text-xs font-black rounded-full bg-mogoYellow text-ink">
                  Top up
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="text-left">
          <div className="flex items-center gap-4 mb-6 reveal">
            <div className="flex items-center justify-center text-xl font-black bg-white w-14 h-14 rounded-2xl text-mogoBlue font-display">
              SS
            </div>
            <span className="text-lg font-bold">Saku Sultan</span>
          </div>
          <h2 className="text-4xl font-black leading-tight reveal font-display md:text-5xl" data-delay="1">
            An e-wallet live on Google Play
          </h2>
          <div className="flex flex-wrap gap-2 mt-6 reveal" data-delay="2">
            <span className="px-3 py-1 bg-white/10 rounded text-[10px] font-bold uppercase tracking-widest">
              React Native
            </span>
            <span className="px-3 py-1 bg-white/10 rounded text-[10px] font-bold uppercase tracking-widest">
              Fintech
            </span>
            <span className="px-3 py-1 bg-white/10 rounded text-[10px] font-bold uppercase tracking-widest">
              10K+ users
            </span>
          </div>
          <p className="max-w-md mt-6 text-sm leading-relaxed reveal text-white/80" data-delay="2">
            A production e-wallet &amp; PPOB app — top-ups, transfers, and bill payments backed by a
            real-time ledger. Live on Google Play with a 4.7★ rating and 10,000+ downloads, powered
            by a NestJS backend later re-engineered in Go.
          </p>

          {/* Store proof */}
          <div
            className="inline-flex items-center gap-3 px-4 py-3 mt-6 reveal glass rounded-2xl"
            data-delay="2"
          >
            <span className="flex items-center justify-center rounded-lg w-9 h-9 bg-white/10">
              <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                <path d="M3.6 2.3 13.3 12 3.6 21.7c-.4-.3-.6-.8-.6-1.4V3.7c0-.6.2-1.1.6-1.4z" fill="#34A853" />
                <path d="M16.9 8.6 13.3 12 3.6 2.3c.5-.4 1.2-.4 1.9 0l11.4 6.3z" fill="#FFC107" />
                <path d="M16.9 15.4 5.5 21.7c-.7.4-1.4.4-1.9 0L13.3 12l3.6 3.4z" fill="#EA4335" />
                <path d="m16.9 8.6 4 2.2c.9.5.9 1.9 0 2.4l-4 2.2L13.3 12l3.6-3.4z" fill="#4285F4" />
              </svg>
            </span>
            <span>
              <span className="block text-sm font-bold leading-none">4.7 ★ on Google Play</span>
              <span className="block mt-1 text-[11px] text-white/65">10,000+ installs · 519 reviews</span>
            </span>
          </div>

          <a
            href="https://play.google.com/store/apps/details?id=com.saku_sultan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-4 text-xs font-black tracking-wider uppercase transition-transform px-9 mt-9 rounded-xl shadow-glow text-ink bg-mogoYellow hover:bg-yellow-300 active:scale-95 reveal"
            data-delay="3"
          >
            View on Google Play
          </a>
        </div>
      </div>
    </section>
  );
}
