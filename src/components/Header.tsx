import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import type { PageRoute } from '../types';

const NAV_ITEMS: { route: Exclude<PageRoute, 'cart'>; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'menu', label: 'Full Menu' },
  { route: 'book', label: 'Book a Table' },
];

export function Header() {
  const { route, navigate, cartCount } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = (target: PageRoute) => {
    navigate(target);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen || route !== 'home'
          ? 'bg-[#0f0f0f]/95 backdrop-blur-md border-b border-[#2c2722]'
          : 'bg-gradient-to-b from-[#0f0f0f]/85 via-[#0f0f0f]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => handleNavigate('home')}
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-wide text-cream hover:text-amber-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal rounded-sm"
        >
          Ember &amp; Oak Grill
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavigate(item.route)}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold rounded-sm ${
                  active ? 'text-amber-gold' : 'text-cream-soft hover:text-cream'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1px] bg-amber-gold transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavigate('cart')}
            aria-label={`Order Cart with ${cartCount} items`}
            className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-sm font-semibold rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal ${
              route === 'cart'
                ? 'bg-amber-gold-hover text-[#0f0f0f]'
                : 'bg-amber-gold text-[#0f0f0f] hover:bg-amber-gold-hover'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span className="hidden sm:inline">Order Cart</span>
            <span className="tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-cream border border-[#2c2722] rounded-sm hover:border-amber-gold transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#141311] border-t border-[#2c2722] px-5 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = route === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNavigate(item.route)}
                className={`w-full text-left py-3 px-2 text-base font-medium border-b border-[#23201c] transition-colors cursor-pointer ${
                  active ? 'text-amber-gold' : 'text-cream-soft hover:text-cream'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNavigate('cart')}
            className="w-full text-left py-3 px-2 text-base font-medium text-amber-gold cursor-pointer"
          >
            Order Cart ({cartCount})
          </button>
        </nav>
      )}
    </header>
  );
}
