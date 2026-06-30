import { getExperience } from "@/lib/github";

const tasks = [
  { letter: "T", badge: "bg-mogoYellow text-ink", w1: "w-2/3", w2: "w-1/3" },
  { letter: "I", badge: "bg-white/20", w1: "w-3/4", w2: "w-2/5" },
  { letter: "B", badge: "bg-white/20", w1: "w-1/2", w2: "w-1/4" },
];

export default function Work() {
  const experience = getExperience();

  return (
    <section id="work" className="px-6 py-24 border-t border-white/10 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center">
          <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoYellow reveal">
            {"// selected work"}
          </p>
          <h2 className="text-4xl font-black reveal font-display md:text-5xl">Work that ships</h2>
          <p className="max-w-xl mx-auto mt-6 text-sm reveal text-white/70" data-delay="1">
            A flagship product and a track record of roles — durations pulled straight from our
            GitHub history.
          </p>
        </div>

        {/* Featured: Saku Sultan */}
        <div className="grid items-center gap-14 mt-16 lg:grid-cols-2">
          {/* Phone mockup */}
          <div className="relative flex justify-center reveal">
            <div className="w-[240px] h-[480px] rounded-[2.5rem] bg-mogoYellow/90 rotate-[-8deg] absolute left-10 top-6"></div>
            <div className="relative w-[250px] h-[500px] rounded-[2.5rem] glass-strong border-[10px] border-white/15 shadow-glow overflow-hidden">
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
            <h3
              className="text-3xl font-black leading-tight reveal font-display md:text-4xl"
              data-delay="1"
            >
              An e-wallet on Google Play &amp; the App Store
            </h3>
            <div className="flex flex-wrap gap-2 mt-6 reveal" data-delay="2">
              {["React Native", "Fintech", "10K+ users"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-white/10 rounded text-[10px] font-bold uppercase tracking-widest"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="max-w-md mt-6 text-sm leading-relaxed reveal text-white/75" data-delay="2">
              A production e-wallet &amp; PPOB app — top-ups, transfers, and bill payments backed by
              a real-time ledger. 4.7★ with 10,000+ downloads, powered by a NestJS backend later
              re-engineered in Go.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-8 reveal" data-delay="3">
              <a
                href="https://play.google.com/store/apps/details?id=com.saku_sultan"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-xs font-black tracking-wider uppercase transition-colors px-7 rounded-full text-ink bg-mogoYellow hover:bg-yellow-300"
              >
                Google Play ↗
              </a>
              <a
                href="https://apps.apple.com/id/app/saku-sultan/id6444094885"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 text-xs font-bold transition-colors px-7 rounded-full glass hover:bg-white/15"
              >
                App Store ↗
              </a>
            </div>
          </div>
        </div>

        {/* Experience timeline */}
        <div className="max-w-3xl mx-auto mt-28">
          <div className="text-center">
            <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoYellow reveal">
              {"// since 2021"}
            </p>
            <h3 className="text-3xl font-black reveal font-display md:text-4xl">Experience</h3>
            <p className="max-w-xl mx-auto mt-5 text-sm reveal text-white/70" data-delay="1">
              Each role runs from its first commit to the latest — building products since 2021.
            </p>
          </div>

          <ol className="relative mt-14 reveal" data-delay="1">
            <span
              className="absolute left-[17px] top-2 bottom-2 w-0.5 bg-white/15"
              aria-hidden="true"
            ></span>

            {experience.map((e, i) => {
              const isLast = i === experience.length - 1;
              return (
                <li key={e.project} className={`relative pl-14 ${isLast ? "" : "pb-7"}`}>
                  <span
                    className="absolute left-0 top-0.5 flex items-center justify-center rounded-full h-9 w-9 bg-ink border-2 border-mogoYellow"
                    aria-hidden="true"
                  >
                    <span className="rounded-full h-2.5 w-2.5 bg-mogoYellow"></span>
                  </span>

                  <div className="p-6 glass rounded-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-sm font-black tracking-wider text-mogoYellow">
                        {e.period}
                      </span>
                      <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white/70">
                        {e.duration}
                      </span>
                      {e.live ? (
                        <span className="rounded-full bg-mogoYellow/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-mogoYellow">
                          Live
                        </span>
                      ) : null}
                    </div>

                    <h4 className="mt-2 text-lg font-black font-display">{e.project}</h4>
                    <p className="mt-1 text-sm font-semibold text-white/75">{e.role}</p>
                    <p className="mt-3 text-sm leading-relaxed text-white/65">{e.blurb}</p>

                    <div className="flex flex-wrap items-center gap-2 mt-4">
                      {e.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white/75"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {e.links && e.links.length ? (
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4">
                        {e.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold transition-colors text-white/80 hover:text-mogoYellow"
                          >
                            {l.label} ↗
                          </a>
                        ))}
                      </div>
                    ) : e.href ? (
                      <a
                        href={e.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold transition-colors text-white/80 hover:text-mogoYellow"
                      >
                        {e.linkLabel ?? "View"} ↗
                      </a>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="mt-12 text-center reveal">
            <a
              href="https://github.com/devnolife?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-3.5 text-xs font-bold transition-colors rounded-full px-7 glass hover:bg-white/15"
            >
              Explore the full history on GitHub →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
