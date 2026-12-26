import { Check, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function Toast() {
  const { toast, dismissToast, navigate } = useStore();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm w-[calc(100vw-2.5rem)] bg-[#1d1b18] border border-amber-gold/40 rounded-sm shadow-2xl px-4 py-3.5 flex items-center gap-3"
    >
      <Check className="w-4 h-4 text-amber-gold shrink-0" strokeWidth={2.5} />
      <p className="text-sm text-cream flex-1 leading-snug">{toast.message}</p>
      {toast.actionLabel && toast.actionRoute && (
        <button
          type="button"
          onClick={() => {
            navigate(toast.actionRoute!);
            dismissToast();
          }}
          className="text-xs font-semibold text-amber-gold hover:text-amber-gold-hover whitespace-nowrap shrink-0 underline underline-offset-4 cursor-pointer"
        >
          {toast.actionLabel}
        </button>
      )}
      <button
        type="button"
        onClick={dismissToast}
        aria-label="Dismiss notification"
        className="text-cream-muted hover:text-cream transition-colors shrink-0 cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
