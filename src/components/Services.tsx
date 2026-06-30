import CodeBackdrop from "./illustrations/CodeBackdrop";

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-24 sec-light md:py-32">
      <CodeBackdrop tone="light" />
      <div className="mx-auto text-center max-w-7xl">
        <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoBlue reveal">
          {"// what we do"}
        </p>
        <h2 className="text-4xl font-black reveal font-display md:text-6xl">
          Products We
          <br />
          Build
        </h2>
        <p className="max-w-xl mx-auto mt-6 text-sm reveal text-ink/70" data-delay="1">
          Six things we ship again and again — from full-stack web apps to AI tools — each one taken
          from idea to production and maintained for the long haul.
        </p>

        {/* Services grid (bento) */}
        <div className="grid max-w-5xl gap-5 mx-auto mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[210px]">
          {/* Featured card */}
          <div className="flex flex-col justify-between p-8 text-left transition-all glass rounded-2xl hover:bg-white/[0.14] reveal lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-mogoBlue/[0.06] to-transparent">
            <div>
              <div className="flex items-center justify-center w-12 h-12 mb-5 rounded-xl bg-mogoYellow text-ink">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7 21a4 4 0 01-4-4c0-1.5 1-3 3-4l9-9 5 5-9 9c-1 2-2.5 3-4 3z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-black font-display">Full-Stack Web &amp; SaaS</h3>
              <p className="max-w-sm mt-3 text-sm text-ink/70">
                End-to-end web apps and multi-tenant SaaS — dashboards, auth, REST APIs, and
                databases built on Next.js, React, Node, TypeScript, and Prisma.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-ink/[0.06]">
                Next.js
              </span>
              <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-ink/[0.06]">
                Prisma
              </span>
              <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full bg-mogoYellow text-ink">
                Multi-tenant SaaS
              </span>
            </div>
          </div>

          {/* Wide card */}
          <div
            className="flex flex-col justify-center p-7 text-left transition-all glass rounded-2xl hover:bg-white/[0.14] reveal lg:col-span-2"
            data-delay="1"
          >
            <div className="flex items-center justify-center mb-4 rounded-xl w-11 h-11 bg-mogoYellow text-ink">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold font-display">AI &amp; NLP Solutions</h3>
            <p className="mt-2 text-sm text-ink/70">
              Summarization, paraphrasing, and semantic plagiarism detection — LLM-powered tools
              tuned for Bahasa Indonesia.
            </p>
          </div>

          <div
            className="p-7 text-left transition-all glass rounded-2xl hover:bg-white/[0.14] reveal"
            data-delay="2"
          >
            <div className="flex items-center justify-center mb-5 rounded-xl w-11 h-11 bg-mogoYellow text-ink">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold font-display">OCR &amp; Document Automation</h3>
            <p className="mt-2 text-sm text-ink/70">
              Extract, parse, and generate documents at scale — turning paperwork into clean,
              structured data.
            </p>
          </div>

          <div
            className="p-7 text-left transition-all glass rounded-2xl hover:bg-white/[0.14] reveal"
            data-delay="3"
          >
            <div className="flex items-center justify-center mb-5 rounded-xl w-11 h-11 bg-mogoYellow text-ink">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold font-display">WhatsApp API &amp; Bots</h3>
            <p className="mt-2 text-sm text-ink/70">
              Automated notifications, OTP delivery, and chatbots wired straight into your product.
            </p>
          </div>

          {/* Wide card */}
          <div
            className="flex flex-col justify-center p-7 text-left transition-all glass rounded-2xl hover:bg-white/[0.14] reveal lg:col-span-2"
            data-delay="1"
          >
            <div className="flex items-center justify-center mb-4 rounded-xl w-11 h-11 bg-mogoYellow text-ink">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
              </svg>
            </div>
            <h3 className="text-lg font-bold font-display">Computer Vision &amp; Multimedia</h3>
            <p className="mt-2 text-sm text-ink/70">
              Image processing, segmentation, and face-swap pipelines built in Python with OpenCV.
            </p>
          </div>

          {/* Wide card */}
          <div
            className="flex flex-col justify-center p-7 text-left transition-all glass rounded-2xl hover:bg-white/[0.14] reveal lg:col-span-2"
            data-delay="2"
          >
            <div className="flex items-center justify-center mb-4 rounded-xl w-11 h-11 bg-mogoYellow text-ink">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold font-display">Mobile Apps</h3>
            <p className="mt-2 text-sm text-ink/70">
              Cross-platform mobile apps built with React Native, Expo Router, and NativeWind.
            </p>
          </div>
        </div>

        {/* Project management highlight */}
        <div className="max-w-3xl mx-auto mt-16 reveal">
          <div className="p-8 md:p-10 glass-strong rounded-3xl">
            <h3 className="text-2xl font-bold font-display">We stay for the long haul</h3>
            <p className="max-w-xl mx-auto mt-3 text-sm text-ink/70">
              We don&apos;t disappear after launch. Most of our products have run 12–16 months in
              production — maintained, monitored, and improved release after release.
            </p>
            <a
              href="#work"
              className="inline-block py-4 text-xs font-black tracking-wider uppercase transition-transform px-9 mt-7 rounded-xl shadow-glow text-ink bg-mogoYellow hover:bg-yellow-300 active:scale-95"
            >
              View work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
