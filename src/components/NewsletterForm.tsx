"use client";

export default function NewsletterForm() {
  return (
    <form
      className="flex-1 w-full max-w-xl mx-0 md:mx-8"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="relative flex items-center">
        <label htmlFor="newsletter" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter"
          type="email"
          required
          placeholder="you@company.com"
          className="w-full py-4 pl-6 pr-32 text-sm border-none bg-white/10 rounded-xl placeholder-white/50 focus:ring-2 focus:ring-mogoYellow"
        />
        <button
          type="submit"
          className="absolute flex items-center gap-2 px-5 py-2.5 text-[10px] font-bold uppercase rounded-lg right-2 bg-white text-mogoBlue hover:bg-mogoYellow transition-colors"
        >
          <span>▶</span>
          <span>Get in touch</span>
        </button>
      </div>
    </form>
  );
}
