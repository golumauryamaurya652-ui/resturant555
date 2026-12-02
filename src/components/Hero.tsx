import { ChevronDown, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* layered radial gradients standing in for photography */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-950" />
        <div className="absolute left-1/2 top-1/3 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-900/20 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-orange-950/40 blur-3xl" />
        <div className="absolute -left-24 top-16 h-[24rem] w-[24rem] rounded-full bg-yellow-950/30 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(12,10,9,0.9)_75%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <div className="animate-fade-up mb-6 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-amber-600/60" />
          <Star size={14} className="fill-amber-500 text-amber-500" />
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-400">
            Est. 2012
          </span>
          <Star size={14} className="fill-amber-500 text-amber-500" />
          <span className="h-px w-12 bg-amber-600/60" />
        </div>

        <h1 className="animate-fade-up-delay-1 font-display text-6xl font-medium leading-[1.05] tracking-tight text-amber-50 sm:text-7xl lg:text-8xl">
          Where Fire Meets
          <span className="block italic text-amber-500">Finer Things</span>
        </h1>

        <p className="animate-fade-up-delay-2 mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-stone-400 sm:text-xl">
          Seasonal ingredients, open-flame cooking, and a room built for lingering.
          An evening at Sable &amp; Ember is dinner as it should be — unhurried, warm, unforgettable.
        </p>

        <div className="animate-fade-up-delay-3 mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#reservations"
            className="w-full rounded-full bg-amber-600 px-10 py-4 text-base font-semibold text-stone-950 transition-all hover:-translate-y-0.5 hover:bg-amber-500 hover:shadow-xl hover:shadow-amber-500/25 sm:w-auto"
          >
            Reserve a Table
          </a>
          <a
            href="#menu"
            className="w-full rounded-full border border-stone-700 px-10 py-4 text-base font-semibold text-stone-200 transition-all hover:border-amber-500/60 hover:text-amber-400 sm:w-auto"
          >
            View the Menu
          </a>
        </div>
      </div>

      <a
        href="#menu"
        aria-label="Scroll to menu"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-stone-500 transition-colors hover:text-amber-400"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
