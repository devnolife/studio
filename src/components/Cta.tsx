import Mascot from "./illustrations/Mascot";
import CodeBackdrop from "./illustrations/CodeBackdrop";

export default function Cta() {
  return (
    <section className="px-6 py-16 md:py-20">
      <div className="max-w-5xl mx-auto cta-glow rounded-[2rem] reveal">
        <div className="relative px-8 py-16 overflow-hidden text-center glass-strong rounded-[2rem] md:px-16">
          <CodeBackdrop />
          <Mascot className="absolute hidden w-40 pointer-events-none md:block -bottom-4 -right-3 text-mogoYellow/25" />
          <h2 className="relative max-w-2xl mx-auto text-4xl font-black font-display md:text-5xl">
            Ready to build something that lasts?
          </h2>
          <p className="max-w-xl mx-auto mt-5 text-sm text-white/80">
            Tell us what you&apos;re building. We&apos;ll get back within one business day with a
            clear plan and honest next steps.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-9">
            <a
              href="#contact"
              className="py-4 text-xs font-black tracking-wider uppercase transition-transform rounded-full px-9 shadow-glow text-ink bg-mogoYellow hover:bg-yellow-300 active:scale-95"
            >
              Start a project
            </a>
            <a
              href="#work"
              className="py-4 text-xs font-bold transition-colors rounded-full px-7 glass hover:bg-white/15"
            >
              See our work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
