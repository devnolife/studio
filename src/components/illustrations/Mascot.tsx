// devnolife mascot — a sleepy "developer, no life" character, drawn as clean
// geometric line-art so it stays crisp and theme-able (uses currentColor).
// Set the color via a parent text-* class (e.g. text-mogoYellow).

export default function Mascot({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 240 200" fill="none" className={className} {...a11y}>
      <g
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* crescent moon — late nights, "no life" */}
        <path d="M210 40a15 15 0 1 1-14-15 12 12 0 0 0 14 15z" className="opacity-70" />
        {/* zzz */}
        <path d="M176 30h12l-12 12h12" className="opacity-50" strokeWidth={2.2} />

        {/* headphone band */}
        <path d="M84 64a38 38 0 0 1 72 0" />
        {/* ear cups */}
        <rect x="74" y="60" width="15" height="29" rx="6" />
        <rect x="151" y="60" width="15" height="29" rx="6" />

        {/* head */}
        <rect x="88" y="44" width="64" height="58" rx="22" />
        {/* tired eyes (-_-) */}
        <path d="M106 75h11M123 75h11" />
        {/* calm mouth */}
        <path d="M113 90h14" />

        {/* shoulders behind the laptop */}
        <path d="M82 136c0-26 76-26 76 0" />

        {/* laptop screen with </> */}
        <rect x="90" y="116" width="60" height="36" rx="5" fill="currentColor" fillOpacity="0.12" />
        <path d="M113 126l-8 8 8 8M127 126l8 8-8 8" />

        {/* laptop base */}
        <path d="M80 152h80l12 13H68z" fill="currentColor" fillOpacity="0.12" />

        {/* coffee mug + steam */}
        <rect x="184" y="150" width="22" height="20" rx="3" />
        <path d="M206 155h4a5 5 0 0 1 0 10h-4" />
        <path d="M189 144c-3-4 3-6 0-10M198 144c-3-4 3-6 0-10" className="opacity-60" strokeWidth={2.2} />
      </g>
    </svg>
  );
}
