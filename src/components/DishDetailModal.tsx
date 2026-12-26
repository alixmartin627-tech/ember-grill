import { Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatCurrency } from '../data/restaurant';
import { ResilientImage } from './ResilientImage';

export function DishDetailModal() {
  const { selectedDish, closeDishModal, addToCart } = useStore();
  const [selectedOption, setSelectedOption] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (selectedDish) {
      setSelectedOption(selectedDish.options?.[0] ?? '');
      setQuantity(1);
      setNotes('');
    }
  }, [selectedDish]);

  useEffect(() => {
    if (!selectedDish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDishModal();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [selectedDish, closeDishModal]);

  if (!selectedDish) return null;

  const lineTotal = selectedDish.price * quantity;

  const handleConfirmAdd = () => {
    addToCart(selectedDish, quantity, selectedOption, notes);
    closeDishModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={closeDishModal}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#161513] border border-[#2f2923] rounded-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeDishModal}
          aria-label="Close dish details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-sm bg-[#0f0f0f]/80 text-cream border border-[#2c2722] hover:border-amber-gold hover:text-amber-gold transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/9] w-full">
          <ResilientImage
            src={selectedDish.image}
            alt={selectedDish.imageAlt}
            fallbackTitle={selectedDish.name}
            containerClassName="w-full h-full"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-cream-muted mb-2">
            <span>{selectedDish.category}</span>
            <span aria-hidden="true">·</span>
            <span>Ready in {selectedDish.prepTime}</span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h2
              id="dish-modal-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-cream"
            >
              {selectedDish.name}
            </h2>
            <span className="text-xl font-semibold text-amber-gold tabular-nums shrink-0">
              {formatCurrency(selectedDish.price)}
            </span>
          </div>

          <p className="mt-3 text-sm sm:text-base leading-relaxed text-cream-soft">
            {selectedDish.description}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-cream-muted">
            {selectedDish.chefNote}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-cream-muted">
            {selectedDish.details.map((detail, idx) => (
              <span key={detail} className="inline-flex items-center gap-3">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{detail}</span>
              </span>
            ))}
          </div>

          {selectedDish.options && selectedDish.options.length > 0 && (
            <div className="mt-6 pt-6 border-t border-[#26221d]">
              <p className="text-sm font-medium text-cream mb-3">
                {selectedDish.optionLabel ?? 'Preference'}
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedDish.options.map((opt) => {
                  const active = selectedOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-amber-gold text-[#0f0f0f] border-amber-gold font-semibold'
                          : 'bg-[#0f0f0f] text-cream-soft border-[#2f2923] hover:border-amber-gold/60'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-6">
            <label
              htmlFor="dish-special-notes"
              className="block text-sm font-medium text-cream mb-2"
            >
              Special instructions <span className="text-cream-muted font-normal">(optional)</span>
            </label>
            <textarea
              id="dish-special-notes"
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Allergies, sauce on the side, or extra seasoning..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold resize-none"
            />
          </div>

          <div className="mt-8 pt-6 border-t border-[#26221d] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="inline-flex items-center justify-between sm:justify-start border border-[#2f2923] rounded-sm bg-[#0f0f0f] h-11">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-11 h-11 flex items-center justify-center text-cream-soft hover:text-amber-gold transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-cream tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-11 h-11 flex items-center justify-center text-cream-soft hover:text-amber-gold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleConfirmAdd}
              className="flex-1 sm:flex-none px-7 py-3 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            >
              Add to Cart — {formatCurrency(lineTotal)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
