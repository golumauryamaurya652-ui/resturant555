import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-stone-800/80 bg-stone-950">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-display text-2xl font-semibold text-amber-50">
              Sable <span className="text-amber-500">&amp;</span> Ember
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-500">
              Modern fine dining over an open flame. Two Michelin-recommended tasting menus, served nightly.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social link"
                  className="rounded-full border border-stone-800 p-2.5 text-stone-400 transition-all hover:border-amber-500/50 hover:text-amber-400"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">Visit</h4>
            <ul className="mt-5 space-y-4 text-sm text-stone-400">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-stone-500" />
                <span>148 Hollow Hill Lane<br />Cedar Heights, NY 10502</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="shrink-0 text-stone-500" />
                <span>(914) 555-0184</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="shrink-0 text-stone-500" />
                <span>hello@sableandember.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">Hours</h4>
            <ul className="mt-5 space-y-4 text-sm text-stone-400">
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-stone-500" />
                <div>
                  <div className="text-stone-200">Tue – Thu</div>
                  <div className="text-stone-500">5:00 PM – 10:00 PM</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-stone-500" />
                <div>
                  <div className="text-stone-200">Fri – Sat</div>
                  <div className="text-stone-500">5:00 PM – 11:30 PM</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-stone-500" />
                <div>
                  <div className="text-stone-200">Sun – Mon</div>
                  <div className="text-stone-500">Closed</div>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-500">Explore</h4>
            <ul className="mt-5 space-y-3 text-sm text-stone-400">
              <li><a href="#menu" className="transition-colors hover:text-amber-400">Menu</a></li>
              <li><a href="#about" className="transition-colors hover:text-amber-400">Our Story</a></li>
              <li><a href="#reservations" className="transition-colors hover:text-amber-400">Reservations</a></li>
              <li><a href="#contact" className="transition-colors hover:text-amber-400">Private Events</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-stone-800/80 pt-8 text-xs text-stone-600 sm:flex-row">
          <span>© {new Date().getFullYear()} Sable &amp; Ember. All rights reserved.</span>
          <span>Crafted nightly, from the first flame to the last pour.</span>
        </div>
      </div>
    </footer>
  );
}
