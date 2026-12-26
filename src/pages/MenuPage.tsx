import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DishCard } from '../components/DishCard';
import { useStore } from '../context/StoreContext';
import { MENU_ITEMS, RESTAURANT_INFO, formatCurrency } from '../data/restaurant';
import type { MenuCategory } from '../types';

const CATEGORIES: MenuCategory[] = ['All', 'Burgers', 'Steaks', 'Starters', 'Sides'];

export function MenuPage() {
  const { navigate, cartCount, cartSubtotal } = useStore();
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-charcoal min-h-[85vh]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Page Heading */}
        <header className="max-w-2xl">
          <p className="text-sm text-amber-gold font-medium mb-2">
            {RESTAURANT_INFO.shortAddress} · {RESTAURANT_INFO.hours}
          </p>
          <h1 className="font-display text-5xl sm:text-6xl font-medium leading-[1.05] text-cream">
            Full Menu
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cream-soft">
            Every cut and burger is seared to order over seasoned Texas post-oak. Select any plate to choose temperature, spice level, or kitchen notes before adding to your order.
          </p>
        </header>

        {/* Interactive Filter Segmented Bar */}
        <div className="mt-10 pb-6 border-b border-[#24201c] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#161513] border border-[#26221d] rounded-sm"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-amber-gold text-[#0f0f0f] font-semibold'
                      : 'text-cream-soft hover:text-cream'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-cream-muted tabular-nums">
            Showing {filteredItems.length} {filteredItems.length === 1 ? 'plate' : 'plates'}
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <DishCard key={item.id} item={item} showChefNote />
          ))}
        </div>

        {/* Subtle Bottom Action Strip */}
        <div className="mt-16 pt-10 border-t border-[#24201c] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            {cartCount > 0 ? (
              <>
                <p className="font-display text-2xl text-cream">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
                </p>
                <p className="mt-1 text-sm text-cream-muted tabular-nums">
                  Current subtotal: {formatCurrency(cartSubtotal)} before tax
                </p>
              </>
            ) : (
              <>
                <p className="font-display text-2xl text-cream">
                  Prefer to dine beside the oak fire?
                </p>
                <p className="mt-1 text-sm text-cream-muted">
                  Tables available daily from 12:00 PM to 10:00 PM at {RESTAURANT_INFO.shortAddress}.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {cartCount > 0 ? (
              <button
                type="button"
                onClick={() => navigate('cart')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Proceed to Order Cart
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => navigate('book')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Table
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
