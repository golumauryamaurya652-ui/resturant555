import { useEffect, useState } from 'react';
import { Leaf, Flame, Award } from 'lucide-react';

const values = [
  {
    icon: Leaf,
    title: 'Farm to Flame',
    text: 'We partner with twelve local farms whose produce hits our kitchen within 24 hours of harvest.',
  },
  {
    icon: Flame,
    title: 'Open-Fire Cooking',
    text: 'Nearly every dish passes over our custom wood-fired hearth — no gas, no shortcuts.',
  },
  {
    icon: Award,
    title: 'Recognized Craft',
    text: 'Awarded a Michelin star three years running, with a wine list holding the Award of Excellence since 2016.',
  },
];

export default function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    const el = document.getElementById('about');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="relative overflow-hidden py-28 lg:py-36">
      <div className="absolute -left-32 top-1/2 h-[26rem] w-[26rem] -translate-y-1/2 rounded-full bg-amber-950/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div className={`transition-all duration-1000 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">Our Story</span>
            <h2 className="mt-4 font-display text-4xl font-medium leading-tight text-amber-50 sm:text-5xl">
              A decade of dinner,
              <span className="block italic text-amber-500">done properly</span>
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-stone-400 sm:text-lg">
              <p>
                Founded in 2012 by chef Mariana Voss, Sable &amp; Ember began as a
                twelve-seat counter with a single wood oven. Today we serve two
                hundred guests a night — but the philosophy hasn&apos;t moved an inch:
                exceptional ingredients, honest fire, and hospitality that treats
                every table like the only one in the room.
              </p>
              <p>
                Our tasting menu changes with the seasons, our bread is baked
                every morning at 4am, and our servers can tell you exactly which
                farm grew the tomatoes on your plate.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-stone-800 pt-8">
              {[
                { num: '13', label: 'Years open' },
                { num: '12', label: 'Partner farms' },
                { num: '400+', label: 'Wines cellared' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-4xl font-semibold text-amber-500">{stat.num}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-stone-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={`grid gap-5 transition-all delay-200 duration-1000 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            {values.map((v) => (
              <div
                key={v.title}
                className="group rounded-2xl border border-stone-800 bg-stone-900/50 p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-amber-600/40 hover:bg-stone-900"
              >
                <div className="mb-4 inline-flex rounded-xl bg-amber-600/10 p-3 text-amber-500 transition-colors group-hover:bg-amber-600/20">
                  <v.icon size={24} />
                </div>
                <h3 className="font-display text-xl font-semibold text-amber-50">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
