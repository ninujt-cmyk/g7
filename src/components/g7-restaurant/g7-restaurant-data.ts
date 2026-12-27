/**
 * Editorial content for /g7-restaurant — 100% Pure Veg · Official G7 Menu.pdf
 * Taste | Trust | Purity — In Every Bowl.
 */

export interface SpiceRegion {
  id: string;
  name: string;
  state: string;
  specialty: string;
  story: string;
  spices: string[];
  matchQuery: string;
  x: number;
  y: number;
  color: string;
}

export const HERO_TICKER = [
  '100% PURE VEG',
  'GHEE KARAM DOSA',
  'G7 SPL. THALI',
  'PANEER BIRYANI',
  'GOBI MANCHURIAN',
  'PANEER BUTTER MASALA',
  'FILTER COFFEE',
  'KAJU PANEER',
  'BUTTON IDLY',
  'PISTA ICE CREAM',
];

export const HERO_TABLE_LAYOUT = [
  { key: 'biryani', match: 'paneer biryani', x: 64, y: 26, size: 170, rot: -8, depth: 1.0, label: 'Paneer Biryani' },
  { key: 'dosa', match: 'ghee karam dosa', x: 82, y: 55, size: 185, rot: -14, depth: 0.85, label: 'Ghee Karam Dosa' },
  { key: 'thali', match: 'g7 spl. thali', x: 48, y: 63, size: 162, rot: 7, depth: 1.15, label: 'G7 Spl. Thali' },
  { key: 'paneer', match: 'paneer butter masala', x: 28, y: 79, size: 148, rot: 11, depth: 0.9, label: 'Paneer Butter Masala' },
  { key: 'gobi', match: 'gobi manchurian', x: 74, y: 80, size: 132, rot: -6, depth: 0.75, label: 'Gobi Manchurian' },
  { key: 'coffee', match: 'coffee', x: 54, y: 17, size: 102, rot: 6, depth: 1.25, label: 'Filter Coffee' },
  { key: 'icecream', match: 'pista ice cream', x: 88, y: 19, size: 112, rot: -12, depth: 1.05, label: 'Pista Ice Cream' },
  { key: 'idly', match: 'idly (1) + vada', x: 16, y: 68, size: 118, rot: 9, depth: 0.95, label: 'Idly & Vada' },
];

export const SPICE_REGIONS: SpiceRegion[] = [
  {
    id: 'kashmir',
    name: 'Kashmir & North',
    state: 'North India',
    specialty: 'Silky Butter Gravies & Tandoor Breads',
    story: 'Velvety tomato-cashew bases, cultured butter, and glowing clay-oven naans define our Paneer Butter Masala, Kaju Paneer, and Dal Tadka.',
    spices: ['Kashmiri Chilli', 'Green Cardamom', 'Creamy Butter'],
    matchQuery: 'butter',
    x: 34,
    y: 16,
    color: '#e07b25',
  },
  {
    id: 'kolhapur',
    name: 'Kolhapur & West',
    state: 'Maharashtra',
    specialty: 'Bold Roasted Coconut & Chana Masala',
    story: 'Fiery roasted coconut spices meet bright tangy chickpeas in our Veg. Kolhapuri, Chana Masala, and fluffy Chola Poori.',
    spices: ['Roasted Coconut', 'Black Pepper', 'Aged Tamarind'],
    matchQuery: 'kolhapuri',
    x: 30,
    y: 52,
    color: '#b5566a',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad & Deccan',
    state: 'Telangana',
    specialty: 'Aromatic Pure Veg Dum Biryani',
    story: 'Long-grain basmati rice layered with fresh mint, green cardamom, pure cow ghee, paneer, and earthy button mushrooms.',
    spices: ['Basmati Rice', 'Garden Mint', 'Green Cardamom'],
    matchQuery: 'biryani',
    x: 44,
    y: 62,
    color: '#bf8d30',
  },
  {
    id: 'guntur',
    name: 'Guntur & Andhra',
    state: 'Andhra Pradesh',
    specialty: 'Sun-Dried Chillies & Crisp 65 Starters',
    story: 'Our fiery heartland. Sun-cured Guntur red chillies and crackling curry leaves power Ghee Karam Dosa, Gobi 65, and Paneer 65.',
    spices: ['Guntur Red Chilli', 'Curry Leaves', 'Mustard Seeds'],
    matchQuery: '65',
    x: 53,
    y: 68,
    color: '#b8382b',
  },
  {
    id: 'tirupati',
    name: 'Srikalahasti & Tirupati',
    state: 'Andhra Pradesh (Home)',
    specialty: 'Pure Veg Satvik Tiffins & Meals',
    story: 'Right at G7’s doorstep: wholesome Idly, Vada, Pongal, Curd Rice, G7 Spl. Thali, and pure cow ghee dosas crafted with Taste, Trust & Purity.',
    spices: ['Pure Cow Ghee', 'Toor Dal', 'Fresh Coconut'],
    matchQuery: 'thali',
    x: 49,
    y: 76,
    color: '#e2a11b',
  },
  {
    id: 'chikmagalur',
    name: 'Chikmagalur & South',
    state: 'Karnataka & TN',
    specialty: 'Filter Coffee & Tellicherry Pepper',
    story: 'Aromatic South Indian coffee decoction poured round the clock alongside crispy rava dosas and freshly cracked Pepper Mushroom.',
    spices: ['Filter Coffee', 'Black Pepper', 'Cumin Seeds'],
    matchQuery: 'coffee',
    x: 36,
    y: 84,
    color: '#4c7a2b',
  },
];

