import { ArrowRight, Clock, MapPin, Phone, Star } from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { CUSTOMER_REVIEWS, MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurant';

export function HomePage() {
  const { navigate } = useStore();

  return (
    <div className="bg-charcoal">
      {/* Hero Banner */}
      <section className="relative min-h-[88vh] flex items-end pt-28 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={RESTAURANT_INFO.heroImage}
            alt="Glowing post-oak wood embers and flames beneath heavy iron grates inside Ember & Oak Grill"
            fallbackTitle="Ember & Oak Grill"
            containerClassName="w-full h-full"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-[#0f0f0f]/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f0f0f]/80 via-[#0f0f0f]/35 to-transparent" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full">
          <div className="max-w-2xl">
            <p className="text-sm tracking-wide text-amber-gold font-medium mb-4">
              {RESTAURANT_INFO.shortAddress}
              <span className="mx-2 text-cream-muted/70" aria-hidden="true">·</span>
              {RESTAURANT_INFO.hours}
            </p>

            <h1 className="font-display text-[clamp(2.85rem,6vw,5rem)] font-medium leading-[1.03] tracking-tight text-cream [text-wrap:balance]">
              Fire, oak, and prime wagyu crafted to order.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-cream-soft max-w-xl">
              An intimate Austin grill house dedicated to double wagyu burgers, post-oak seared prime ribeye, and unhurried evening hospitality.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => navigate('menu')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal"
              >
                Explore Full Menu
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate('book')}
                className="py-2 text-sm font-medium text-cream border-b border-cream/40 hover:text-amber-gold hover:border-amber-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Table
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Plates */}
      <section className="py-20 sm:py-28 border-t border-[#1e1b18]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-xl">
              <p className="text-sm text-amber-gold font-medium mb-2">From the Hearth</p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium leading-tight text-cream [text-wrap:balance]">
                Signature Plates
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('menu')}
              className="self-start md:self-auto inline-flex items-center gap-2 text-sm font-medium text-cream-soft hover:text-amber-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MENU_ITEMS.map((item) => (
              <DishCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-20 sm:py-24 bg-[#141311] border-y border-[#24201c]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div>
              <p className="text-sm text-amber-gold font-medium mb-2">Guest Reflections</p>
              <h2 className="font-display text-4xl sm:text-5xl font-medium leading-tight text-cream">
                Loved Around West Avenue
              </h2>
            </div>
            <div className="flex items-center gap-3 text-sm text-cream-soft">
              <div className="flex items-center gap-1 text-amber-gold" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-gold" />
                ))}
              </div>
              <span className="tabular-nums font-medium text-cream">4.9 / 5</span>
              <span className="text-cream-muted">· Verified Guests</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {CUSTOMER_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="flex flex-col justify-between pb-8 md:pb-0 border-b md:border-b-0 md:border-r border-[#26221d] last:border-0 md:pr-8 last:md:pr-0"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-gold mb-4" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-amber-gold" />
                    ))}
                  </div>
                  <blockquote className="font-display text-2xl leading-snug text-cream font-normal">
                    “{review.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-5 border-t border-[#221f1b]">
                  <p className="text-sm font-semibold text-cream">{review.author}</p>
                  <p className="mt-1 text-xs text-cream-muted">
                    {review.role} · {review.date}
                  </p>
                  <p className="mt-1 text-xs text-amber-gold/90">
                    Ordered: {review.dishOrdered}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Location & Dining Room */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7">
              <ResilientImage
                src={RESTAURANT_INFO.diningRoomImage}
                alt="Candlelit oak dining room at Ember & Oak Grill with warm brass pendant lighting and open wood-fired hearth"
                fallbackTitle="Ember & Oak Dining Room"
                containerClassName="w-full h-full min-h-[300px] aspect-[4/3] lg:aspect-auto rounded-sm border border-[#26221d]"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center bg-[#161513] border border-[#26221d] rounded-sm p-8 sm:p-10">
              <p className="text-sm text-amber-gold font-medium mb-2">Visit Us</p>
              <h2 className="font-display text-4xl font-medium leading-tight text-cream [text-wrap:balance]">
                Gather by the Hearth
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-cream-soft">
                Whether joining us for a midday wagyu burger or a candlelit dinner beside the oak fire, every table is served with quiet warmth and unhurried pacing.
              </p>

              <dl className="mt-8 space-y-4 text-sm border-t border-[#26221d] pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-amber-gold mt-0.5 shrink-0" />
                  <div>
                    <dt className="sr-only">Address</dt>
                    <dd className="text-cream font-medium">{RESTAURANT_INFO.shortAddress}</dd>
                    <dd className="text-xs text-cream-muted mt-0.5">Austin, Texas 78701 · Complimentary evening valet</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-gold mt-0.5 shrink-0" />
                  <div>
                    <dt className="sr-only">Opening Hours</dt>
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

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('book')}
                  className="px-6 py-3 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book a Table
                </button>
                <button
                  type="button"
                  onClick={() => navigate('cart')}
                  className="px-4 py-3 text-sm font-medium text-cream-soft hover:text-amber-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Order for Pickup
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
