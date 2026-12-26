import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { MENU_ITEMS } from '../data/restaurant';
import type {
  CartItem,
  CompletedOrder,
  MenuItem,
  PageRoute,
  TableReservation,
} from '../types';

const CART_STORAGE_KEY = 'ember_oak_cart_v1';
const RESERVATIONS_STORAGE_KEY = 'ember_oak_reservations_v1';
const ORDERS_STORAGE_KEY = 'ember_oak_orders_v1';

interface ToastState {
  message: string;
  actionLabel?: string;
  actionRoute?: PageRoute;
}

interface StoreContextValue {
  route: PageRoute;
  navigate: (nextRoute: PageRoute) => void;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (item: MenuItem, quantity?: number, selectedOption?: string, notes?: string) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeFromCart: (cartKey: string) => void;
  clearCart: () => void;
  reservations: TableReservation[];
  addReservation: (data: Omit<TableReservation, 'id' | 'reference' | 'createdAt'>) => TableReservation;
  cancelReservation: (id: string) => void;
  orders: CompletedOrder[];
  placeOrder: (data: Omit<CompletedOrder, 'id' | 'orderNumber' | 'createdAt'>) => CompletedOrder;
  toast: ToastState | null;
  dismissToast: () => void;
  selectedDish: MenuItem | null;
  openDishModal: (item: MenuItem) => void;
  closeDishModal: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'menu') return 'menu';
  if (hash === 'book') return 'book';
  if (hash === 'cart') return 'cart';
  return 'home';
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = readStorage<CartItem[]>(CART_STORAGE_KEY, []);
    return saved.map((entry) => {
      const freshItem = MENU_ITEMS.find((m) => m.id === entry.item.id);
      return freshItem ? { ...entry, item: { ...entry.item, image: freshItem.image } } : entry;
    });
  });
  const [reservations, setReservations] = useState<TableReservation[]>(() =>
    readStorage<TableReservation[]>(RESERVATIONS_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<CompletedOrder[]>(() =>
    readStorage<CompletedOrder[]>(ORDERS_STORAGE_KEY, [])
  );
  const [toast, setToast] = useState<ToastState | null>(null);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RESERVATIONS_STORAGE_KEY, JSON.stringify(reservations));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [reservations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((nextRoute: PageRoute) => {
    const targetHash = nextRoute === 'home' ? '#/' : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(nextRoute);
    setSelectedDish(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addToCart = useCallback(
    (item: MenuItem, quantity = 1, selectedOption?: string, notes?: string) => {
      const normalizedOption = selectedOption?.trim() || item.options?.[0] || '';
      const normalizedNotes = notes?.trim() || '';
      const cartKey = `${item.id}__${normalizedOption}__${normalizedNotes}`;

      setCart((prev) => {
        const existingIndex = prev.findIndex((entry) => entry.cartKey === cartKey);
        if (existingIndex >= 0) {
          return prev.map((entry, idx) =>
            idx === existingIndex ? { ...entry, quantity: entry.quantity + quantity } : entry
          );
        }
        return [
          ...prev,
          {
            cartKey,
            item,
            quantity,
            selectedOption: normalizedOption || undefined,
            notes: normalizedNotes || undefined,
          },
        ];
      });

      setToast({
        message: `Added ${quantity > 1 ? `${quantity} × ` : ''}${item.name} to your cart.`,
        actionLabel: 'View Cart',
        actionRoute: 'cart',
      });
    },
    []
  );

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.cartKey === cartKey ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((cartKey: string) => {
    setCart((prev) => prev.filter((entry) => entry.cartKey !== cartKey));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const addReservation = useCallback(
    (data: Omit<TableReservation, 'id' | 'reference' | 'createdAt'>): TableReservation => {
      const num = Math.floor(1000 + Math.random() * 9000);
      const record: TableReservation = {
        ...data,
        id: `res_${Date.now()}`,
        reference: `EO-RES-${num}`,
        createdAt: new Date().toISOString(),
      };
      setReservations((prev) => [record, ...prev]);
      setToast({
        message: `Table confirmed for ${data.guests} ${data.guests === 1 ? 'guest' : 'guests'} on ${data.date}.`,
      });
      return record;
    },
    []
  );

  const cancelReservation = useCallback((id: string) => {
    setReservations((prev) => prev.filter((res) => res.id !== id));
    setToast({ message: 'Reservation cancelled.' });
  }, []);

  const placeOrder = useCallback(
    (data: Omit<CompletedOrder, 'id' | 'orderNumber' | 'createdAt'>): CompletedOrder => {
      const num = Math.floor(1000 + Math.random() * 9000);
      const order: CompletedOrder = {
        ...data,
        id: `ord_${Date.now()}`,
        orderNumber: `EO-${num}`,
        createdAt: new Date().toISOString(),
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setToast({ message: `Order ${order.orderNumber} received by the kitchen.` });
      return order;
    },
    []
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      route,
      navigate,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      reservations,
      addReservation,
      cancelReservation,
      orders,
      placeOrder,
      toast,
      dismissToast: () => setToast(null),
      selectedDish,
      openDishModal: (item) => setSelectedDish(item),
      closeDishModal: () => setSelectedDish(null),
    }),
    [
      route,
      navigate,
      cart,
      cartCount,
      cartSubtotal,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      reservations,
      addReservation,
      cancelReservation,
      orders,
      placeOrder,
      toast,
      selectedDish,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
