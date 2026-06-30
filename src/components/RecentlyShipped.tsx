import { getRecentRepos } from "@/lib/github";

const LANG_COLOR: Record<string, string> = {
  TypeScript: "bg-[#3178C6]",
  JavaScript: "bg-[#F7DF1E]",
  Python: "bg-[#3776AB]",
  Go: "bg-[#00ADD8]",
  HTML: "bg-[#E34C26]",
  CSS: "bg-[#563D7C]",
  "Jupyter Notebook": "bg-[#DA5B0B]",
};

function updated(pushedAt: string) {
  const d = new Date(pushedAt);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export default async function RecentlyShipped() {
  const repos = await getRecentRepos(6);
  if (!repos.length) return null;

  return (
    <section id="updates" className="px-6 py-24 sec-light md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoBlue reveal">
            {"// fresh from github"}
          </p>
          <h2 className="text-4xl font-black reveal font-display md:text-5xl">Recently shipped</h2>
          <p className="max-w-xl mx-auto mt-6 text-sm reveal text-ink/70" data-delay="1">
            Auto-updated straight from github.com/devnolife — these are the latest repositories we
            pushed, refreshed every day.
          </p>
        </div>

        <div className="grid gap-5 mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((r, i) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col p-7 text-left transition-all glass rounded-2xl hover:bg-white/[0.14] reveal"
              {...(i > 0 ? { "data-delay": String(Math.min(i, 3)) } : {})}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-ink/90">{r.name}</span>
                <span className="text-mogoBlue" aria-hidden="true">
                  ↗
                </span>
              </div>
              <p className="flex-1 mt-3 text-sm leading-relaxed text-ink/70 line-clamp-3">
                {r.description ?? (
                  <span className="italic text-ink/40">
                    {r.language ? `${r.language} project` : "Repository"} · see it on GitHub
                  </span>
                )}
              </p>
              <div className="flex items-center justify-between mt-6 text-[11px] font-semibold text-ink/55">
                <span className="flex items-center gap-2">
                  {r.language ? (
                    <>
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${LANG_COLOR[r.language] ?? "bg-ink/40"}`}
                      ></span>
                      {r.language}
                    </>
                  ) : (
                    <span className="text-ink/40">—</span>
                  )}
                </span>
                <span className="flex items-center gap-3">
                  {r.stars > 0 ? <span>★ {r.stars}</span> : null}
                  <span>Updated {updated(r.pushedAt)}</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center reveal">
          <a
            href="https://github.com/devnolife?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block py-3.5 text-xs font-bold transition-colors rounded-full px-7 glass hover:bg-white/15"
          >
            See all repositories on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
}
