const logos = [
  "TypeScript",
  "Next.js",
  "Node.js",
  "Prisma",
  "React",
  "React\u00A0Native",
  "Python",
  "PostgreSQL",
  "IndoBERT",
  "Docker",
];

export default function LogoMarquee() {
  return (
    <section className="py-12 sec-light md:py-16">
      <div className="px-6 mx-auto max-w-7xl">
        <p className="text-center text-[11px] font-bold tracking-[0.3em] uppercase text-ink/40 reveal">
          The stack we build on
        </p>
        <div className="mt-8 marquee [--duration:38s] [--gap:3.5rem]">
          <div className="marquee__track">
            {logos.map((logo) => (
              <span
                key={logo}
                className="text-2xl font-black tracking-tight transition-colors font-display text-ink/45 hover:text-mogoBlue whitespace-nowrap"
              >
                {logo}
              </span>
            ))}
          </div>
          <div className="marquee__track" aria-hidden="true">
            {logos.map((logo) => (
              <span
                key={logo}
                className="text-2xl font-black tracking-tight font-display text-ink/45 whitespace-nowrap"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
