import { Calendar, CheckCircle2, Clock, MapPin, Phone, Users } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { DINING_TIME_SLOTS, RESTAURANT_INFO } from '../data/restaurant';
import type { TableReservation } from '../types';

const SEATING_OPTIONS: TableReservation['seating'][] = [
  'Main Dining Room',
  'Hearth Counter',
  'Covered Patio',
];

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookTablePage() {
  const { reservations, addReservation, cancelReservation, navigate } = useStore();

  const [date, setDate] = useState(getTodayDateString);
  const [time, setTime] = useState('7:00 PM');
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<TableReservation['seating']>('Main Dining Room');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [error, setError] = useState('');
  const [latestConfirmation, setLatestConfirmation] = useState<TableReservation | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !date) {
      setError('Please complete your name, email, phone number, and dining date.');
      return;
    }
    setError('');
    const created = addReservation({
      date,
      time,
      guests,
      seating,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      specialRequests: specialRequests.trim(),
    });
    setLatestConfirmation(created);
    setName('');
    setEmail('');
    setPhone('');
    setSpecialRequests('');
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-charcoal min-h-[85vh]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <header className="max-w-2xl mb-12">
          <p className="text-sm text-amber-gold font-medium mb-2">Reservations</p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium leading-[1.05] text-cream">
            Book a Table
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cream-soft">
            Join us for lunch, sunset cocktails, or candlelit evening service at {RESTAURANT_INFO.shortAddress}. Tables are held for 15 minutes past reservation time.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Dining Room & Info */}
          <aside className="lg:col-span-5 flex flex-col bg-[#161513] border border-[#26221d] rounded-sm overflow-hidden">
            <ResilientImage
              src={RESTAURANT_INFO.diningRoomImage}
              alt="Intimate evening dining tables inside Ember & Oak Grill"
              fallbackTitle="Ember & Oak Dining Room"
              containerClassName="w-full aspect-[4/3]"
              className="w-full h-full object-cover"
            />
            <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-cream">
                  Dining Room Details
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-cream-muted">
                  For parties larger than 10 or private hearth buyouts, please call our host desk directly.
                </p>
              </div>

              <dl className="space-y-4 text-sm border-t border-[#26221d] pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-gold mt-0.5 shrink-0" />
                  <div>
                    <dt className="sr-only">Location</dt>
                    <dd className="text-cream font-medium">{RESTAURANT_INFO.address}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-gold mt-0.5 shrink-0" />
                  <div>
                    <dt className="sr-only">Hours</dt>
                    <dd className="text-cream font-medium">{RESTAURANT_INFO.hours}</dd>
                    <dd className="text-xs text-cream-muted mt-0.5">{RESTAURANT_INFO.lastSeating}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-amber-gold mt-0.5 shrink-0" />
                  <div>
                    <dt className="sr-only">Phone</dt>
                    <dd className="text-cream font-medium tabular-nums">{RESTAURANT_INFO.phone}</dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>

          {/* Right Reservation Form or Confirmation */}
          <section className="lg:col-span-7 bg-[#161513] border border-[#26221d] rounded-sm p-7 sm:p-10">
            {latestConfirmation ? (
              <div className="h-full flex flex-col justify-center">
                <CheckCircle2 className="w-10 h-10 text-amber-gold mb-4" strokeWidth={1.75} />
                <p className="text-xs font-medium tracking-wide text-amber-gold mb-1">
                  Confirmation {latestConfirmation.reference}
                </p>
                <h2 className="font-display text-4xl font-medium text-cream">
                  Your table is reserved.
                </h2>
                <p className="mt-3 text-sm sm:text-base text-cream-soft">
                  We look forward to welcoming {latestConfirmation.name} for{' '}
                  {latestConfirmation.guests}{' '}
                  {latestConfirmation.guests === 1 ? 'guest' : 'guests'}.
                </p>

                <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-y border-[#26221d] text-sm">
                  <div>
                    <dt className="text-cream-muted text-xs">Date &amp; Time</dt>
                    <dd className="mt-1 text-cream font-medium tabular-nums">
                      {latestConfirmation.date} · {latestConfirmation.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-cream-muted text-xs">Seating Area</dt>
                    <dd className="mt-1 text-cream font-medium">{latestConfirmation.seating}</dd>
                  </div>
                  <div>
                    <dt className="text-cream-muted text-xs">Location</dt>
                    <dd className="mt-1 text-cream font-medium">{RESTAURANT_INFO.shortAddress}</dd>
                  </div>
                  <div>
                    <dt className="text-cream-muted text-xs">Contact</dt>
                    <dd className="mt-1 text-cream font-medium">{latestConfirmation.phone}</dd>
                  </div>
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('menu')}
                    className="px-6 py-3 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Preview the Menu
                  </button>
                  <button
                    type="button"
                    onClick={() => setLatestConfirmation(null)}
                    className="px-4 py-3 text-sm font-medium text-cream-soft hover:text-amber-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Make Another Reservation
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="flex items-center gap-1.5 text-xs font-medium text-cream-soft mb-2"
                    >
                      <Calendar className="w-3.5 h-3.5 text-amber-gold" />
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={getTodayDateString()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="w-full h-11 px-3 text-sm bg-[#0f0f0f] text-cream border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-time"
                      className="flex items-center gap-1.5 text-xs font-medium text-cream-soft mb-2"
                    >
                      <Clock className="w-3.5 h-3.5 text-amber-gold" />
                      Time
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full h-11 px-3 text-sm bg-[#0f0f0f] text-cream border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold tabular-nums"
                    >
                      {DINING_TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="flex items-center gap-1.5 text-xs font-medium text-cream-soft mb-2"
                    >
                      <Users className="w-3.5 h-3.5 text-amber-gold" />
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full h-11 px-3 text-sm bg-[#0f0f0f] text-cream border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold tabular-nums"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-cream-soft mb-2.5">Seating Preference</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {SEATING_OPTIONS.map((option) => {
                      const active = seating === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSeating(option)}
                          className={`py-2.5 px-3 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-amber-gold text-[#0f0f0f] border-amber-gold font-semibold'
                              : 'bg-[#0f0f0f] text-cream-soft border-[#2f2923] hover:border-amber-gold/60'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div>
                    <label htmlFor="res-name" className="block text-xs font-medium text-cream-soft mb-2">
                      Full Name
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Vance"
                      required
                      className="w-full h-11 px-3.5 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="res-phone" className="block text-xs font-medium text-cream-soft mb-2">
                      Phone Number
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(512) 555-0148"
                      required
                      className="w-full h-11 px-3.5 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="res-email" className="block text-xs font-medium text-cream-soft mb-2">
                    Email Address
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jordan@example.com"
                    required
                    className="w-full h-11 px-3.5 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold"
                  />
                </div>

                <div>
                  <label htmlFor="res-notes" className="block text-xs font-medium text-cream-soft mb-2">
                    Special Requests or Occasion <span className="text-cream-muted font-normal">(optional)</span>
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Anniversary celebration, dietary allergies, high chair..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-[#f3a683]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors cursor-pointer"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </section>
        </div>

        {/* Saved Upcoming Reservations */}
        {reservations.length > 0 && (
          <section className="mt-16 pt-12 border-t border-[#24201c]">
            <h2 className="font-display text-3xl font-medium text-cream mb-6">
              Your Upcoming Reservations
            </h2>
            <div className="divide-y divide-[#24201c] border-y border-[#24201c]">
              {reservations.map((res) => (
                <div
                  key={res.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-base font-medium text-cream tabular-nums">
                      {res.date} at {res.time} · {res.guests} {res.guests === 1 ? 'Guest' : 'Guests'}
                    </p>
                    <p className="text-sm text-cream-muted">
                      {res.seating} · {res.name} · Ref {res.reference}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => cancelReservation(res.id)}
                    className="self-start sm:self-auto text-xs font-medium text-cream-muted hover:text-[#f3a683] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Cancel Reservation
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