export const SPICE_GUIDE = [
  { name: 'Guntur Chilli', origin: 'Andhra Pradesh', note: 'Sun-cured for bright heat and bold color in Karam Dosa & 65 starters.', color: '#b8382b' },
  { name: 'Pure Cow Ghee', origin: 'Andhra Farms', note: 'Golden clarified butter enriching our dosas, pongal & Ghee Rice.', color: '#e2a11b' },
  { name: 'Roasted Cashews', origin: 'Coastal Andhra', note: 'Creamy base for Kaju Paneer & crisp golden Kaju Pakoda.', color: '#c99a45' },
  { name: 'Curry Leaves', origin: 'Srikalahasti', note: 'Fresh citrusy sprigs tempered hot into sambar, chutneys & starters.', color: '#4c7a2b' },
  { name: 'Green Cardamom', origin: 'Idukki Hills', note: 'Fragrant pods brightening biryanis, pulao, lassi & masala tea.', color: '#8a9f4a' },
  { name: 'Black Pepper', origin: 'Malabar Hills', note: 'Coarsely cracked whole berries powering Pepper Mushroom & Pongal.', color: '#3d3b33' },
];

export const JOURNEY_STEPS = [
  {
    num: '01',
    kicker: '100% Pure Vegetarian',
    title: 'Pure kitchens built on Taste, Trust & Purity.',
    text: 'Every single dish — from 6 AM idlies to late-night noodles and eggless ice creams — is prepared strictly vegetarian in our clean, dedicated kitchens.',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '02',
    kicker: 'Morning Tawa Magic',
    title: 'Naturally fermented batter & pure cow ghee.',
    text: 'Every morning at 6:00 AM, stone-ground rice and lentil batters hit scorching cast-iron tawas for crispy Ghee Karam Dosa, Pesarattu, and fluffy Button Idly.',
    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '03',
    kicker: 'Fresh Market Produce',
    title: 'Farm paneer, button mushrooms & garden greens.',
    text: 'Crisp cauliflower, baby corn, fresh spinach, plump peas, and soft daily-made paneer form the colorful heart of every curry, starter, and wok bowl.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '04',
    kicker: 'Aromatic Dum & Wok',
    title: 'Layered veg biryanis & high-flame noodles.',
    text: 'Whether you crave soothing Jeera Rice, royal Paneer Biryani, or smoky Schezwan Veg Noodles, every plate is cooked fresh to order at your heat level.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '05',
    kicker: 'Round-The-Clock Care',
    title: 'Fresh juices, coffee & ice creams anytime.',
    text: 'Traveling along Merlapaka Toll Plaza at midnight or after temple darshan? Hot tea, filter coffee, cold-pressed juices & eggless scoops are always ready.',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1000&q=80',
  },
];

export const CULINARY_TRIVIA = [
  {
    q: 'Why is G7 Restaurant 100% Pure Vegetarian?',
    a: 'Located along the sacred Srikalahasti–Tirumala corridor, our kitchen honors purity, trust, and family dining — so every pilgrim, child, and guest orders with total peace of mind.',
  },
  {
    q: 'What makes our Ghee Karam Dosa unforgettable?',
    a: 'A fiery stone-ground Guntur red chilli paste smeared thin inside a fermented crispy crepe, finished lavishly with golden pure cow ghee on a blistering tawa.',
  },
  {
    q: 'What comes in the G7 Mini Tiffin Combo?',
    a: 'All your favorites on one generous plate: Idly, Vada, Poori, Pongal, Upma, Mini Dosa, a sweet bite, plus your choice of hot Coffee, Tea, or Milk — all for ₹240.',
  },
  {
    q: 'Why pair Curd Rice with Pomegranate?',
    a: 'Cool probiotic curd tempered with crackling mustard and curry leaves restores travelers instantly, while crisp pomegranate jewels add natural sweet refreshment.',
  },
  {
    q: 'Are all G7 Ice Creams completely eggless?',
    a: 'Yes! All seven flavors — from classic Vanilla and Mango to rich Chocolate and royal Pista — are 100% pure vegetarian and eggless.',
  },
];

export const GUEST_REVIEWS = [
  {
    name: 'Sravani Deshmukh',
    tag: 'Tirupati Pilgrim Guest',
    rating: 5,
    quote: 'So comforting to find a spotless 100% Pure Veg restaurant right at Merlapaka Toll Plaza! The G7 Mini Tiffin and Filter Coffee at 7 AM were heavenly.',
  },
  {
    name: 'Karthik Narayanan',
    tag: 'Family Lunch · G7 Spl. Thali',
    rating: 5,
    quote: 'Honest prices and incredible purity. The G7 Spl. Thali (₹299), Gobi Manchurian, and Paneer Butter Masala pleased every generation in our family.',
  },
  {
    name: 'Meenakshi & Vivek R.',
    tag: 'Dinner Order · Spice House',
    rating: 5,
    quote: 'Ghee Karam Dosa, Paneer Biryani, and Pomegranate Juice — fresh, flavorful, and packed neatly with zero fuss.',
  },
];

export const OPENING_HOURS = [
  { day: 'Breakfast & Mini Tiffin', hours: '06:00 AM – 11:00 AM', note: 'Idly, Dosas, Pongal & More' },
  { day: 'Lunch & Thalis', hours: '11:00 AM – 04:00 PM', note: 'South, North & G7 Spl. Thali' },
  { day: 'Starters, Curries & Biryani', hours: '12–4 PM · 7–11 PM', note: 'Breads, Rice & Wok Noodles' },
  { day: 'Tea, Coffee & Juices', hours: 'Round The Clock', note: '24/7 Refreshments & Ice Cream' },
];
