export type ModifierGroup = {
  id: string
  label: string
  type: 'single' | 'multi' | 'toggle'
  required?: boolean
  options: { id: string; label: string; priceAdj?: number }[]
  defaultId?: string
}

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  priceRange?: [number, number]
  category: string
  image: string
  badge?: string
  featured?: boolean
  popular?: boolean
  modifiers?: ModifierGroup[]
  prepTime?: number
  tags?: string[]
}

export type Category = {
  id: string
  name: string
  emoji: string
  image: string
  accent: string
  description: string
}

export const CATEGORIES: Category[] = [
  {
    id: 'signature',
    name: 'Signature Drinks',
    emoji: '✦',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80',
    accent: '#C89B5B',
    description: 'House originals — crafted with intention',
  },
  {
    id: 'core-coffee',
    name: 'Core Coffee',
    emoji: '☕',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    accent: '#4B3425',
    description: 'Classic espresso bar favorites',
  },
  {
    id: 'refreshers',
    name: 'Refreshers',
    emoji: '✿',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80',
    accent: '#A8B29A',
    description: 'Cool, fruity, vibrant sips',
  },
  {
    id: 'pastries',
    name: 'Pastries',
    emoji: '🥐',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
    accent: '#C97C5D',
    description: 'Fresh-baked every morning',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    emoji: '◈',
    image: 'https://images.unsplash.com/photo-1578775887804-699de7086ff9?w=800&q=80',
    accent: '#C89B5B',
    description: 'Sweet endings worth savoring',
  },
  {
    id: 'breakfast',
    name: 'Breakfast',
    emoji: '◉',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80',
    accent: '#4B3425',
    description: 'Morning fuel, elevated',
  },
  {
    id: 'lunch',
    name: 'Lunch',
    emoji: '⬡',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57ef3?w=800&q=80',
    accent: '#A8B29A',
    description: 'Midday made beautiful',
  },
  {
    id: 'grab-go',
    name: 'Grab & Go',
    emoji: '◎',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
    accent: '#C97C5D',
    description: 'Quick, wholesome, ready',
  },
  {
    id: 'retail',
    name: 'Boutique',
    emoji: '◈',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
    accent: '#C89B5B',
    description: 'Curated objects & wearables',
  },
]

const MILK_MODIFIER: ModifierGroup = {
  id: 'milk',
  label: 'Milk',
  type: 'single',
  required: true,
  defaultId: 'whole',
  options: [
    { id: 'whole',   label: 'Whole Milk' },
    { id: 'oat',     label: 'Oat Milk',    priceAdj: 0.75 },
    { id: 'almond',  label: 'Almond Milk', priceAdj: 0.75 },
    { id: 'skim',    label: 'Skim Milk' },
    { id: 'soy',     label: 'Soy Milk',    priceAdj: 0.75 },
  ],
}

const SHOT_MODIFIER: ModifierGroup = {
  id: 'shots',
  label: 'Espresso Shots',
  type: 'single',
  defaultId: 'double',
  options: [
    { id: 'single', label: 'Single Shot',  priceAdj: -0.5 },
    { id: 'double', label: 'Double Shot' },
    { id: 'triple', label: 'Triple Shot',  priceAdj: 0.75 },
  ],
}

const SWEETNESS_MODIFIER: ModifierGroup = {
  id: 'sweetness',
  label: 'Sweetness',
  type: 'single',
  defaultId: 'regular',
  options: [
    { id: 'none',    label: 'No Sugar' },
    { id: 'light',   label: 'Light' },
    { id: 'regular', label: 'Regular' },
    { id: 'extra',   label: 'Extra Sweet' },
  ],
}

const ICE_MODIFIER: ModifierGroup = {
  id: 'ice',
  label: 'Ice',
  type: 'single',
  defaultId: 'regular',
  options: [
    { id: 'none',    label: 'No Ice' },
    { id: 'light',   label: 'Light Ice' },
    { id: 'regular', label: 'Regular Ice' },
    { id: 'extra',   label: 'Extra Ice' },
  ],
}

const SIZE_MODIFIER: ModifierGroup = {
  id: 'size',
  label: 'Size',
  type: 'single',
  required: true,
  defaultId: 'medium',
  options: [
    { id: 'small',  label: 'Small  12oz', priceAdj: -0.5 },
    { id: 'medium', label: 'Medium 16oz' },
    { id: 'large',  label: 'Large  20oz', priceAdj: 1 },
  ],
}

