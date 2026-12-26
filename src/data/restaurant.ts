import heroEmberGrill from '../assets/images/hero_ember_grill_1798310133861.jpg';
import interiorDiningRoom from '../assets/images/interior_dining_room_1798310135299.jpg';
import dishTruffleBurger from '../assets/images/dish_truffle_burger_1798310133417.jpg';
import dishRibeyeSteak from '../assets/images/dish_ribeye_steak_1798310133267.jpg';
import dishHoneyWings from '../assets/images/dish_honey_wings_1798310134029.jpg';
import dishTruffleFries from '../assets/images/dish_truffle_fries_1798310136218.jpg';
import type { CustomerReview, MenuItem } from '../types';

export const RESTAURANT_INFO = {
  name: 'Ember & Oak Grill',
  tagline: 'Wood-fired craft in the heart of West Austin.',
  address: '742 West Avenue, Austin, TX 78701',
  shortAddress: '742 West Avenue, Austin, TX',
  hours: 'Open Daily 12 PM to 11 PM',
  hoursDetail: 'Monday – Sunday · 12:00 PM – 11:00 PM',
  lastSeating: 'Last kitchen order at 10:30 PM',
  phone: '(512) 555-0194',
  email: 'reservations@emberandoakgrill.com',
  heroImage: heroEmberGrill,
  diningRoomImage: interiorDiningRoom,
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'smoky-truffle-burger',
    name: 'Smoky Truffle Burger',
    category: 'Burgers',
    price: 16.5,
    description:
      'Double wagyu beef patty, aged cheddar, caramelized onions, black truffle aioli.',
    chefNote:
      'Griddled over glowing post-oak coals to lock in a mahogany crust, stacked inside a butter-toasted brioche bun and finished with flaky sea salt.',
    details: ['Double Wagyu Beef', 'Aged Sharp Cheddar', 'House Black Truffle Aioli'],
    image: dishTruffleBurger,
    imageAlt:
      'Smoky Truffle Burger with double wagyu beef patties, melted aged cheddar, caramelized onions, and black truffle aioli on a dark slate plate.',
    prepTime: '14–18 min',
    optionLabel: 'Preferred Temperature',
    options: ['Medium Rare', 'Medium', 'Medium Well', 'Well Done'],
  },
  {
    id: 'wood-fired-ribeye-steak',
    name: 'Wood-Fired Ribeye Steak',
    category: 'Steaks',
    price: 29.0,
    description:
      '12oz prime ribeye grilled over oak wood, garlic herb butter.',
    chefNote:
      'Wet-aged for 28 days and seared directly above live Texas post-oak embers, rested in roasted garlic, thyme, and cultured butter.',
    details: ['12oz USDA Prime', 'Post-Oak Fire Grilled', 'Garlic Herb Compound Butter'],
    image: dishRibeyeSteak,
    imageAlt:
      '12oz Wood-Fired Ribeye Steak sliced on a cast-iron skillet topped with melting garlic herb butter and charred rosemary.',
    prepTime: '20–25 min',
    optionLabel: 'Preferred Temperature',
    options: ['Rare', 'Medium Rare', 'Medium', 'Medium Well', 'Well Done'],
  },
  {
    id: 'crispy-honey-buffalo-wings',
    name: 'Crispy Honey Buffalo Wings',
    category: 'Starters',
    price: 12.5,
    description: '10 crispy wings tossed in spicy honey glaze.',
    chefNote:
      'Air-dried overnight for shatter-crisp skin, flash-fried and glazed in warm Hill Country wildflower honey infused with aged cayenne pepper.',
    details: ['10 Bone-In Wings', 'Wildflower Honey & Chili Glaze', 'House Herb Dip'],
    image: dishHoneyWings,
    imageAlt:
      'Ten crispy honey buffalo chicken wings glazed in spicy amber honey sauce on a dark stoneware platter.',
    prepTime: '12–15 min',
    optionLabel: 'Heat Level',
    options: ['Mild Honey', 'Signature Spicy', 'Extra Fiery'],
  },
  {
    id: 'loaded-truffle-fries',
    name: 'Loaded Truffle Fries',
    category: 'Sides',
    price: 8.5,
    description: 'Hand-cut fries, shaved parmesan, truffle oil.',
    chefNote:
      'Double-cooked Kennebec potatoes tossed hot from the fryer with aromatic black truffle oil, aged Parmigiano-Reggiano ribbons, and fresh thyme.',
    details: ['Hand-Cut Potatoes', 'Shaved Aged Parmesan', 'White & Black Truffle Oil'],
    image: dishTruffleFries,
    imageAlt:
      'Loaded Truffle Fries served in a dark charcoal stoneware bowl topped with shaved parmesan curls and fresh herbs.',
    prepTime: '8–12 min',
    optionLabel: 'Finishing Style',
    options: ['Classic Parmesan', 'Extra Truffle Oil', 'Lightly Salted'],
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Claire Beaumont',
    role: 'Austin Architecture Digest Reader',
    rating: 5,
    date: 'November 2026',
    dishOrdered: 'Wood-Fired Ribeye Steak',
    quote:
      'The post-oak aroma greets you before the door even swings shut. Our 12oz ribeye arrived sizzling in herb butter with a textbook medium-rare center and deep smoky crust.',
  },
  {
    id: 'rev-2',
    author: 'Marcus Delgado',
    role: 'Downtown Austin Local',
    rating: 5,
    date: 'October 2026',
    dishOrdered: 'Smoky Truffle Burger',
    quote:
      'Easily the finest burger on West Avenue. The double wagyu patty stays remarkably juicy, and the black truffle aioli balances the sweet caramelized onions without overpowering them.',
  },
  {
    id: 'rev-3',
    author: 'Hannah Lindstrom',
    role: 'Private Dining Guest',
    rating: 5,
    date: 'December 2026',
    dishOrdered: 'Crispy Honey Buffalo Wings & Fries',
    quote:
      'Booked a Friday hearth table for six. From the glossy spicy honey wings to the warm brass-lit dining room, the pacing and hospitality felt effortless all evening.',
  },
];

export const DINING_TIME_SLOTS = [
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '5:30 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
  '10:00 PM',
];

export const TAX_RATE = 0.0825;
export const DELIVERY_FEE = 4.5;

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}
