/**
 * Editorial content for /g7-restaurant — rooted in Yerpedu, Srikalahasti & Tirupati heritage.
 */

export interface SpiceRegion {
  id: string;
  name: string;
  state: string;
  specialty: string;
  story: string;
  spices: string[];
  matchQuery: string;
  x: number; // SVG map %
  y: number; // SVG map %
  color: string;
}

export const HERO_TICKER = [
  'RAYALASEEMA LAMB CHOPS',
  'GHEE PODI DOSA',
  'NELLORE NATU KODI BIRYANI',
  'TIRUPATI SATVIK THALI',
  'KUMBAKONAM FILTER KAAPI',
  'NALLI NIHARI',
  'JACKFRUIT DUM BIRYANI',
  'A2 DESI GHEE',
  'SAFFRON RASMALAI',
  'HARISSA TIGER PRAWNS',
];

export const HERO_TABLE_LAYOUT = [
  { key: 'biryani', match: 'biryani', x: 64, y: 26, size: 170, rot: -8, depth: 1.0, label: 'Dum Biryani' },
  { key: 'dosa', match: 'dosa', x: 82, y: 55, size: 185, rot: -14, depth: 0.85, label: 'Ghee Podi Dosa' },
  { key: 'lamb', match: 'lamb', x: 48, y: 63, size: 162, rot: 7, depth: 1.15, label: 'Rayalaseema Chops' },
  { key: 'thali', match: 'satvik', x: 28, y: 79, size: 148, rot: 11, depth: 0.9, label: 'Satvik Thali' },
  { key: 'dal', match: 'dal g7', x: 74, y: 80, size: 132, rot: -6, depth: 0.75, label: 'Royal Dal G7' },
  { key: 'kaapi', match: 'kaapi', x: 54, y: 17, size: 102, rot: 6, depth: 1.25, label: 'Filter Kaapi' },
  { key: 'rasmalai', match: 'rasmalai', x: 88, y: 19, size: 112, rot: -12, depth: 1.05, label: 'Saffron Rasmalai' },
  { key: 'idli', match: 'idli', x: 16, y: 68, size: 118, rot: 9, depth: 0.95, label: 'Idli Trio' },
  { key: 'prawns', match: 'prawns', x: 66, y: 54, size: 116, rot: 14, depth: 1.2, label: 'Harissa Prawns' },
  { key: 'lassi', match: 'lassi', x: 40, y: 84, size: 96, rot: -10, depth: 1.1, label: 'Royal Lassi' },
];

export const SPICE_REGIONS: SpiceRegion[] = [
  {
    id: 'kashmir',
    name: 'Kashmir Valley',
    state: 'North India',
    specialty: 'Saffron Threads & Royal Marinades',
    story: 'Hand-plucked Kashmiri kesar and mild sweet Kashmiri chilies lend luminous crimson and floral aroma to our slow-cooked Nihari and Rasmalai rabri.',
    spices: ['Kesar Saffron', 'Kashmiri Chilli', 'Green Cardamom'],
    matchQuery: 'saffron',
    x: 34,
    y: 16,
    color: '#e07b25',
  },
  {
    id: 'awadh',
    name: 'Lucknow & Awadh',
    state: 'Uttar Pradesh',
    specialty: 'Potli Spices & Dum Techniques',
    story: 'Rose water, star anise, and 25-spice royal galouti blends sealed beneath flaky wheat dough for slow steam infusion.',
    spices: ['Star Anise', 'Kannauj Rose', 'Mace'],
    matchQuery: 'galouti',
    x: 52,
    y: 34,
    color: '#b5566a',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad & Deccan',
    state: 'Telangana',
    specialty: 'Kachchi Dum Biryani & Smoked Mirchi',
    story: 'Aged basmati layered over saffron milk, crispy birista, mint, and roasted peanut mirchi ka salan.',
    spices: ['Shahi Jeera', 'Saffron', 'Kewra'],
    matchQuery: 'biryani',
    x: 44,
    y: 62,
    color: '#bf8d30',
  },
  {
    id: 'guntur',
    name: 'Guntur & Nellore',
    state: 'Andhra Pradesh',
    specialty: 'Sun-Dried Chilies & Bold coastal Heat',
    story: 'Our fiery heartland. Stone-ground Guntur chilies, tangy curry leaf podi, and heirloom sesame oils define our signature Lamb Chops and Natu Kodi Biryani.',
    spices: ['Guntur Red Chilli', 'Coriander Seed', 'Tamarind'],
    matchQuery: 'rayalaseema',
    x: 53,
    y: 68,
    color: '#b8382b',
  },
  {
    id: 'tirupati',
    name: 'Srikalahasti & Tirupati',
    state: 'Andhra Pradesh (Home)',
    specialty: 'Pure Satvik Temple Cuisine & A2 Ghee',
    story: 'Right at G7’s doorstep: wholesome onion-free, garlic-free Satvik thalis, crispy A2 ghee podi dosas, and stone-roasted black pepper pulihora.',
    spices: ['A2 Cow Ghee', 'Curry Leaf', 'Organic Jaggery'],
    matchQuery: 'satvik',
    x: 49,
    y: 76,
    color: '#e2a11b',
  },
  {
    id: 'malabar',
    name: 'Malabar & Coorg',
    state: 'Kerala & Karnataka',
    specialty: 'Tellicherry Pepper & Arabica Coffee',
    story: 'Shade-grown single-estate Chikmagalur coffee decoction dripped through brass filters alongside fragrant coconut and black pepper.',
    spices: ['Tellicherry Pepper', 'Malabar Cardamom', 'Arabica Coffee'],
    matchQuery: 'kaapi',
    x: 36,
    y: 84,
    color: '#4c7a2b',
  },
];