const EXTRAS_MODIFIER: ModifierGroup = {
  id: 'extras',
  label: 'Add Extras',
  type: 'multi',
  options: [
    { id: 'whip',    label: 'Whipped Cream',   priceAdj: 0.5 },
    { id: 'vanilla', label: 'Vanilla Syrup',    priceAdj: 0.5 },
    { id: 'caramel', label: 'Caramel Drizzle',  priceAdj: 0.5 },
    { id: 'honey',   label: 'Honey Drizzle',    priceAdj: 0.5 },
    { id: 'cinnamon',label: 'Cinnamon Sprinkle' },
  ],
}

const TEMP_MODIFIER: ModifierGroup = {
  id: 'temp',
  label: 'Temperature',
  type: 'single',
  required: true,
  defaultId: 'hot',
  options: [
    { id: 'hot',   label: 'Hot' },
    { id: 'iced',  label: 'Iced' },
    { id: 'warm',  label: 'Warm' },
  ],
}

const HEAT_MODIFIER: ModifierGroup = {
  id: 'heated',
  label: 'Heated?',
  type: 'toggle',
  options: [
    { id: 'yes', label: 'Heated' },
    { id: 'no',  label: 'Not Heated' },
  ],
}

export const MENU_ITEMS: MenuItem[] = [
  // ── SIGNATURE ────────────────────────────────────────────────────
  {
    id: 'sig-pistachio',
    name: 'Pistachio Cream Latte',
    description: 'Silky espresso with house-made pistachio cream, oat milk foam, and a dusting of crushed pistachios. A guest favorite.',
    price: 8,
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=800&q=80',
    badge: 'Fan Favorite',
    featured: true,
    popular: true,
    prepTime: 5,
    tags: ['creamy', 'nutty', 'sweet'],
    modifiers: [SIZE_MODIFIER, MILK_MODIFIER, SHOT_MODIFIER, SWEETNESS_MODIFIER, EXTRAS_MODIFIER],
  },
  {
    id: 'sig-vanilla-cloud',
    name: 'Vanilla Cloud Latte',
    description: 'Cold espresso shaken with Madagascar vanilla, topped with our signature cold foam cloud. Light, dreamy, irresistible.',
    price: 8,
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
    badge: 'New',
    featured: true,
    popular: true,
    prepTime: 5,
    tags: ['sweet', 'light', 'cold'],
    modifiers: [SIZE_MODIFIER, MILK_MODIFIER, SHOT_MODIFIER, ICE_MODIFIER, SWEETNESS_MODIFIER, EXTRAS_MODIFIER],
  },
  {
    id: 'sig-brown-sugar',
    name: 'Brown Sugar Shaken Espresso',
    description: 'Bold espresso hand-shaken with brown sugar cinnamon syrup over ice. Rich, spiced, deeply satisfying.',
    price: 7.5,
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=800&q=80',
    featured: true,
    popular: true,
    prepTime: 4,
    tags: ['bold', 'spiced', 'iced'],
    modifiers: [SIZE_MODIFIER, MILK_MODIFIER, SHOT_MODIFIER, ICE_MODIFIER, SWEETNESS_MODIFIER],
  },
  {
    id: 'sig-strawberry-matcha',
    name: 'Strawberry Matcha Cloud',
    description: 'Ceremonial-grade matcha layered over house strawberry purée and oat cold foam. A visual and flavor masterpiece.',
    price: 8.5,
    category: 'signature',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80',
    badge: 'Bestseller',
    featured: true,
    popular: true,
    prepTime: 6,
    tags: ['matcha', 'fruity', 'iced'],
    modifiers: [SIZE_MODIFIER, MILK_MODIFIER, ICE_MODIFIER, SWEETNESS_MODIFIER, EXTRAS_MODIFIER],
  },

  // ── CORE COFFEE ───────────────────────────────────────────────────
  {
    id: 'core-latte',
    name: 'Latte',
    description: 'Double espresso, velvety steamed milk, light microfoam. The everyday essential, done beautifully.',
    price: 6,
    category: 'core-coffee',
    image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=800&q=80',
    popular: true,
    prepTime: 4,
    modifiers: [SIZE_MODIFIER, TEMP_MODIFIER, MILK_MODIFIER, SHOT_MODIFIER, SWEETNESS_MODIFIER, EXTRAS_MODIFIER],
  },
  {
    id: 'core-cappuccino',
    name: 'Cappuccino',
    description: 'Equal parts espresso, steamed milk, and thick foam. Italian perfection in every cup.',
    price: 5.5,
    category: 'core-coffee',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80',
    prepTime: 4,
    modifiers: [SIZE_MODIFIER, TEMP_MODIFIER, MILK_MODIFIER, SHOT_MODIFIER, EXTRAS_MODIFIER],
  },
  {
    id: 'core-americano',
    name: 'Americano',
    description: 'Espresso pulled long with hot water. Bold, clean, no compromise.',
    price: 4.5,
    category: 'core-coffee',
    image: 'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=800&q=80',
    prepTime: 3,
    modifiers: [SIZE_MODIFIER, TEMP_MODIFIER, SHOT_MODIFIER, SWEETNESS_MODIFIER],
  },
  {
    id: 'core-mocha',
    name: 'Mocha',
    description: 'Espresso, rich dark chocolate, steamed milk. Indulgent but balanced.',
    price: 7,
    category: 'core-coffee',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=800&q=80',
    popular: true,
    prepTime: 5,
    modifiers: [SIZE_MODIFIER, TEMP_MODIFIER, MILK_MODIFIER, SHOT_MODIFIER, SWEETNESS_MODIFIER, EXTRAS_MODIFIER],
  },
  {
    id: 'core-cold-brew',
    name: 'Cold Brew',
    description: '18-hour cold-steeped single-origin. Smooth, chocolatey, zero bitterness.',
    price: 5.5,
    category: 'core-coffee',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80',
    popular: true,
    prepTime: 2,
    modifiers: [SIZE_MODIFIER, MILK_MODIFIER, ICE_MODIFIER, SWEETNESS_MODIFIER, EXTRAS_MODIFIER],
  },

  // ── REFRESHERS ────────────────────────────────────────────────────
  {
    id: 'ref-strawberry-hib',
    name: 'Strawberry Hibiscus Lemonade',
    description: 'House hibiscus tea, fresh strawberry purée, housemade lemonade over ice. Tart, floral, beautiful.',
    price: 6.5,
    category: 'refreshers',
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&q=80',
    popular: true,
    prepTime: 3,
    modifiers: [SIZE_MODIFIER, ICE_MODIFIER, SWEETNESS_MODIFIER],
  },
  {
    id: 'ref-mango-passion',
    name: 'Mango Passion Refresher',
    description: 'Tropical mango, passion fruit, coconut water. Like a vacation in a cup.',
    price: 7,
    category: 'refreshers',
    image: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=800&q=80',
    featured: true,
    prepTime: 3,
    modifiers: [SIZE_MODIFIER, ICE_MODIFIER, SWEETNESS_MODIFIER],
  },

  // ── PASTRIES ─────────────────────────────────────────────────────
  {
    id: 'past-butter-croissant',
    name: 'Butter Croissant',
    description: 'Laminated in French butter, baked golden. Flaky outside, pillowy inside.',
    price: 4.5,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80',
    popular: true,
    prepTime: 2,
    modifiers: [HEAT_MODIFIER],
  },
  {
    id: 'past-choc-croissant',
    name: 'Chocolate Croissant',
    description: 'Premium dark chocolate tucked into buttery croissant dough. Pure joy.',
    price: 5.5,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=800&q=80',
    popular: true,
    prepTime: 2,
    modifiers: [HEAT_MODIFIER],
  },
  {
    id: 'past-muffin',
    name: 'Muffin',
    description: 'Rotating seasonal flavors — ask your barista. Always fresh, always delicious.',
    price: 4.5,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&q=80',
    prepTime: 2,
    modifiers: [HEAT_MODIFIER],
  },
  {
    id: 'past-cookie',
    name: 'Giant Cookie',
    description: 'Thick, chewy, golden-edged. Rotating flavors — chocolate chip, brown butter, or seasonal.',
    price: 4,
    category: 'pastries',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80',
    popular: true,
    prepTime: 1,
  },

  // ── DESSERTS ──────────────────────────────────────────────────────
  {
    id: 'des-cheesecake',
    name: 'Cheesecake Slice',
    description: 'New York-style, dense and creamy. Graham cracker crust, topped with seasonal fruit.',
    price: 8,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1578775887804-699de7086ff9?w=800&q=80',
    popular: true,
    prepTime: 1,
  },
  {
    id: 'des-banana-pudding',
    name: 'Banana Pudding Cup',
    description: 'Layers of house vanilla pudding, fresh banana, Nilla wafers, and whipped cream.',
    price: 7,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1528975604071-b4dc52a2d18c?w=800&q=80',
    prepTime: 1,
  },
  {
    id: 'des-parfait',
    name: 'Dessert Parfait',
    description: 'Rotating seasonal parfait — layers of cream, granola, and fresh fruit.',
    price: 7,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
    prepTime: 2,
  },

  // ── BREAKFAST ─────────────────────────────────────────────────────
  {
    id: 'brk-bec',
    name: 'Bacon Egg & Cheese',
    description: 'Crispy bacon, soft scrambled egg, melted cheddar on a toasted brioche bun. The classic, elevated.',
    price: 9,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80',
    popular: true,
    prepTime: 7,
    modifiers: [HEAT_MODIFIER],
  },
  {
    id: 'brk-croissant-sandwich',
    name: 'Croissant Breakfast Sandwich',
    description: 'Buttery croissant, farm egg, smoked turkey, gruyère. Brunch energy, all morning.',
    price: 11,
    category: 'breakfast',
    image: 'https://images.unsplash.com/photo-1452967712862-0cca1839ff27?w=800&q=80',
    featured: true,
    popular: true,
    prepTime: 8,
    modifiers: [HEAT_MODIFIER],
  },

  // ── LUNCH ─────────────────────────────────────────────────────────
  {
    id: 'lnc-chicken-pesto',
    name: 'Chicken Pesto Panini',
    description: 'Grilled chicken, house-made basil pesto, fresh mozzarella, sun-dried tomatoes on ciabatta. Pressed golden.',
    price: 15,
    category: 'lunch',
    image: 'https://images.unsplash.com/photo-1509722747041-616f39b57ef3?w=800&q=80',
    popular: true,
    prepTime: 10,
    modifiers: [HEAT_MODIFIER],
  },

  // ── GRAB & GO ─────────────────────────────────────────────────────
  {
    id: 'gg-yogurt-parfait',
    name: 'Yogurt Parfait',
    description: 'Greek yogurt, house granola, seasonal berries, honey drizzle. Simple, nourishing, beautiful.',
    price: 7,
    category: 'grab-go',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
    prepTime: 1,
  },
  {
    id: 'gg-juice',
    name: 'Bottled Juice',
    description: "Cold-pressed seasonal selections. Ask your barista for today's flavors.",
    price: 5,
    category: 'grab-go',
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=800&q=80',
    prepTime: 1,
  },

  // ── RETAIL ────────────────────────────────────────────────────────
  {
    id: 'ret-candle',
    name: 'Common Thread Candle',
    description: 'Soy wax, hand-poured. Scents: Espresso & Amber, Cedarwood & Vanilla, Linen & Sage.',
    price: 22,
    priceRange: [18, 28],
    category: 'retail',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=800&q=80',
    tags: ['home', 'gifting'],
  },
  {
    id: 'ret-mug',
    name: 'Ceramic Mug / Tumbler',
    description: 'Hand-thrown ceramic. Each piece is unique. Perfect for your morning ritual.',
    price: 18,
    priceRange: [15, 22],
    category: 'retail',
    image: 'https://images.unsplash.com/photo-1596952954288-16862d37ae6d?w=800&q=80',
    tags: ['kitchenware', 'gifting'],
  },
  {
    id: 'ret-tote',
    name: 'Common Thread Tote Bag',
    description: 'Heavy canvas, vegetable-dyed. Roomy, beautiful, built to last.',
    price: 24,
    priceRange: [18, 30],
    category: 'retail',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    tags: ['accessories', 'gifting'],
  },
  {
    id: 'ret-beans',
    name: 'House Coffee Beans',
    description: 'Single-origin, roasted locally. Whole bean or ground. 12oz bags.',
    price: 18,
    priceRange: [16, 20],
    category: 'retail',
    image: 'https://images.unsplash.com/photo-1511562529849-69028c5df26c?w=800&q=80',
    tags: ['coffee', 'gifting'],
  },
  {
    id: 'ret-top',
    name: 'Common Thread Top',
    description: 'Soft, relaxed-fit. Neutral earth tones. Made from organic cotton.',
    price: 12,
    priceRange: [10, 15],
    category: 'retail',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80',
    tags: ['clothing'],
  },
  {
    id: 'ret-pants',
    name: 'Common Thread Pants',
    description: 'Wide-leg, easy-fitting. Earth palette. Wear them everywhere.',
    price: 22,
    priceRange: [12, 30],
    category: 'retail',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    tags: ['clothing'],
  },
]

export function getItemsByCategory(categoryId: string): MenuItem[] {
  return MENU_ITEMS.filter(item => item.category === categoryId)
}

export function getFeaturedItems(): MenuItem[] {
  return MENU_ITEMS.filter(item => item.featured)
}

export function getPopularItems(): MenuItem[] {
  return MENU_ITEMS.filter(item => item.popular).slice(0, 6)
}

export function getItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find(item => item.id === id)
}

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find(cat => cat.id === id)
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`
}

export function formatPriceRange(range: [number, number]): string {
  return `$${range[0]}–$${range[1]}`
}
