import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#about' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-stone-950/95 shadow-lg backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
        <a href="#top" className="font-display text-2xl font-semibold tracking-wide text-amber-50">
          Sable <span className="text-amber-500">&amp;</span> Ember
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-stone-300 transition-colors hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservations"
            className="rounded-full bg-amber-600 px-6 py-2.5 text-sm font-semibold text-stone-950 transition-all hover:bg-amber-500 hover:shadow-lg hover:shadow-amber-500/20"
          >
            Book a Table
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-stone-200 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-stone-800 bg-stone-950/98 px-6 py-4 backdrop-blur-md md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-base font-medium text-stone-200 transition-colors hover:text-amber-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservations"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-amber-600 px-6 py-3 text-center text-sm font-semibold text-stone-950"
          >
            Book a Table
          </a>
        </div>
      )}
    </header>
  );
}
