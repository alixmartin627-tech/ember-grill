import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { ResilientImage } from '../components/ResilientImage';
import { useStore } from '../context/StoreContext';
import { DELIVERY_FEE, RESTAURANT_INFO, TAX_RATE, formatCurrency } from '../data/restaurant';
import type { CompletedOrder } from '../types';

const TIP_OPTIONS = [
  { label: 'No Tip', value: 0 },
  { label: '15%', value: 0.15 },
  { label: '18%', value: 0.18 },
  { label: '20%', value: 0.2 },
];

export function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateQuantity,
    removeFromCart,
    clearCart,
    navigate,
    placeOrder,
    orders,
  } = useStore();

  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [tipRate, setTipRate] = useState<number>(0.15);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupTime, setPickupTime] = useState('As soon as ready (20–25 min)');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<CompletedOrder | null>(null);

  const deliveryFee = orderType === 'delivery' && cart.length > 0 ? DELIVERY_FEE : 0;
  const tax = cartSubtotal * TAX_RATE;
  const tip = cartSubtotal * tipRate;
  const grandTotal = cartSubtotal + tax + deliveryFee + tip;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (!customerName.trim() || !customerPhone.trim()) {
      setError('Please enter your name and phone number to submit your order.');
      return;
    }
    if (orderType === 'delivery' && !address.trim()) {
      setError('Please provide a delivery street address in Austin.');
      return;
    }
    setError('');
    const order = placeOrder({
      orderType,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: orderType === 'delivery' ? address.trim() : undefined,
      pickupTime: orderType === 'pickup' ? pickupTime : undefined,
      items: cart,
      subtotal: cartSubtotal,
      tax,
      deliveryFee,
      tip,
      total: grandTotal,
    });
    setConfirmedOrder(order);
    setCustomerName('');
    setCustomerPhone('');
    setAddress('');
  };

  if (confirmedOrder) {
    return (
      <div className="pt-28 sm:pt-32 pb-24 bg-charcoal min-h-[85vh]">
        <div className="max-w-2xl mx-auto px-5 sm:px-8">
          <div className="bg-[#161513] border border-[#26221d] rounded-sm p-8 sm:p-10">
            <CheckCircle2 className="w-10 h-10 text-amber-gold mb-4" strokeWidth={1.75} />
            <p className="text-xs font-medium tracking-wide text-amber-gold mb-1">
              Order {confirmedOrder.orderNumber} Confirmed
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-cream">
              The oak grill is fired.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-cream-soft">
              Thank you, {confirmedOrder.customerName}. Your{' '}
              {confirmedOrder.orderType === 'pickup'
                ? `pickup order will be ready at ${RESTAURANT_INFO.shortAddress}.`
                : `delivery order is being prepared for ${confirmedOrder.address}.`}
            </p>

            <div className="mt-8 border-t border-[#26221d] pt-6 space-y-3">
              {confirmedOrder.items.map((entry) => (
                <div key={entry.cartKey} className="flex items-baseline justify-between gap-4 text-sm">
                  <div className="text-cream-soft">
                    <span className="tabular-nums font-medium text-cream">{entry.quantity} ×</span>{' '}
                    {entry.item.name}
                    {entry.selectedOption && (
                      <span className="text-cream-muted"> · {entry.selectedOption}</span>
                    )}
                  </div>
                  <span className="tabular-nums text-cream shrink-0">
                    {formatCurrency(entry.item.price * entry.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <dl className="mt-6 pt-5 border-t border-[#26221d] space-y-2 text-sm">
              <div className="flex justify-between text-cream-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatCurrency(confirmedOrder.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-cream-muted">
                <dt>Tax (8.25%)</dt>
                <dd className="tabular-nums">{formatCurrency(confirmedOrder.tax)}</dd>
              </div>
              {confirmedOrder.deliveryFee > 0 && (
                <div className="flex justify-between text-cream-muted">
                  <dt>Delivery Fee</dt>
                  <dd className="tabular-nums">{formatCurrency(confirmedOrder.deliveryFee)}</dd>
                </div>
              )}
              {confirmedOrder.tip > 0 && (
                <div className="flex justify-between text-cream-muted">
                  <dt>Kitchen &amp; Staff Tip</dt>
                  <dd className="tabular-nums">{formatCurrency(confirmedOrder.tip)}</dd>
                </div>
              )}
              <div className="flex justify-between pt-3 border-t border-[#26221d] text-base font-semibold text-cream">
                <dt>Total Paid at {confirmedOrder.orderType === 'pickup' ? 'Counter' : 'Door'}</dt>
                <dd className="tabular-nums text-amber-gold">{formatCurrency(confirmedOrder.total)}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setConfirmedOrder(null);
                  navigate('menu');
                }}
                className="px-6 py-3 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Order Again
              </button>
              <button
                type="button"
                onClick={() => navigate('home')}
                className="px-4 py-3 text-sm font-medium text-cream-soft hover:text-amber-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Return Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-charcoal min-h-[85vh]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#24201c]">
          <div>
            <p className="text-sm text-amber-gold font-medium mb-2">Online Ordering</p>
            <h1 className="font-display text-5xl sm:text-6xl font-medium leading-[1.05] text-cream">
              Order Cart
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="self-start sm:self-auto text-xs font-medium text-cream-muted hover:text-[#f3a683] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          )}
        </header>

        {cart.length === 0 ? (
          <div className="py-20 text-center max-w-md mx-auto">
            <div className="w-14 h-14 mx-auto mb-5 rounded-sm bg-[#161513] border border-[#26221d] flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-amber-gold/80" strokeWidth={1.5} />
            </div>
            <h2 className="font-display text-3xl font-medium text-cream">
              Your cart is currently empty
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream-muted">
              Explore our wood-fired ribeye, smoky truffle wagyu burger, honey buffalo wings, and loaded truffle fries.
            </p>
            <button
              type="button"
              onClick={() => navigate('menu')}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors cursor-pointer"
            >
              Browse Full Menu
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Cart Items List */}
            <section className="lg:col-span-7 space-y-1">
              <p className="text-xs text-cream-muted mb-4 tabular-nums">
                {cartCount} {cartCount === 1 ? 'item' : 'items'} prepared fresh at {RESTAURANT_INFO.shortAddress}
              </p>

              <div className="divide-y divide-[#24201c] border-y border-[#24201c]">
                {cart.map((entry) => (
                  <div
                    key={entry.cartKey}
                    className="py-6 flex flex-col sm:flex-row gap-5 sm:items-center"
                  >
                    <ResilientImage
                      src={entry.item.image}
                      alt={entry.item.imageAlt}
                      fallbackTitle={entry.item.name}
                      containerClassName="w-full sm:w-28 aspect-[4/3] rounded-sm shrink-0 border border-[#26221d]"
                      className="w-full h-full object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-display text-2xl font-semibold text-cream leading-tight">
                          {entry.item.name}
                        </h2>
                        <span className="text-base font-semibold text-cream tabular-nums shrink-0">
                          {formatCurrency(entry.item.price * entry.quantity)}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-cream-muted tabular-nums">
                        {formatCurrency(entry.item.price)} each
                        {entry.selectedOption && (
                          <>
                            <span className="mx-1.5" aria-hidden="true">·</span>
                            <span className="text-cream-soft">{entry.selectedOption}</span>
                          </>
                        )}
                      </p>

                      {entry.notes && (
                        <p className="mt-1.5 text-xs text-amber-gold/90">
                          Note: {entry.notes}
                        </p>
                      )}

                      <div className="mt-4 flex items-center justify-between gap-4">
                        <div className="inline-flex items-center border border-[#2f2923] rounded-sm bg-[#161513]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.cartKey, -1)}
                            aria-label={`Decrease quantity of ${entry.item.name}`}
                            className="w-9 h-9 flex items-center justify-center text-cream-soft hover:text-amber-gold transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-semibold text-cream tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(entry.cartKey, 1)}
                            aria-label={`Increase quantity of ${entry.item.name}`}
                            className="w-9 h-9 flex items-center justify-center text-cream-soft hover:text-amber-gold transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(entry.cartKey)}
                          className="inline-flex items-center gap-1.5 text-xs text-cream-muted hover:text-[#f3a683] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => navigate('menu')}
                  className="text-sm font-medium text-amber-gold hover:text-amber-gold-hover underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Continue Adding Dishes
                </button>
              </div>
            </section>

            {/* Summary & Checkout Panel */}
            <aside className="lg:col-span-5 bg-[#161513] border border-[#26221d] rounded-sm p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="font-display text-3xl font-medium text-cream mb-5">
                Order Summary
              </h2>

              <form onSubmit={handleCheckout} className="space-y-5" noValidate>
                {/* Fulfillment Toggle */}
                <div className="grid grid-cols-2 gap-1 p-1 bg-[#0f0f0f] border border-[#26221d] rounded-sm">
                  <button
                    type="button"
                    onClick={() => setOrderType('pickup')}
                    className={`py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                      orderType === 'pickup'
                        ? 'bg-amber-gold text-[#0f0f0f] font-semibold'
                        : 'text-cream-soft hover:text-cream'
                    }`}
                  >
                    Pickup (Free)
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                      orderType === 'delivery'
                        ? 'bg-amber-gold text-[#0f0f0f] font-semibold'
                        : 'text-cream-soft hover:text-cream'
                    }`}
                  >
                    Delivery (+$4.50)
                  </button>
                </div>

                {/* Tip Selector */}
                <div>
                  <p className="text-xs font-medium text-cream-soft mb-2">Kitchen &amp; Staff Tip</p>
                  <div className="grid grid-cols-4 gap-2">
                    {TIP_OPTIONS.map((opt) => {
                      const active = tipRate === opt.value;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => setTipRate(opt.value)}
                          className={`py-2 text-xs font-medium rounded-sm border transition-colors cursor-pointer tabular-nums ${
                            active
                              ? 'bg-amber-gold text-[#0f0f0f] border-amber-gold font-semibold'
                              : 'bg-[#0f0f0f] text-cream-soft border-[#2f2923] hover:border-amber-gold/60'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-3 pt-2 border-t border-[#26221d]">
                  <div>
                    <label htmlFor="ord-name" className="block text-xs text-cream-soft mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="ord-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full h-10 px-3 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="ord-phone" className="block text-xs text-cream-soft mb-1.5">
                      Phone Number
                    </label>
                    <input
                      id="ord-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="(512) 555-0194"
                      required
                      className="w-full h-10 px-3 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold"
                    />
                  </div>
                  {orderType === 'pickup' ? (
                    <div>
                      <label htmlFor="ord-pickup-time" className="block text-xs text-cream-soft mb-1.5">
                        Pickup Timing
                      </label>
                      <select
                        id="ord-pickup-time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full h-10 px-3 text-sm bg-[#0f0f0f] text-cream border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold"
                      >
                        <option>As soon as ready (20–25 min)</option>
                        <option>In 45 minutes</option>
                        <option>In 1 hour</option>
                        <option>Later today (6:30 PM)</option>
                        <option>Later today (8:00 PM)</option>
                      </select>
                    </div>
                  ) : (
                    <div>
                      <label htmlFor="ord-address" className="block text-xs text-cream-soft mb-1.5">
                        Austin Delivery Address
                      </label>
                      <input
                        id="ord-address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street address, Apt / Suite"
                        required
                        className="w-full h-10 px-3 text-sm bg-[#0f0f0f] text-cream placeholder:text-cream-muted/60 border border-[#2f2923] rounded-sm focus:outline-none focus:border-amber-gold"
                      />
                    </div>
                  )}
                </div>

                {/* Price Breakdown */}
                <dl className="pt-4 border-t border-[#26221d] space-y-2.5 text-sm">
                  <div className="flex justify-between text-cream-soft">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums">{formatCurrency(cartSubtotal)}</dd>
                  </div>
                  <div className="flex justify-between text-cream-muted">
                    <dt>Texas Sales Tax (8.25%)</dt>
                    <dd className="tabular-nums">{formatCurrency(tax)}</dd>
                  </div>
                  {orderType === 'delivery' && (
                    <div className="flex justify-between text-cream-muted">
                      <dt>Delivery Fee</dt>
                      <dd className="tabular-nums">{formatCurrency(deliveryFee)}</dd>
                    </div>
                  )}
                  <div className="flex justify-between text-cream-muted">
                    <dt>Tip ({Math.round(tipRate * 100)}%)</dt>
                    <dd className="tabular-nums">{formatCurrency(tip)}</dd>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#26221d] text-lg font-semibold text-cream">
                    <dt>Total</dt>
                    <dd className="tabular-nums text-amber-gold">{formatCurrency(grandTotal)}</dd>
                  </div>
                </dl>

                {error && (
                  <p role="alert" className="text-sm text-[#f3a683]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 text-sm font-semibold bg-amber-gold text-[#0f0f0f] rounded-sm hover:bg-amber-gold-hover transition-colors cursor-pointer tabular-nums"
                >
                  Place Order — {formatCurrency(grandTotal)}
                </button>
                <p className="text-center text-xs text-cream-muted">
                  Pay on {orderType === 'pickup' ? 'pickup' : 'delivery'} · {RESTAURANT_INFO.hours}
                </p>
              </form>
            </aside>
          </div>
        )}

        {/* Recent Orders History */}
        {orders.length > 0 && (
          <section className="mt-20 pt-12 border-t border-[#24201c]">
            <h2 className="font-display text-3xl font-medium text-cream mb-6">
              Recent Orders
            </h2>
            <div className="divide-y divide-[#24201c] border-y border-[#24201c]">
              {orders.slice(0, 5).map((ord) => (
                <div
                  key={ord.id}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="text-cream font-medium">
                      Order {ord.orderNumber} ·{' '}
                      <span className="capitalize">{ord.orderType}</span>
                    </p>
                    <p className="text-xs text-cream-muted mt-1">
                      {ord.items.reduce((sum, i) => sum + i.quantity, 0)} items · {ord.customerName}
                    </p>
                  </div>
                  <span className="font-semibold text-amber-gold tabular-nums">
                    {formatCurrency(ord.total)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
