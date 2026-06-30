const tabs = [
  { label: "Web", active: true },
  { label: "AI & NLP", active: false },
  { label: "Mobile", active: false },
  { label: "Backend", active: false },
  { label: "Database", active: false },
];

export default function Expertise() {
  return (
    <section className="px-6 py-24 text-center md:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-4xl font-black reveal font-display md:text-5xl">Engineering Expertise</h2>
        <p className="max-w-xl mx-auto mt-5 text-sm reveal text-white/75" data-delay="1">
          Five-plus years building daily across the full stack — TypeScript and JavaScript at the
          core, React and Next.js on the front, Python for AI and vision.
        </p>

        {/* Tabs */}
        <div
          className="flex flex-wrap justify-center gap-6 mt-10 mb-16 text-[10px] font-bold uppercase tracking-[0.2em] reveal"
          data-delay="1"
        >
          {tabs.map((tab) =>
            tab.active ? (
              <span
                key={tab.label}
                className="pb-1 text-white border-b-2 cursor-pointer border-mogoYellow"
              >
                {tab.label}
              </span>
            ) : (
              <span
                key={tab.label}
                className="transition-colors cursor-pointer text-white/55 hover:text-white"
              >
                {tab.label}
              </span>
            ),
          )}
        </div>

        {/* Tech tiles */}
        <div className="grid max-w-4xl grid-cols-2 gap-5 mx-auto sm:grid-cols-3 lg:grid-cols-5">
          <div className="flex flex-col items-center p-6 bg-white tech-tile rounded-2xl reveal">
            <div className="w-12 h-12">
              <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <rect width="256" height="256" rx="28" fill="#3178C6" />
                <text
                  x="128"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Arial, Helvetica, sans-serif"
                  fontWeight="700"
                  fontSize="116"
                  fill="#fff"
                >
                  TS
                </text>
              </svg>
            </div>
            <span className="mt-3 text-xs font-bold tracking-widest uppercase text-ink">TypeScript</span>
          </div>

          <div className="flex flex-col items-center p-6 bg-white tech-tile rounded-2xl reveal" data-delay="1">
            <div className="w-12 h-12">
              <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <rect width="256" height="256" rx="28" fill="#F7DF1E" />
                <text
                  x="128"
                  y="182"
                  textAnchor="middle"
                  fontFamily="Arial, Helvetica, sans-serif"
                  fontWeight="700"
                  fontSize="116"
                  fill="#000"
                >
                  JS
                </text>
              </svg>
            </div>
            <span className="mt-3 text-xs font-bold tracking-widest uppercase text-ink">JavaScript</span>
          </div>

          <div className="flex flex-col items-center p-6 bg-white tech-tile rounded-2xl reveal" data-delay="2">
            <div className="w-12 h-12 flex items-center justify-center text-[#61DAFB]">
              <svg
                viewBox="-11.5 -10.23 23 20.46"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
              >
                <circle r="2.05" fill="currentColor" />
                <g stroke="currentColor" strokeWidth="1" fill="none">
                  <ellipse rx="11" ry="4.2" />
                  <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                  <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </g>
              </svg>
            </div>
            <span className="mt-3 text-xs font-bold tracking-widest uppercase text-ink">React</span>
          </div>

          <div className="flex flex-col items-center p-6 bg-white tech-tile rounded-2xl reveal" data-delay="3">
            <div className="w-12 h-12">
              <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <circle cx="128" cy="128" r="128" fill="#000" />
                <text
                  x="128"
                  y="176"
                  textAnchor="middle"
                  fontFamily="Arial, Helvetica, sans-serif"
                  fontWeight="700"
                  fontSize="128"
                  fill="#fff"
                >
                  N
                </text>
              </svg>
            </div>
            <span className="mt-3 text-xs font-bold tracking-widest uppercase text-ink">Next.js</span>
          </div>

          <div className="flex flex-col items-center p-6 bg-white tech-tile rounded-2xl reveal" data-delay="4">
            <div className="flex items-center justify-center w-12 h-12">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 255" className="w-full h-full">
                <defs>
                  <linearGradient id="py-a" x1="12.96%" y1="12.04%" x2="79.64%" y2="78.2%">
                    <stop offset="0%" stopColor="#387EB8" />
                    <stop offset="100%" stopColor="#366994" />
                  </linearGradient>
                  <linearGradient id="py-b" x1="19.13%" y1="20.58%" x2="90.74%" y2="88.43%">
                    <stop offset="0%" stopColor="#FFE052" />
                    <stop offset="100%" stopColor="#FFC331" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#py-a)"
                  d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z"
                />
                <path
                  fill="url(#py-b)"
                  d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.128h-61.868v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21h-61.362s-34.475-.557-34.475 33.32v56.013s-5.235 33.898 62.518 33.898zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z"
                />
              </svg>
            </div>
            <span className="mt-3 text-xs font-bold tracking-widest uppercase text-ink">Python</span>
          </div>
        </div>
      </div>
    </section>
  );
}
