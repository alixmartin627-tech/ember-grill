import { Minus, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/restaurant';
import type { MenuItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface DishCardProps {
  item: MenuItem;
  showChefNote?: boolean;
}

export function DishCard({ item, showChefNote = false }: DishCardProps) {
  const { cart, addToCart, updateQuantity, openDishModal } = useStore();

  const matchingItems = cart.filter((entry) => entry.item.id === item.id);
  const totalInCart = matchingItems.reduce((sum, entry) => sum + entry.quantity, 0);
  const defaultOption = item.options?.[0] || '';
  const defaultCartKey = `${item.id}__${defaultOption}__`;
  const hasSimpleDefaultEntry = matchingItems.some((entry) => entry.cartKey === defaultCartKey);

  return (
    <article className="group flex flex-col bg-[#161513] border border-[#26221d] rounded-sm overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#3e352b]">
      <button
        type="button"
        onClick={() => openDishModal(item)}
        className="relative block w-full aspect-[4/3] overflow-hidden text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-gold"
        aria-label={`View details and customize ${item.name}`}
      >
        <ResilientImage
          src={item.image}
          alt={item.imageAlt}
          fallbackTitle={item.name}
          containerClassName="w-full h-full"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161513]/90 to-transparent" />
      </button>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-2 text-xs text-cream-muted mb-2">
          <span>{item.category}</span>
          <span aria-hidden="true">·</span>
          <span>{item.prepTime}</span>
        </div>

        <div className="flex items-baseline justify-between gap-4">
          <button
            type="button"
            onClick={() => openDishModal(item)}
            className="text-left font-display text-2xl font-semibold leading-tight text-cream hover:text-amber-gold transition-colors cursor-pointer"
          >
            {item.name}
          </button>
          <span className="text-base font-semibold text-amber-gold tabular-nums whitespace-nowrap shrink-0">
            {formatCurrency(item.price)}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-cream-soft">
          {item.description}
        </p>

        {showChefNote && (
          <p className="mt-3 text-xs leading-relaxed text-cream-muted">
            {item.chefNote}
          </p>
        )}

        <div className="mt-auto pt-6">
          <div className="pt-5 flex items-center justify-between gap-4 border-t border-[#24201c]">
          <button
            type="button"
            onClick={() => openDishModal(item)}
            className="text-xs font-medium tracking-wide text-cream-muted hover:text-cream transition-colors whitespace-nowrap shrink-0 cursor-pointer underline underline-offset-4 decoration-[#3e352b] hover:decoration-amber-gold"
          >
            Customize
          </button>

          {totalInCart > 0 && hasSimpleDefaultEntry && matchingItems.length === 1 ? (
            <div className="inline-flex items-center border border-[#3e352b] rounded-sm bg-[#0f0f0f]">
              <button
                type="button"
                onClick={() => updateQuantity(defaultCartKey, -1)}
                aria-label={`Remove one ${item.name}`}
                className="w-9 h-9 flex items-center justify-center text-cream-soft hover:text-amber-gold transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-semibold text-cream tabular-nums">
                {totalInCart}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(defaultCartKey, 1)}
                aria-label={`Add one more ${item.name}`}
                className="w-9 h-9 flex items-center justify-center text-cream-soft hover:text-amber-gold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(item, 1, item.options?.[0])}
              className="px-4 py-2 text-xs font-semibold tracking-wide bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-gold"
            >
              {totalInCart > 0 ? `Add Another (${totalInCart})` : 'Add to Cart'}
            </button>
          )}
          </div>
        </div>
      </div>
    </article>
  );
}