export const SPICE_GUIDE = [
  {
    name: 'Guntur Chilli',
    origin: 'Andhra Pradesh',
    note: 'Sun-cured for bright heat and deep smoky paprika notes.',
    color: '#b8382b',
  },
  {
    name: 'A2 Desi Ghee',
    origin: 'Rayalaseema Farms',
    note: 'Cultured small-batch bilona ghee with nutty caramelized aroma.',
    color: '#e2a11b',
  },
  {
    name: 'Kashmiri Saffron',
    origin: 'Pampore Valley',
    note: 'Floral honeyed gold threads steeped in warm milk.',
    color: '#e07b25',
  },
  {
    name: 'Curry Leaf Podi',
    origin: 'Srikalahasti',
    note: 'Fresh wild karivepaku toasted slow with roasted lentils.',
    color: '#4c7a2b',
  },
  {
    name: 'Green Cardamom',
    origin: 'Idukki Hills',
    note: 'Sweet eucalyptus citrus lift for biryanis, kaapi & desserts.',
    color: '#8a9f4a',
  },
  {
    name: 'Kannauj Rose',
    origin: 'Uttar Pradesh',
    note: 'Hydro-distilled damask petals for our Rasmalai & Royal Lassi.',
    color: '#b5566a',
  },
];

export const JOURNEY_STEPS = [
  {
    num: '01',
    kicker: 'Heirloom Sourcing',
    title: 'Single-origin spices, picked at peak harvest.',
    text: 'Every morning begins with whole Guntur chilies, wild Srikalahasti curry leaves, organic A2 ghee, and aged two-year basmati sourced from trusted South Indian farmers.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '02',
    kicker: 'Stone Ground Fresh',
    title: 'Roasted & pounded right before service.',
    text: 'No pre-mixed commercial curry bases. Our chefs dry-roast each potli blend, gun-powder podi, and masala paste fresh in small batches to lock in volatile essential oils.',
    image: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '03',
    kicker: 'Dedicated Satvik Line',
    title: 'Pure kitchens for Jain & temple guests.',
    text: 'Serving pilgrims traveling between Tirumala and Srikalahasti with strict, dedicated onion-free and garlic-free preparation zones and unblemished brassware.',
    image: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '04',
    kicker: 'Sealed Slow Fire',
    title: '24-hour dal & dough-sealed dum biryanis.',
    text: 'Embers do the work our grandparents trusted: overnight black urad simmering in copper handis and flaky saffron dough locking steam inside every biryani matka.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80',
  },
  {
    num: '05',
    kicker: 'White-Glove Arrival',
    title: 'From flame to your suite, car, or table.',
    text: 'Whether delivered on a linen in-room tray, handed curbside at Merlapaka Toll Plaza, or plated beneath crystal chandeliers — every box arrives sealed and aromatic.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
  },
];

export const CULINARY_TRIVIA = [
  {
    q: 'Why is dum biryani sealed with wheat dough?',
    a: 'The dough seal (parda) traps aromatic saffron steam inside the handi so the basmati absorbs spice oils without losing moisture or breaking a single grain.',
  },
  {
    q: 'What makes a dish genuinely “Satvik”?',
    a: 'Satvik temple cuisine avoids onion, garlic, and overly pungent stimulants — relying on A2 ghee, fresh curry leaves, ginger, tamarind, and roasted cumin for luminous clarity.',
  },
  {
    q: 'Why is Kumbakonam Filter Kaapi poured between brass tumblers?',
    a: 'The high pour (“yard pull”) cools the scorching decoction-milk blend in seconds while aerating the top into a velvety micro-foam that enhances caramel aroma.',
  },
  {
    q: 'How hot is an authentic Guntur chilli?',
    a: 'Classic Guntur Sannam chilies range from 35,000–45,000 Scoville units — delivering brisk warmth balanced by a sweet, sun-dried berry finish.',
  },
  {
    q: 'Why does G7 soak black dal for 24 hours?',
    a: 'Slow coal simmering breaks down starch naturally, creating silky richness without relying on heavy flour thickeners or excess oil.',
  },
];

export const GUEST_REVIEWS = [
  {
    name: 'Sravani Deshmukh',
    tag: 'Tirupati Pilgrim Guest',
    rating: 5,
    quote: 'After morning darshan we ordered the Satvik Thali and Filter Kaapi for pickup at Merlapaka. Hot, zero onion/garlic, and packed like a gift box.',
  },
  {
    name: 'Karthik Narayanan',
    tag: 'Suite 302 · In-Room Dining',
    rating: 5,
    quote: 'The Nellore Natu Kodi Biryani and Rayalaseema Lamb Chops rival the finest royal kitchens in Hyderabad. Ordering straight from the site was effortless.',
  },
  {
    name: 'Meenakshi & Vivek R.',
    tag: 'Family Celebration Box',
    rating: 5,
    quote: 'We ordered the Royal Celebration Box for my parents’ anniversary. Warm breads, velvety Dal G7, and edible gold Rasmalai — unforgettable hospitality.',
  },
];

export const OPENING_HOURS = [
  { day: 'Monday – Thursday', hours: '07:00 AM – 11:00 PM', note: 'Lotus Cafe 24/7' },
  { day: 'Friday', hours: '07:00 AM – 12:00 AM', note: 'Sky Grill open till 12 AM' },
  { day: 'Saturday', hours: '07:00 AM – 12:30 AM', note: 'Weekend Special Biryani' },
  { day: 'Sunday', hours: '07:00 AM – 11:30 PM', note: 'Royal Sunday Brunch' },
];
