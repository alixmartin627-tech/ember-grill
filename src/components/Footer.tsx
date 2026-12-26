import { useStore } from '../context/StoreContext';
import { RESTAURANT_INFO } from '../data/restaurant';

export function Footer() {
  const { navigate } = useStore();

  return (
    <footer className="bg-[#0b0a09] border-t border-[#24201c]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-3xl font-semibold text-cream hover:text-amber-gold transition-colors cursor-pointer"
            >
              {RESTAURANT_INFO.name}
            </button>
            <p className="mt-4 text-sm leading-relaxed text-cream-muted max-w-sm">
              {RESTAURANT_INFO.tagline} Post-oak fire, prime American cuts, and unhurried dining in downtown Austin.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h3 className="font-display text-lg font-medium text-cream mb-3">
              Visit &amp; Hours
            </h3>
            <p className="text-cream-soft">{RESTAURANT_INFO.address}</p>
            <p className="text-cream-soft">{RESTAURANT_INFO.hours}</p>
            <p className="text-cream-muted">{RESTAURANT_INFO.lastSeating}</p>
            <p className="text-cream-muted pt-1">
              {RESTAURANT_INFO.phone} · {RESTAURANT_INFO.email}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-display text-lg font-medium text-cream mb-3">
              Explore
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('home')}
                  className="text-cream-muted hover:text-amber-gold transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('menu')}
                  className="text-cream-muted hover:text-amber-gold transition-colors cursor-pointer"
                >
                  Full Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('book')}
                  className="text-cream-muted hover:text-amber-gold transition-colors cursor-pointer"
                >
                  Book a Table
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('cart')}
                  className="text-cream-muted hover:text-amber-gold transition-colors cursor-pointer"
                >
                  Order Cart
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#1e1b18] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream-muted">
          <p>© 2026 {RESTAURANT_INFO.name}. All rights reserved.</p>
          <p>{RESTAURANT_INFO.shortAddress} · {RESTAURANT_INFO.hours}</p>
        </div>
      </div>
    </footer>
  );
}
