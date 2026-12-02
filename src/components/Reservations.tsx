import { useState, type FormEvent } from 'react';
import { CalendarDays, Clock, Users, Mail, Phone, User, MessageSquare, CheckCircle2, Loader2 } from 'lucide-react';
import { supabase, type Reservation } from '@/lib/supabase';

const TIMES = ['5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM'];

const inputCls =
  'w-full rounded-xl border border-stone-700 bg-stone-900/70 px-4 py-3.5 pl-11 text-stone-100 placeholder-stone-500 outline-none transition-all focus:border-amber-500/60 focus:ring-2 focus:ring-amber-500/20';

export default function Reservations() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: TIMES[4],
    guests: 2,
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (key: keyof typeof form, value: string | number) =>
    setForm((f) => ({ ...f, [key]: value }));

  const today = new Date().toISOString().split('T')[0];

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const reservation: Reservation = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        date: form.date,
        time: form.time,
        guests: form.guests,
        notes: form.notes.trim() || undefined,
      };
      const { error: err } = await supabase.from('reservations').insert(reservation);
      if (err) throw new Error('We could not save your reservation. Please try again in a moment.');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="reservations" className="relative overflow-hidden py-28 lg:py-36">
      <div className="absolute left-1/2 top-0 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full bg-amber-950/20 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 lg:px-10">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-500">Reservations</span>
          <h2 className="mt-4 font-display text-4xl font-medium text-amber-50 sm:text-5xl">
            Book your <span className="italic text-amber-500">evening</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-stone-400">
            Tables release 30 days in advance. For parties of 9 or more, please call us directly.
          </p>
        </div>

        <div className="mt-14 rounded-3xl border border-stone-800 bg-stone-900/50 p-8 backdrop-blur sm:p-10">
          {done ? (
            <div className="py-10 text-center">
              <CheckCircle2 size={56} className="mx-auto text-amber-500" />
              <h3 className="mt-6 font-display text-3xl font-semibold text-amber-50">Request received</h3>
              <p className="mx-auto mt-3 max-w-md text-stone-400">
                Thank you, {form.name.split(' ')[0]}. We&apos;ve received your request for{' '}
                {form.guests} {form.guests === 1 ? 'guest' : 'guests'} on {form.date} at {form.time}.
                A confirmation will reach {form.email} shortly.
              </p>
              <button
                onClick={() => {
                  setDone(false);
                  setForm((f) => ({ ...f, name: '', email: '', phone: '', date: '', notes: '' }));
                }}
                className="mt-8 rounded-full border border-stone-700 px-8 py-3 text-sm font-semibold text-stone-200 transition-colors hover:border-amber-500/60 hover:text-amber-400"
              >
                Make another reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative">
                  <User size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    required
                    type="text"
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => set('name', e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div className="relative">
                  <Mail size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    required
                    type="email"
                    placeholder="Email address"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="relative">
                <Phone size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  className={inputCls}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div className="relative">
                  <CalendarDays size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    required
                    type="date"
                    min={today}
                    value={form.date}
                    onChange={(e) => set('date', e.target.value)}
                    className={`${inputCls} [color-scheme:dark]`}
                  />
                </div>
                <div className="relative">
                  <Clock size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                  <select
                    value={form.time}
                    onChange={(e) => set('time', e.target.value)}
                    className={`${inputCls} appearance-none`}
                  >
                    {TIMES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="relative">
                  <Users size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500" />
                  <select
                    value={form.guests}
                    onChange={(e) => set('guests', Number(e.target.value))}
                    className={`${inputCls} appearance-none`}
                  >
                    {[...Array(8)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i === 0 ? 'guest' : 'guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="relative">
                <MessageSquare size={18} className="pointer-events-none absolute left-4 top-4 text-stone-500" />
                <textarea
                  rows={3}
                  placeholder="Special requests — allergies, occasions, seating preferences"
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  className={`${inputCls} resize-none`}
                />
              </div>

              {error && (
                <div className="rounded-xl border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-amber-600 px-8 py-4 text-base font-semibold text-stone-950 transition-all hover:bg-amber-500 hover:shadow-xl hover:shadow-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Securing your table…
                  </>
                ) : (
                  'Request Reservation'
                )}
              </button>

              <p className="text-center text-xs text-stone-500">
                Reservations are held for 15 minutes past the booking time.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
