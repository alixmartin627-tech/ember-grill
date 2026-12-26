export type PageRoute = 'home' | 'menu' | 'book' | 'cart';

export type MenuCategory = 'All' | 'Burgers' | 'Steaks' | 'Starters' | 'Sides';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  description: string;
  chefNote: string;
  details: string[];
  image: string;
  imageAlt: string;
  prepTime: string;
  optionLabel?: string;
  options?: string[];
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  quantity: number;
  selectedOption?: string;
  notes?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  dishOrdered: string;
  quote: string;
}

export interface TableReservation {
  id: string;
  reference: string;
  date: string;
  time: string;
  guests: number;
  seating: 'Main Dining Room' | 'Hearth Counter' | 'Covered Patio';
  name: string;
  email: string;
  phone: string;
  specialRequests: string;
  createdAt: string;
}

export interface CompletedOrder {
  id: string;
  orderNumber: string;
  orderType: 'pickup' | 'delivery';
  customerName: string;
  customerPhone: string;
  address?: string;
  pickupTime?: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  tip: number;
  total: number;
  createdAt: string;
}
