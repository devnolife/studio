const faqs = [
  {
    q: "How long does a typical project take?",
    a: "Smaller builds ship in 4–10 weeks. Larger products are a long-term commitment — most of ours have run 12–16 months in production and counting.",
  },
  {
    q: "Who actually builds the work?",
    a: "devnolife studio is founder-led by Andi Agung Dwi Arya. You work directly with the person writing the code — no hand-offs to a junior team.",
  },
  {
    q: "What technologies do you build with?",
    a: "TypeScript and JavaScript at the core, with Next.js, React, Node, and Prisma on the web, React Native for mobile, and Python for AI, NLP, and computer vision.",
  },
  {
    q: "Can you build AI features, not just CRUD apps?",
    a: "Yes. We ship real AI tooling — summarization, paraphrasing, semantic plagiarism detection, OCR, and vision pipelines — tuned for Bahasa Indonesia where it matters.",
  },
  {
    q: "Do you stick around after launch?",
    a: "Always. We maintain, monitor, and keep improving what we ship — several of our platforms are still live and actively maintained today.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="px-6 py-24 sec-light md:py-28">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoBlue reveal">
            {"// faq"}
          </p>
          <h2 className="text-4xl font-black reveal font-display md:text-5xl">Questions, answered</h2>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={faq.q}
              className="p-6 faq glass rounded-2xl reveal"
              open={i === 0}
              {...(i > 0 ? { "data-delay": String(i) } : {})}
            >
              <summary className="flex items-center justify-between gap-4">
                <span className="text-base font-bold font-display">{faq.q}</span>
                <svg
                  className="w-5 h-5 shrink-0 chev text-mogoBlue"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="faq__body">
                <div className="faq__inner">
                  <p className="pt-4 text-sm text-ink/70">{faq.a}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
