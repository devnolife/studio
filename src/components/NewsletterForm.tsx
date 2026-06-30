"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="flex-1 w-full max-w-xl mx-0 md:mx-8">
        <div className="flex items-center gap-3 px-6 py-4 text-sm font-semibold rounded-xl bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30">
          <span aria-hidden="true">✓</span>
          <span>Thanks! We&apos;ll reach out to {email} soon.</span>
        </div>
      </div>
    );
  }

  return (
    <form
      className="flex-1 w-full max-w-xl mx-0 md:mx-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.trim()) setSent(true);
      }}
    >
      <div className="relative flex items-center">
        <label htmlFor="newsletter" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          className="w-full py-4 pl-6 pr-32 text-sm border-none bg-white/10 rounded-xl placeholder-white/50 focus:ring-2 focus:ring-mogoYellow"
        />
        <button
          type="submit"
          className="absolute flex items-center gap-2 px-5 py-2.5 text-[10px] font-bold uppercase rounded-lg right-2 bg-white text-mogoBlue hover:bg-mogoYellow transition-colors"
        >
          <span aria-hidden="true">▶</span>
          <span>Get in touch</span>
        </button>
      </div>
    </form>
  );
}
