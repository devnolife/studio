// Faint developer-glyph backdrop — adds subtle "code texture" behind a section.
// Purely decorative.

const GLYPHS = ["{ }", "</>", "()", "$_", ";", "=>", "[]", "//"];

export default function CodeBackdrop({
  className = "",
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  const color = tone === "light" ? "text-ink/[0.04]" : "text-white/[0.035]";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden font-mono font-black ${color} select-none ${className}`}
    >
      <span className="absolute text-7xl top-8 left-[6%]">{GLYPHS[0]}</span>
      <span className="absolute text-5xl top-1/3 right-[8%]">{GLYPHS[1]}</span>
      <span className="absolute text-6xl bottom-10 left-[14%]">{GLYPHS[2]}</span>
      <span className="absolute text-5xl bottom-1/4 right-[16%]">{GLYPHS[3]}</span>
      <span className="absolute text-4xl top-1/2 left-1/2 -translate-x-1/2">{GLYPHS[4]}</span>
      <span className="absolute text-5xl top-16 right-1/3">{GLYPHS[5]}</span>
    </div>
  );
}
