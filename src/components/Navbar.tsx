"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#updates", label: "Updates" },
  { href: "#results", label: "Studio" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      id="navbar"
      className={`fixed inset-x-0 top-0 z-50 px-6 py-5 md:px-10 transition-colors ${scrolled ? "scrolled text-white" : "text-ink"
        }`}
    >
      <div className="flex items-center justify-between mx-auto max-w-7xl">
        <a href="#top" className="flex items-center gap-1.5" aria-label="devnolife studio home">
          <span className="text-2xl font-black tracking-tighter font-display md:text-3xl">
            devnolife
          </span>
          <span
            className={`font-mono text-2xl font-black md:text-3xl animate-blink ${scrolled ? "text-mogoYellow" : "text-mogoBlue"
              }`}
          >
            _
          </span>
        </a>

        <div className="hidden space-x-10 text-xs font-bold tracking-widest uppercase md:flex">
          {navLinks.map((link) => (
            <a key={link.href} className="transition-colors hover:text-mogoYellow" href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="items-center hidden md:flex">
          <a
            href="#contact"
            className="px-6 py-2.5 text-xs font-black uppercase tracking-wider text-ink rounded-full bg-mogoYellow hover:bg-yellow-300 transition-colors shadow-soft"
          >
            Let&apos;s talk
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          id="menuBtn"
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden flex flex-col justify-center w-10 h-10 gap-1.5"
          aria-label="Open menu"
          {...{ "aria-expanded": menuOpen }}
        >
          <span className={`block w-6 h-0.5 transition-transform ${scrolled ? "bg-white" : "bg-ink"}`}></span>
          <span className={`block w-6 h-0.5 transition-opacity ${scrolled ? "bg-white" : "bg-ink"}`}></span>
          <span className={`block w-6 h-0.5 transition-transform ${scrolled ? "bg-white" : "bg-ink"}`}></span>
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`${menuOpen ? "" : "hidden "}mt-4 md:hidden`}>
        <div className="p-4 space-y-1 text-white bg-ink shadow-glow rounded-2xl">
          {navLinks.map((link) => (
            <a
              key={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-3 text-sm font-bold tracking-wide uppercase rounded-xl hover:bg-white/10"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
          <a
            onClick={() => setMenuOpen(false)}
            className="block px-4 py-3 mt-2 text-sm font-black tracking-wide text-center uppercase rounded-xl text-ink bg-mogoYellow"
            href="#contact"
          >
            Let&apos;s talk
          </a>
        </div>
      </div>
    </nav>
  );
}
