/**
 * Editorial content for /g7-restaurant — 100% Pure Veg · Official G7 Menu.pdf
 * Taste | Trust | Purity — In Every Bowl.
 */

export interface NearbyPlace {
  id: string;
  name: string;
  shortName: string;
  kind: 'temple' | 'campus' | 'airport' | 'rail' | 'highway' | 'city';
  distanceKm: number;
  duration: string;
  highway: string;
  tagline: string;
  story: string;
  x: number;
  y: number;
  labelSide: 'left' | 'right' | 'top' | 'bottom';
  routeD: string;
  midX: number;
  midY: number;
  color: string;
  originQuery: string;
}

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
  labelSide?: 'left' | 'right' | 'top';
}

export const HERO_TICKER = [
  'FAMOUS · G7 SPL. DOSA',
  'ONE HOME · SRIKALAHASTI',
  '100% PURE VEG',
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

export const G7_HUB = {
  x: 50,
  y: 52,
  name: 'G7 Restaurant',
  sub: 'Merlapaka Toll Plaza · Srikalahasti',
  famousDish: 'G7 Spl. Dosa',
  mapsDestination: 'G7 Hotels Merlapaka Toll Plaza Yerpedu Srikalahasti Andhra Pradesh',
};

export const NEARBY_PLACES: NearbyPlace[] = [
  {
    id: 'srikalahasti-temple',
    name: 'Srikalahasti Temple',
    shortName: 'Srikalahasti',
    kind: 'temple',
    distanceKm: 9,
    duration: '15 min',
    highway: 'NH-71',
    tagline: 'Vayu Linga Shrine · Sacred Darshan Stop',
    story: 'Coming from Srikalahasti Temple? We are just 15 minutes straight down NH-71 — the favourite Pure Veg stop for families craving a crispy G7 Spl. Dosa after Darshan.',
    x: 64,
    y: 39,
    labelSide: 'right',
    routeD: 'M 64 39 Q 57 46 50 52',
    midX: 53,
    midY: 40,
    color: '#e2a11b',
    originQuery: 'Srikalahasti Temple Andhra Pradesh',
  },
  {
    id: 'iit-tirupati',
    name: 'IIT Tirupati (Yerpedu)',
    shortName: 'IIT Tirupati',
    kind: 'campus',
    distanceKm: 7,
    duration: '10 min',
    highway: 'NH-71',
    tagline: 'Closest Landmark · Campus Favourite',
    story: 'Only 10 minutes from IIT Tirupati campus! Drop by for hot morning tiffins, evening Gobi Manchurian, late-night coffee, and our iconic G7 Spl. Dosa.',
    x: 40,
    y: 55,
    labelSide: 'left',
    routeD: 'M 40 55 Q 45 53 50 52',
    midX: 43,
    midY: 46,
    color: '#4c7a2b',
    originQuery: 'IIT Tirupati Yerpedu Campus',
  },
  {
    id: 'tirupati-airport',
    name: 'Tirupati Airport',
    shortName: 'Airport',
    kind: 'airport',
    distanceKm: 18,
    duration: '22 min',
    highway: 'NH-71',
    tagline: 'Renigunta Terminal · First Bite After Landing',
    story: 'Stepping off a flight? Head straight towards Srikalahasti on NH-71 — in 22 minutes you are enjoying hot cow-ghee G7 Spl. Dosa and brass filter coffee.',
    x: 32,
    y: 69,
    labelSide: 'right',
    routeD: 'M 32 69 Q 42 63 50 52',
    midX: 44,
    midY: 66,
    color: '#3b82f6',
    originQuery: 'Tirupati Airport Renigunta',
  },
  {
    id: 'tirupati-station',
    name: 'Tirupati Railway Stn',
    shortName: 'Tirupati Stn',
    kind: 'rail',
    distanceKm: 30,
    duration: '38 min',
    highway: 'NH-71',
    tagline: 'Main Pilgrim Hub · Highway Express',
    story: 'Travelling between Tirupati and Srikalahasti? Our Merlapaka Toll Plaza dining hall offers spacious parking, spotless restrooms, and piping-hot G7 Spl. Dosa.',
    x: 18,
    y: 76,
    labelSide: 'bottom',
    routeD: 'M 18 76 Q 34 70 50 52',
    midX: 29,
    midY: 82,
    color: '#e07b25',
    originQuery: 'Tirupati Railway Station',
  },
  {
    id: 'tirumala-temple',
    name: 'Tirumala Temple',
    shortName: 'Tirumala',
    kind: 'temple',
    distanceKm: 52,
    duration: '1 hr 15 min',
    highway: 'Ghat Rd + NH-71',
    tagline: 'ॐ नमो वेंकटेशाय · Sacred Journey',
    story: 'Blessed from the sacred Seven Hills of Tirumala. Descending the ghats toward Srikalahasti or Chennai? Stop at G7 for pure Satvik thalis, curd rice & our famous G7 Spl. Dosa.',
    x: 18,
    y: 44,
    labelSide: 'bottom',
    routeD: 'M 18 44 C 20 62, 34 72, 50 52',
    midX: 34,
    midY: 36,
    color: '#b5566a',
    originQuery: 'Tirumala Sri Venkateswara Temple',
  },
  {
    id: 'naidupeta',
    name: 'Naidupeta (NH-16)',
    shortName: 'Naidupeta',
    kind: 'highway',
    distanceKm: 40,
    duration: '42 min',
    highway: 'NH-71',
    tagline: 'Golden Quadrilateral Junction · Quick Detour',
    story: 'Turn onto NH-71 from Naidupeta and enjoy a breezy 42-minute highway cruise right to our pure veg table for G7 Spl. Dosa and fresh pomegranate juice.',
    x: 80,
    y: 25,
    labelSide: 'left',
    routeD: 'M 80 25 Q 69 36 50 52',
    midX: 66,
    midY: 32,
    color: '#c99a45',
    originQuery: 'Naidupeta Andhra Pradesh',
  },
  {
    id: 'nellore',
    name: 'Nellore City',
    shortName: 'Nellore',
    kind: 'city',
    distanceKm: 100,
    duration: '1 hr 40 min',
    highway: 'NH-16 → NH-71',
    tagline: 'North Corridor · Weekend Temple Drive',
    story: 'Driving south from Nellore toward Tirupati? Stop effortlessly at Merlapaka Toll Plaza — order your G7 Spl. Dosa ahead for express zero-wait pickup!',
    x: 83,
    y: 11,
    labelSide: 'left',
    routeD: 'M 83 11 Q 81 26 66 38 T 50 52',
    midX: 73,
    midY: 22,
    color: '#b8382b',
    originQuery: 'Nellore Andhra Pradesh',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    shortName: 'Chennai',
    kind: 'city',
    distanceKm: 130,
    duration: '2 hr 30 min',
    highway: 'NH-16 → NH-71',
    tagline: 'South Corridor · Family Road-Trip Pitstop',
    story: 'The beloved breakfast & lunch landmark on your Chennai–Tirupati pilgrimage drive. Park right outside and feast on G7 Spl. Dosa & hot filter kaapi.',
    x: 83,
    y: 78,
    labelSide: 'left',
    routeD: 'M 83 78 Q 68 68 50 52',
    midX: 69,
    midY: 69,
    color: '#d97706',
    originQuery: 'Chennai Tamil Nadu',
  },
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
    x: 26.1,
    y: 17.2,
    color: '#e07b25',
    labelSide: 'right',
  },
  {
    id: 'kolhapur',
    name: 'Kolhapur & West',
    state: 'Maharashtra',
    specialty: 'Bold Roasted Coconut & Chana Masala',
    story: 'Fiery roasted coconut spices meet bright tangy chickpeas in our Veg. Kolhapuri, Chana Masala, and fluffy Chola Poori.',
    spices: ['Roasted Coconut', 'Black Pepper', 'Aged Tamarind'],
    matchQuery: 'kolhapuri',
    x: 24.4,
    y: 75.3,
    color: '#b5566a',
    labelSide: 'left',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad & Deccan',
    state: 'Telangana',
    specialty: 'Aromatic Pure Veg Dum Biryani',
    story: 'Long-grain basmati rice layered with fresh mint, green cardamom, pure cow ghee, paneer, and earthy button mushrooms.',
    spices: ['Basmati Rice', 'Garden Mint', 'Green Cardamom'],
    matchQuery: 'biryani',
    x: 37.2,
    y: 73.2,
    color: '#bf8d30',
    labelSide: 'top',
  },
  {
    id: 'guntur',
    name: 'Guntur & Andhra',
    state: 'Andhra Pradesh',
    specialty: 'Sun-Dried Chillies & Crisp 65 Starters',
    story: 'Our fiery heartland. Sun-cured Guntur red chillies and crackling curry leaves power Ghee Karam Dosa, Gobi 65, and Paneer 65.',
    spices: ['Guntur Red Chilli', 'Curry Leaves', 'Mustard Seeds'],
    matchQuery: '65',
    x: 43.1,
    y: 76.6,
    color: '#b8382b',
    labelSide: 'right',
  },
  {
    id: 'tirupati',
    name: 'Srikalahasti & Tirupati',
    state: 'Andhra Pradesh (Home)',
    specialty: 'Pure Veg Satvik Tiffins & Meals',
    story: 'Right at G7’s doorstep: wholesome Idly, Vada, Pongal, Curd Rice, G7 Spl. Thali, and pure cow ghee dosas crafted with Taste, Trust & Purity.',
    spices: ['Pure Cow Ghee', 'Toor Dal', 'Fresh Coconut'],
    matchQuery: 'thali',
    x: 40.9,
    y: 84.5,
    color: '#e2a11b',
    labelSide: 'right',
  },
  {
    id: 'chikmagalur',
    name: 'Chikmagalur & South',
    state: 'Karnataka & TN',
    specialty: 'Filter Coffee & Tellicherry Pepper',
    story: 'Aromatic South Indian coffee decoction poured round the clock alongside crispy rava dosas and freshly cracked Pepper Mushroom.',
    spices: ['Filter Coffee', 'Black Pepper', 'Cumin Seeds'],
    matchQuery: 'coffee',
    x: 29.0,
    y: 85.9,
    color: '#4c7a2b',
    labelSide: 'left',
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
    image: '/images/dishes/south-thali.webp',
  },
  {
    num: '02',
    kicker: 'Morning Tawa Magic',
    title: 'Naturally fermented batter & pure cow ghee.',
    text: 'Every morning at 6:00 AM, stone-ground rice and lentil batters hit scorching cast-iron tawas for crispy Ghee Karam Dosa, Pesarattu, and fluffy Button Idly.',
    image: '/images/dishes/masala-dosa.webp',
  },
  {
    num: '03',
    kicker: 'Fresh Market Produce',
    title: 'Farm paneer, button mushrooms & garden greens.',
    text: 'Crisp cauliflower, baby corn, fresh spinach, plump peas, and soft daily-made paneer form the colorful heart of every curry, starter, and wok bowl.',
    image: '/images/dishes/paneer-butter-masala.webp',
  },
  {
    num: '04',
    kicker: 'Aromatic Dum & Wok',
    title: 'Layered veg biryanis & high-flame noodles.',
    text: 'Whether you crave soothing Jeera Rice, royal Paneer Biryani, or smoky Schezwan Veg Noodles, every plate is cooked fresh to order at your heat level.',
    image: '/images/dishes/veg-biryani.webp',
  },
  {
    num: '05',
    kicker: 'Round-The-Clock Care',
    title: 'Fresh juices, coffee & ice creams anytime.',
    text: 'Traveling along Merlapaka Toll Plaza at midnight or after temple darshan? Hot tea, filter coffee, cold-pressed juices & eggless scoops are always ready.',
    image: '/images/dishes/filter-coffee.webp',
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
