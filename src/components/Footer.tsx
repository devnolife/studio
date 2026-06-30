import NewsletterForm from "./NewsletterForm";
import Mascot from "./illustrations/Mascot";

const footerCols = [
  { title: "Services", link: "What we build", href: "#services", nowrap: false, external: false },
  { title: "Work", link: "Flagship projects", href: "#work", nowrap: false, external: false },
  {
    title: "GitHub",
    link: "@devnolife",
    href: "https://github.com/devnolife",
    nowrap: false,
    external: true,
  },
  { title: "Based in", link: "Makassar, ID", href: "#top", nowrap: true, external: false },
];

const socials = [
  {
    label: "GitHub",
    text: "gh",
    size: "text-xs",
    href: "https://github.com/devnolife",
    className: "text-ink bg-mogoYellow",
  },
  {
    label: "X (Twitter)",
    text: "X",
    size: "text-sm",
    href: "https://x.com/devnolife",
    className: "text-white bg-white/20",
  },
];

export default function Footer() {
  return (
    <footer id="contact" className="pt-20 pb-10">
      <div className="max-w-6xl px-6 mx-auto">
        <div className="relative flex flex-col items-center justify-between p-10 overflow-hidden border glass md:p-14 rounded-3xl md:flex-row border-white/10 reveal">
          <Mascot className="absolute hidden w-32 pointer-events-none md:block top-4 right-6 text-mogoYellow/20" />
          {/* Logo card */}
          <div className="px-8 py-10 mb-10 bg-white shadow-lg rounded-2xl md:mb-0">
            <div className="text-4xl font-black tracking-tighter text-mogoBlue font-display">
              devnolife
            </div>
            <div className="w-12 h-1.5 bg-mogoYellow mt-1 rounded-full"></div>
            <p className="mt-3 text-[11px] font-bold tracking-widest uppercase text-ink/50">
              studio · Makassar
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-14">
            {footerCols.map((col) => (
              <div key={col.title}>
                <h4 className="mb-5 text-lg font-bold font-display">{col.title}</h4>
                <a
                  href={col.href}
                  {...(col.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`block text-[11px] font-bold uppercase opacity-60 hover:opacity-100 transition-opacity${col.nowrap ? " whitespace-nowrap" : ""
                    }`}
                >
                  {col.link}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col items-center justify-between gap-6 mt-10 md:flex-row reveal">
          <div className="text-sm font-bold">
            Have a project
            <br />
            in mind?
          </div>
          <NewsletterForm />
          <div className="flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`flex items-center justify-center ${social.size} font-bold transition-transform rounded-md w-9 h-9 hover:scale-110 ${social.className}`}
              >
                {social.text}
              </a>
            ))}
          </div>
        </div>

        <p className="mt-12 text-[11px] text-center text-white/45">
          © 2026 devnolife studio · Founded by Andi Agung Dwi Arya · Makassar, Indonesia
        </p>
      </div>
    </footer>
  );
}
