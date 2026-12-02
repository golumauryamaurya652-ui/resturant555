import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';
import { supabase, type MenuItem } from '@/lib/supabase';

const categories = [
  { key: 'starters', label: 'Starters' },
  { key: 'mains', label: 'Mains' },
  { key: 'desserts', label: 'Desserts' },
  { key: 'drinks', label: 'Drinks' },
] as const;

type CategoryKey = (typeof categories)[number]['key'];

export default function Menu() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<CategoryKey>('starters');

  useEffect(() => {
    supabase
      .from('menu_items')
      .select('*')
      .order('sort_order')
      .then(({ data, error: err }) => {
        if (err) {
          setError('The menu is temporarily unavailable. Please check back soon.');
        } else {
          setItems(data ?? []);
        }
        setLoading(false);
      });
  }, []);

  const filtered = items.filter((i) => i.category === active);

  return (
    <section id="menu" className="relative py-28 lg:py-36">
      <div className="absolute -right-32 top-24 h-[24rem] w-[24rem] rounded-full bg-orange-950/30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">The Menu</span>
          <h2 className="mt-4 font-display text-4xl font-medium text-amber-50 sm:text-5xl">
            Crafted with <span className="italic text-amber-500">intention</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-stone-400">
            Our menu shifts with the seasons. This is tonight&apos;s offering from the hearth.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`rounded-full px-7 py-2.5 text-sm font-semibold tracking-wide transition-all duration-300 ${
                active === c.key
                  ? 'bg-amber-600 text-stone-950 shadow-lg shadow-amber-600/20'
                  : 'border border-stone-700 text-stone-300 hover:border-amber-500/50 hover:text-amber-400'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="mt-14">
          {loading && (
            <div className="space-y-5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse rounded-2xl bg-stone-900/60 p-6">
                  <div className="h-5 w-1/3 rounded bg-stone-800" />
                  <div className="mt-3 h-4 w-2/3 rounded bg-stone-800/70" />
                </div>
              ))}
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-red-900/50 bg-red-950/20 p-8 text-center text-stone-300">
              {error}
            </div>
          )}

          {!loading && !error && (
            <ul className="space-y-4">
              {filtered.map((item) => (
                <li
                  key={item.id}
                  className="group rounded-2xl border border-stone-800/80 bg-stone-900/40 p-6 transition-all duration-300 hover:border-amber-600/40 hover:bg-stone-900/70 sm:p-7"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="flex items-center gap-2.5 font-display text-xl font-semibold text-amber-50 sm:text-2xl">
                      {item.name}
                      {item.is_signature && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-600/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-400">
                          <Flame size={11} />
                          Signature
                        </span>
                      )}
                    </h3>
                    <span className="mx-1 hidden flex-1 border-b border-dotted border-stone-700 group-hover:border-amber-800/60 sm:block" />
                    <span className="font-display text-xl font-semibold text-amber-500 sm:text-2xl">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone-400">{item.description}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
