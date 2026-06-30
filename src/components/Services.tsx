import TechStack from "./TechStack";

type Service = {
  title: string;
  blurb: string;
  icon: React.ReactNode;
};

const services: Service[] = [
  {
    title: "Full-Stack Web & SaaS",
    blurb:
      "End-to-end web apps and multi-tenant SaaS — dashboards, auth, REST APIs, and databases on Next.js, React, Node, and Prisma.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 21a4 4 0 01-4-4c0-1.5 1-3 3-4l9-9 5 5-9 9c-1 2-2.5 3-4 3z"
      />
    ),
  },
  {
    title: "AI & NLP Solutions",
    blurb:
      "Summarization, paraphrasing, and semantic plagiarism detection — LLM-powered tools tuned for Bahasa Indonesia.",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    ),
  },
  {
    title: "OCR & Document Automation",
    blurb:
      "Extract, parse, and generate documents at scale — turning paperwork into clean, structured data.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
  },
  {
    title: "WhatsApp API & Bots",
    blurb: "Automated notifications, OTP delivery, and chatbots wired straight into your product.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
      />
    ),
  },
  {
    title: "Computer Vision & Multimedia",
    blurb: "Image processing, segmentation, and face-swap pipelines built in Python with OpenCV.",
    icon: <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />,
  },
  {
    title: "Mobile Apps",
    blurb: "Cross-platform mobile apps built with React Native, Expo Router, and NativeWind.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
      />
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="px-6 py-24 sec-light md:py-32">
      <div className="mx-auto text-center max-w-7xl">
        <p className="mb-3 font-mono text-[11px] font-bold tracking-[0.2em] uppercase text-mogoBlue reveal">
          {"// what we do"}
        </p>
        <h2 className="text-4xl font-black reveal font-display md:text-5xl">Products we build</h2>
        <p className="max-w-xl mx-auto mt-6 text-sm reveal text-ink/65" data-delay="1">
          Six things we ship again and again — each one taken from idea to production and maintained
          for the long haul.
        </p>

        {/* Services grid */}
        <div className="grid max-w-5xl gap-5 mx-auto mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="p-7 text-left transition-colors bg-white border rounded-2xl border-ink/10 hover:border-mogoBlue/40 reveal"
              {...(i > 0 ? { "data-delay": String(Math.min(i, 4)) } : {})}
            >
              <div className="flex items-center justify-center mb-5 rounded-xl w-11 h-11 bg-mogoBlue/10 text-mogoBlue">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  {s.icon}
                </svg>
              </div>
              <h3 className="text-lg font-bold font-display">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.blurb}</p>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <TechStack />
      </div>
    </section>
  );
}
