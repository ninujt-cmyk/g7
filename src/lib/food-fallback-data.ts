import type { FoodOrderDTO, MenuItemDTO, RestaurantDTO } from './food-ordering';

/**
 * Fallback dining & menu catalog used automatically when SQLite is unavailable
 * or unseeded (e.g., on Vercel serverless before linking a hosted database).
 */
export const FALLBACK_RESTAURANTS: RestaurantDTO[] = [
  {
    "id": "the-golden-leaf",
    "name": "The Golden Leaf",
    "description": "G7 Hotels' signature fine dining venue presenting ancient Indian royal recipes infused with modern culinary techniques. Enjoy an ambient, candle-lit setting beneath breathtaking crystal chandeliers.",
    "shortDescription": "Exquisite Indian fine dining with a contemporary twist.",
    "cuisine": [
      "Indian",
      "Mughlai",
      "Fusion"
    ],
    "mealTypes": [
      "Lunch",
      "Dinner"
    ],
    "images": [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
    ],
    "capacity": 80,
    "openingHours": {
      "weekdays": "12:30 PM - 11:00 PM",
      "weekends": "12:00 PM - 11:30 PM"
    },
    "todayHoursLabel": "12:00 PM - 11:30 PM",
    "isOpen24x7": false,
    "dressCode": "Formal / Elegant Casual",
    "priceRange": "FOUR",
    "priceRangeSymbol": "$$$$",
    "features": [
      "Private Dining Rooms",
      "Live Sitar Music",
      "Sommelier"
    ],
    "dietaryOptions": [
      "Vegetarian",
      "Vegan",
      "Gluten-Free"
    ],
    "chef": {
      "name": "Chef Raghavan Pillai",
      "title": "Executive Culinary Director",
      "bio": "With three decades of experience at Michelin-starred venues globally, Chef Raghavan curates our menus using rare heirloom spices sourced directly from local organic farmers.",
      "image": "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
    },
    "featured": true,
    "tableBookingEnabled": true,
    "rating": 4.9,
    "reviewCount": 312,
    "dishCount": 10
  },
  {
    "id": "lotus-all-day-cafe",
    "name": "Lotus All-Day Cafe",
    "description": "A bright, welcoming farm-to-table cafe open 24 hours. Serving global cuisines, premium artisanal coffee, and traditional South Indian breakfasts prepared with a signature luxury touch.",
    "shortDescription": "Vibrant 24/7 dining with a premium global menu.",
    "cuisine": [
      "Continental",
      "South Indian",
      "Italian",
      "Asian"
    ],
    "mealTypes": [
      "Breakfast",
      "Lunch",
      "Dinner",
      "Late Night"
    ],
    "images": [
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=1200&q=80"
    ],
    "capacity": 120,
    "openingHours": {
      "weekdays": "Open 24/7",
      "weekends": "Open 24/7"
    },
    "todayHoursLabel": "Open 24/7",
    "isOpen24x7": true,
    "dressCode": "Smart Casual",
    "priceRange": "TWO",
    "priceRangeSymbol": "$$",
    "features": [
      "Buffet",
      "Outdoor Seating",
      "Live Counter"
    ],
    "dietaryOptions": [
      "Vegetarian",
      "Vegan",
      "Halal",
      "Keto"
    ],
    "chef": {
      "name": "Chef Arjun Prasad",
      "title": "Chef de Cuisine",
      "bio": "Chef Arjun specializes in organic baking and healthy wellness cuisine, bringing a crisp and refreshing balance to our all-day menu.",
      "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80"
    },
    "featured": true,
    "tableBookingEnabled": true,
    "rating": 4.7,
    "reviewCount": 428,
    "dishCount": 9
  },
  {
    "id": "deccan-sky-grill",
    "name": "Deccan Sky Grill",
    "description": "An intimate rooftop lounge overlooking the Merlapaka hills. Serving artisanal wood-fired skewers, heritage tapas, hand-crafted botanical elixirs, and curated late-evening bites under the stars.",
    "shortDescription": "Rooftop wood-fired grill, small plates & craft elixirs.",
    "cuisine": [
      "Grill",
      "Mediterranean",
      "Tapas",
      "Beverages"
    ],
    "mealTypes": [
      "Evening",
      "Dinner",
      "Late Night"
    ],
    "images": [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80"
    ],
    "capacity": 60,
    "openingHours": {
      "weekdays": "05:00 PM - 11:30 PM",
      "weekends": "04:30 PM - 12:30 AM"
    },
    "todayHoursLabel": "04:30 PM - 12:30 AM",
    "isOpen24x7": false,
    "dressCode": "Smart Casual",
    "priceRange": "THREE",
    "priceRangeSymbol": "$$$",
    "features": [
      "Rooftop View",
      "Open Grill",
      "Botanical Bar"
    ],
    "dietaryOptions": [
      "Vegetarian",
      "Vegan",
      "Gluten-Free"
    ],
    "chef": {
      "name": "Chef Meera Nair",
      "title": "Master Grill Chef",
      "bio": "Trained across Istanbul and Bengaluru, Chef Meera pairs open-flame char cooking with heirloom South Indian botanicals.",
      "image": "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=600&q=80"
    },
    "featured": true,
    "tableBookingEnabled": true,
    "rating": 4.8,
    "reviewCount": 196,
    "dishCount": 5
  }
];

export const FALLBACK_MENU_ITEMS: MenuItemDTO[] = [
  {
    "id": "the-golden-leaf-rayalaseema-royal-lamb-chops",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Rayalaseema Royal Lamb Chops",
    "description": "Tender lamb rack marinated in stone-ground Guntur chilies, roasted coriander, and Srikalahasti heirloom spices, slow-seared in a clay tandoor.",
    "price": 1850,
    "currency": "INR",
    "category": "Chef Signatures",
    "course": "main",
    "dietary": [
      "Gluten-Free",
      "High Protein"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Chef's Pick",
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": false,
    "isVeg": false,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 28,
    "calories": 640,
    "servingSize": "4 Chops · Serves 1–2",
    "variants": [
      {
        "id": "reg",
        "name": "Half Rack (4 Chops)",
        "priceDelta": 0
      },
      {
        "id": "full",
        "name": "Royal Platter (8 Chops)",
        "priceDelta": 1450
      }
    ],
    "addons": [
      {
        "id": "mint-chutney",
        "name": "Smoked Mint & Walnut Chutney",
        "price": 140,
        "isVeg": true
      },
      {
        "id": "garlic-naan",
        "name": "Truffle Butter Garlic Naan",
        "price": 220,
        "isVeg": true
      },
      {
        "id": "ghee-rice",
        "name": "Jeera Basmati Side",
        "price": 280,
        "isVeg": true
      }
    ],
    "pairings": [
      "Kokum Mint Fizz",
      "Butter Garlic Naan"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 1
  },
  {
    "id": "the-golden-leaf-avocado-shahi-galouti",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Avocado Shahi Galouti",
    "description": "Melt-in-the-mouth vegetarian kebab of charred avocado, green peas, and smoked cashew infused with 25 royal Awadhi spices on saffron warqi paratha.",
    "price": 950,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Vegetarian"
    ],
    "allergens": [
      "Nuts",
      "Gluten",
      "Dairy"
    ],
    "tags": [
      "Signature",
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": 420,
    "servingSize": "4 Pieces · Serves 2",
    "variants": [
      {
        "id": "reg",
        "name": "Regular (4 Pcs)",
        "priceDelta": 0
      },
      {
        "id": "share",
        "name": "Sharing Platter (8 Pcs)",
        "priceDelta": 750
      }
    ],
    "addons": [
      {
        "id": "extra-paratha",
        "name": "Extra Warqi Paratha (2 Pcs)",
        "price": 180,
        "isVeg": true
      },
      {
        "id": "truffle-raita",
        "name": "Pomegranate Burhani Raita",
        "price": 160,
        "isVeg": true
      }
    ],
    "pairings": [
      "Royal Dal G7",
      "Rose Petal Lassi"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 2
  },
  {
    "id": "the-golden-leaf-paneer-angara-tikka",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Paneer Angara Tikka",
    "description": "Artisanal malai cottage cheese marinated overnight in Kashmiri chili yogurt, char-grilled over applewood charcoal with bell peppers.",
    "price": 680,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 20,
    "calories": 390,
    "servingSize": "6 Cubes · Serves 2",
    "variants": [
      {
        "id": "reg",
        "name": "Classic (6 Pcs)",
        "priceDelta": 0
      },
      {
        "id": "platter",
        "name": "Tandoori Mix (10 Pcs)",
        "priceDelta": 420
      }
    ],
    "addons": [
      {
        "id": "laccha",
        "name": "Mint Laccha Onion & Lime",
        "price": 90,
        "isVeg": true
      },
      {
        "id": "roomali",
        "name": "Roomali Roti (2 Pcs)",
        "price": 160,
        "isVeg": true
      }
    ],
    "pairings": [
      "Saffron Masala Chaas",
      "Dal G7"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 3
  },
  {
    "id": "the-golden-leaf-g7-signature-nalli-nihari",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "G7 Signature Nalli Nihari",
    "description": "Slow-braised lamb shank simmered for 8 hours with saffron, star anise, and marrow reduction. Served with bone garnish, ginger juliennes & green chili.",
    "price": 1650,
    "currency": "INR",
    "category": "Chef Signatures",
    "course": "main",
    "dietary": [
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": false,
    "isVeg": false,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 25,
    "calories": 720,
    "servingSize": "450g · Serves 1–2",
    "variants": [
      {
        "id": "single",
        "name": "Single Shank",
        "priceDelta": 0
      },
      {
        "id": "royal",
        "name": "Double Feast (With 2 Kulchas)",
        "priceDelta": 1290
      }
    ],
    "addons": [
      {
        "id": "khamiri",
        "name": "Khamiri Roti (2 Pcs)",
        "price": 180,
        "isVeg": true
      },
      {
        "id": "sheermal",
        "name": "Saffron Sheermal",
        "price": 240,
        "isVeg": true
      }
    ],
    "pairings": [
      "Saffron Sheermal",
      "Shahi Tukda"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 4
  },
  {
    "id": "the-golden-leaf-royal-dal-g7-24-hour-slow-cooked",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Royal Dal G7 (24-Hour Slow Cooked)",
    "description": "Whole black urad lentils slow-simmered overnight on glowing charcoal embers, finished with white cultured butter, roasted tomato purée, and cream.",
    "price": 620,
    "currency": "INR",
    "category": "Royal Mains",
    "course": "main",
    "dietary": [
      "Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "Heritage"
    ],
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 15,
    "calories": 480,
    "servingSize": "400g · Serves 2",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Copper Handi",
        "priceDelta": 480
      }
    ],
    "addons": [
      {
        "id": "extra-butter",
        "name": "Churned White Butter Dollop",
        "price": 80,
        "isVeg": true
      },
      {
        "id": "butter-naan",
        "name": "Butter Naan (2 Pcs)",
        "price": 190,
        "isVeg": true
      },
      {
        "id": "jeera-rice",
        "name": "Aged Basmati Jeera Pulao",
        "price": 320,
        "isVeg": true
      }
    ],
    "pairings": [
      "Truffle Butter Garlic Naan",
      "Burhani Raita"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 5
  },
  {
    "id": "the-golden-leaf-nellore-natu-kodi-biryani",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Nellore Natu Kodi Biryani",
    "description": "Aromatic aged basmati layered with country chicken, caramelized shallots, fresh mint, saffron milk, and fiery Nellore spices sealed under flaky dough.",
    "price": 890,
    "currency": "INR",
    "category": "Biryanis & Rice",
    "course": "rice",
    "dietary": [
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Regional Star",
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 3,
    "vegetarian": false,
    "isVeg": false,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 25,
    "calories": 690,
    "servingSize": "550g · Serves 1–2",
    "variants": [
      {
        "id": "single",
        "name": "Individual Handi",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Matka (Serves 4)",
        "priceDelta": 1150
      }
    ],
    "addons": [
      {
        "id": "salan",
        "name": "Roasted Peanut Mirchi Ka Salan",
        "price": 120,
        "isVeg": true
      },
      {
        "id": "boiled-egg",
        "name": "Masala Roast Egg (2 Pcs)",
        "price": 110,
        "isVeg": false
      },
      {
        "id": "raita",
        "name": "Cucumber Mint Raita",
        "price": 120,
        "isVeg": true
      }
    ],
    "pairings": [
      "Rose Petal Lassi",
      "Double Ka Meetha"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 6
  },
  {
    "id": "the-golden-leaf-subz-jackfruit-dum-biryani",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Subz Jackfruit Dum Biryani",
    "description": "Young tender jackfruit marinated in heirloom potli spices and layered with saffron-kissed basmati rice, rose water, and crispy golden nuts.",
    "price": 690,
    "currency": "INR",
    "category": "Biryanis & Rice",
    "course": "rice",
    "dietary": [
      "Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [
      "Nuts",
      "Dairy"
    ],
    "tags": [
      "Chef’s Pick"
    ],
    "image": "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 25,
    "calories": 540,
    "servingSize": "500g · Serves 1–2",
    "variants": [
      {
        "id": "single",
        "name": "Individual Handi",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Matka (Serves 4)",
        "priceDelta": 890
      }
    ],
    "addons": [
      {
        "id": "salan",
        "name": "Mirchi Ka Salan",
        "price": 120,
        "isVeg": true
      },
      {
        "id": "raita",
        "name": "Cucumber Mint Raita",
        "price": 120,
        "isVeg": true
      }
    ],
    "pairings": [
      "Saffron Masala Chaas",
      "Rasmalai"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 7
  },
  {
    "id": "the-golden-leaf-truffle-butter-garlic-naan",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Truffle Butter Garlic Naan",
    "description": "Blistered clay-oven sourdough naan brushed with black truffle butter, roasted garlic confit, and flaky sea salt.",
    "price": 220,
    "currency": "INR",
    "category": "Artisan Breads",
    "course": "bread",
    "dietary": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten",
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 10,
    "calories": 290,
    "servingSize": "1 Large Naan (Cut in 2)",
    "variants": [
      {
        "id": "one",
        "name": "Single Naan",
        "priceDelta": 0
      },
      {
        "id": "basket",
        "name": "Bread Basket (Naan, Kulcha, Roti)",
        "priceDelta": 340
      }
    ],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "A2 Desi Ghee Brush",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Royal Dal G7",
      "Nalli Nihari"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 8
  },
  {
    "id": "the-golden-leaf-saffron-rose-rasmalai-tres-leches",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "Saffron Rose Rasmalai Tres Leches",
    "description": "A playful royal finale merging pillowy cottage cheese dumplings soaked in Kashmiri kesar rabri with delicate pistachio praline and edible gold leaf.",
    "price": 490,
    "currency": "INR",
    "category": "Desserts",
    "course": "dessert",
    "dietary": [
      "Vegetarian",
      "Eggless"
    ],
    "allergens": [
      "Dairy",
      "Nuts",
      "Gluten"
    ],
    "tags": [
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 10,
    "calories": 380,
    "servingSize": "1 Portion · Serves 1–2",
    "variants": [
      {
        "id": "single",
        "name": "Single Portion",
        "priceDelta": 0
      },
      {
        "id": "box",
        "name": "Gift Box of 4",
        "priceDelta": 1290
      }
    ],
    "addons": [
      {
        "id": "pistachio",
        "name": "Extra Roasted Pistachio Crumb",
        "price": 90,
        "isVeg": true
      }
    ],
    "pairings": [
      "G7 Kumbakonam Filter Kaapi"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 9
  },
  {
    "id": "the-golden-leaf-g7-royal-celebration-box-serves-4",
    "restaurantId": "the-golden-leaf",
    "restaurantName": "The Golden Leaf",
    "name": "G7 Royal Celebration Box (Serves 4)",
    "description": "Our signature gold-embossed dining hamper: 1 Paneer Angara, 1 Royal Dal G7, 1 Dum Biryani (Veg or Chicken), 4 Artisan Breads, Salan, Raita & 4 Saffron Desserts.",
    "price": 3450,
    "currency": "INR",
    "category": "Celebration Boxes",
    "course": "box",
    "dietary": [
      "Vegetarian Option"
    ],
    "allergens": [
      "Dairy",
      "Nuts",
      "Gluten"
    ],
    "tags": [
      "Value Feast",
      "Celebration"
    ],
    "image": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 35,
    "calories": 2400,
    "servingSize": "Complete Feast · Serves 4",
    "variants": [
      {
        "id": "veg",
        "name": "Royal Vegetarian Box",
        "priceDelta": 0
      },
      {
        "id": "nonveg",
        "name": "Royal Non-Veg Box (Lamb + Biryani)",
        "priceDelta": 950
      }
    ],
    "addons": [
      {
        "id": "drinks",
        "name": "Add 4 Craft Mocktails",
        "price": 780,
        "isVeg": true
      },
      {
        "id": "card",
        "name": "Handwritten Occasion Card",
        "price": 0,
        "isVeg": true
      }
    ],
    "pairings": [
      "Handwritten Greeting Note"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 10
  },
  {
    "id": "lotus-all-day-cafe-g7-organic-ghee-podi-dosa",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "G7 Organic Ghee Podi Dosa",
    "description": "Crispy fermented heritage rice crepe dusted with stone-ground gun-powder podi and A2 cow ghee, served with three fresh chutneys & drumstick sambar.",
    "price": 450,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "24/7 Classic"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 14,
    "calories": 410,
    "servingSize": "1 Jumbo Dosa + 4 Sides",
    "variants": [
      {
        "id": "plain",
        "name": "Classic Ghee Podi",
        "priceDelta": 0
      },
      {
        "id": "masala",
        "name": "Potato Masala Filled",
        "priceDelta": 60
      }
    ],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra A2 Desi Ghee",
        "price": 70,
        "isVeg": true
      },
      {
        "id": "vada",
        "name": "Crispy Medu Vada (2 Pcs)",
        "price": 180,
        "isVeg": true
      },
      {
        "id": "coffee",
        "name": "Filter Kaapi Pairing",
        "price": 180,
        "isVeg": true
      }
    ],
    "pairings": [
      "G7 Kumbakonam Filter Kaapi",
      "Medu Vada"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 1
  },
  {
    "id": "lotus-all-day-cafe-tirupati-temple-style-satvik-thali",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "Tirupati Temple-Style Satvik Thali",
    "description": "Pure, wholesome vegetarian platter crafted without onion or garlic: Pulihora, Sweet Pongal, Mudda Pappu with ghee, seasonal avial, curd rice, appalam & payasam.",
    "price": 780,
    "currency": "INR",
    "category": "Satvik & Jain",
    "course": "main",
    "dietary": [
      "Vegetarian",
      "Satvik",
      "Jain"
    ],
    "allergens": [
      "Dairy",
      "Nuts"
    ],
    "tags": [
      "Satvik Special",
      "Pilgrim Favorite"
    ],
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 20,
    "calories": 620,
    "servingSize": "Full Brass-Style Platter · Serves 1",
    "variants": [
      {
        "id": "single",
        "name": "Individual Thali",
        "priceDelta": 0
      },
      {
        "id": "travel",
        "name": "Traveler Sealed Bento Box",
        "priceDelta": 60
      }
    ],
    "addons": [
      {
        "id": "extra-payasam",
        "name": "Warm Vermicelli Payasam Cup",
        "price": 160,
        "isVeg": true
      },
      {
        "id": "buttermilk",
        "name": "Spiced Curry-Leaf Buttermilk",
        "price": 140,
        "isVeg": true
      }
    ],
    "pairings": [
      "Spiced Curry-Leaf Buttermilk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 2
  },
  {
    "id": "lotus-all-day-cafe-srikalahasti-idli-trio-sambar",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "Srikalahasti Idli Trio & Sambar",
    "description": "Cloud-soft steamed rice cakes infused with three artisanal toppings: classic white, karivepaku curry-leaf podi, and saffron-cashew butter.",
    "price": 380,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Vegetarian",
      "Gluten-Free",
      "Jain"
    ],
    "allergens": [
      "Dairy",
      "Nuts"
    ],
    "tags": [
      "Light & Healthy"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": 320,
    "servingSize": "3 Large Idlis",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Trio",
        "priceDelta": 0
      },
      {
        "id": "combo",
        "name": "With Crispy Vada & Filter Coffee",
        "priceDelta": 290
      }
    ],
    "addons": [
      {
        "id": "extra-sambar",
        "name": "Extra Hot Sambar Bowl",
        "price": 90,
        "isVeg": true
      }
    ],
    "pairings": [
      "Fresh Tender Coconut Water"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 3
  },
  {
    "id": "lotus-all-day-cafe-truffle-wild-mushroom-risotto",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "Truffle Wild Mushroom Risotto",
    "description": "Creamy Carnaroli rice slow-folded with porcini & shiitake mushrooms, aged Parmigiano-Reggiano, thyme oil, and crispy sage leaves.",
    "price": 890,
    "currency": "INR",
    "category": "Global Plates",
    "course": "main",
    "dietary": [
      "Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Chef's Pick"
    ],
    "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 22,
    "calories": 560,
    "servingSize": "380g · Serves 1",
    "variants": [
      {
        "id": "veg",
        "name": "Wild Mushroom (Veg)",
        "priceDelta": 0
      },
      {
        "id": "chicken",
        "name": "With Char-Grilled Chicken",
        "priceDelta": 260
      }
    ],
    "addons": [
      {
        "id": "garlic-bread",
        "name": "Rosemary Focaccia (2 Slices)",
        "price": 180,
        "isVeg": true
      },
      {
        "id": "truffle-oil",
        "name": "Extra White Truffle Drizzle",
        "price": 220,
        "isVeg": true
      }
    ],
    "pairings": [
      "Sparkling Elderflower Cooler"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 4
  },
  {
    "id": "lotus-all-day-cafe-burrata-heirloom-tomato-flatbread",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "Burrata & Heirloom Tomato Flatbread",
    "description": "Hand-stretched sourdough crust baked in a stone oven with San Marzano sauce, fresh creamy burrata, basil pesto, and aged balsamic glaze.",
    "price": 820,
    "currency": "INR",
    "category": "Global Plates",
    "course": "main",
    "dietary": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten",
      "Dairy",
      "Nuts"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": 610,
    "servingSize": "12 inch · Serves 2",
    "variants": [
      {
        "id": "regular",
        "name": "Classic Sourdough 12\"",
        "priceDelta": 0
      },
      {
        "id": "gf",
        "name": "Gluten-Free Almond Crust",
        "priceDelta": 180
      }
    ],
    "addons": [
      {
        "id": "olives",
        "name": "Kalamata Olives & Jalapeños",
        "price": 120,
        "isVeg": true
      },
      {
        "id": "extra-burrata",
        "name": "Extra Burrata Ball",
        "price": 280,
        "isVeg": true
      }
    ],
    "pairings": [
      "Iced Peach Verbena Tea"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 5
  },
  {
    "id": "lotus-all-day-cafe-golden-quinoa-roasted-harvest-bowl",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "Golden Quinoa & Roasted Harvest Bowl",
    "description": "Protein-rich tri-color quinoa, roasted sweet potato, crisp chickpeas, avocado crema, pomegranate, toasted seeds & citrus-tahini dressing.",
    "price": 640,
    "currency": "INR",
    "category": "Satvik & Jain",
    "course": "main",
    "dietary": [
      "Vegan",
      "Gluten-Free",
      "Jain",
      "Wellness"
    ],
    "allergens": [
      "Sesame"
    ],
    "tags": [
      "Wellness",
      "Vegan"
    ],
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 14,
    "calories": 430,
    "servingSize": "420g · Serves 1",
    "variants": [
      {
        "id": "vegan",
        "name": "Plant-Based Harvest",
        "priceDelta": 0
      },
      {
        "id": "paneer",
        "name": "Add Grilled Paneer",
        "priceDelta": 160
      },
      {
        "id": "chicken",
        "name": "Add Herb Chicken",
        "priceDelta": 220
      }
    ],
    "addons": [
      {
        "id": "extra-avo",
        "name": "Half Fresh Avocado",
        "price": 190,
        "isVeg": true
      }
    ],
    "pairings": [
      "Turmeric Ginger Immunity Shot"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 6
  },
  {
    "id": "lotus-all-day-cafe-g7-grand-club-sandwich-late-night",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "G7 Grand Club Sandwich (Late Night)",
    "description": "Triple-decker toasted brioche layered with house-made pesto mayo, heirloom tomatoes, avocado, aged cheddar, crisp lettuce & hand-cut truffle fries.",
    "price": 590,
    "currency": "INR",
    "category": "Global Plates",
    "course": "main",
    "dietary": [
      "Vegetarian Option"
    ],
    "allergens": [
      "Gluten",
      "Dairy",
      "Egg"
    ],
    "tags": [
      "24/7 Favorite"
    ],
    "image": "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 15,
    "calories": 580,
    "servingSize": "4 Halves + Truffle Fries",
    "variants": [
      {
        "id": "veg",
        "name": "Grilled Paneer & Avocado (Veg)",
        "priceDelta": 0
      },
      {
        "id": "chicken",
        "name": "Smoked Chicken & Fried Egg",
        "priceDelta": 160
      }
    ],
    "addons": [
      {
        "id": "cheese-dip",
        "name": "Warm Smoked Cheddar Dip",
        "price": 110,
        "isVeg": true
      }
    ],
    "pairings": [
      "G7 Kumbakonam Filter Kaapi"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 7
  },
  {
    "id": "lotus-all-day-cafe-g7-kumbakonam-filter-kaapi",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "G7 Kumbakonam Filter Kaapi",
    "description": "Single-estate Chikmagalur arabica & chicory decoction slow-dripped in brass filters, poured high with frothy organic A2 farm milk.",
    "price": 240,
    "currency": "INR",
    "category": "Beverages",
    "course": "beverage",
    "dietary": [
      "Vegetarian",
      "Gluten-Free",
      "Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "Local Icon"
    ],
    "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 8,
    "calories": 140,
    "servingSize": "180ml Thermal Brass-Style Cup",
    "variants": [
      {
        "id": "hot",
        "name": "Hot Classic",
        "priceDelta": 0
      },
      {
        "id": "flask",
        "name": "In-Room Thermal Flask (Serves 4)",
        "priceDelta": 480
      }
    ],
    "addons": [
      {
        "id": "jaggery",
        "name": "Organic Palm Jaggery Sugar",
        "price": 20,
        "isVeg": true
      }
    ],
    "pairings": [
      "G7 Organic Ghee Podi Dosa"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 8
  },
  {
    "id": "lotus-all-day-cafe-warm-belgian-chocolate-fondant",
    "restaurantId": "lotus-all-day-cafe",
    "restaurantName": "Lotus All-Day Cafe",
    "name": "Warm Belgian Chocolate Fondant",
    "description": "70% single-origin dark chocolate molten lava cake with Madagascar vanilla bean gelato and salted caramel tuile.",
    "price": 540,
    "currency": "INR",
    "category": "Desserts",
    "course": "dessert",
    "dietary": [
      "Vegetarian"
    ],
    "allergens": [
      "Gluten",
      "Dairy",
      "Egg"
    ],
    "tags": [
      "Indulgent"
    ],
    "image": "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": true,
    "isJainAvailable": false,
    "prepTimeMinutes": 16,
    "calories": 510,
    "servingSize": "1 Molten Cake + Gelato",
    "variants": [
      {
        "id": "classic",
        "name": "With Vanilla Bean Gelato",
        "priceDelta": 0
      },
      {
        "id": "hazelnut",
        "name": "With Hazelnut Praline Gelato",
        "priceDelta": 90
      }
    ],
    "addons": [
      {
        "id": "berries",
        "name": "Fresh Berry Compote",
        "price": 120,
        "isVeg": true
      }
    ],
    "pairings": [
      "Espresso Tonic"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 9
  },
  {
    "id": "deccan-sky-grill-char-grilled-harissa-tiger-prawns",
    "restaurantId": "deccan-sky-grill",
    "restaurantName": "Deccan Sky Grill",
    "name": "Char-Grilled Harissa Tiger Prawns",
    "description": "Jumbo coastal prawns glazed in smoky citrus harissa butter, blistered over open charcoal with fennel-orange salad and charred sourdough.",
    "price": 1380,
    "currency": "INR",
    "category": "Small Plates & Grill",
    "course": "starter",
    "dietary": [
      "High Protein"
    ],
    "allergens": [
      "Shellfish",
      "Dairy",
      "Gluten"
    ],
    "tags": [
      "Chef's Pick",
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": false,
    "isVeg": false,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 20,
    "calories": 380,
    "servingSize": "5 Jumbo Prawns",
    "variants": [
      {
        "id": "reg",
        "name": "Starter (5 Prawns)",
        "priceDelta": 0
      },
      {
        "id": "main",
        "name": "Main Platter (9 Prawns + Herb Rice)",
        "priceDelta": 890
      }
    ],
    "addons": [
      {
        "id": "garlic-butter",
        "name": "Smoked Garlic Dip",
        "price": 110,
        "isVeg": true
      }
    ],
    "pairings": [
      "Kokum Mint Spritz"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 1
  },
  {
    "id": "deccan-sky-grill-wood-fired-peri-peri-chicken-skewers",
    "restaurantId": "deccan-sky-grill",
    "restaurantName": "Deccan Sky Grill",
    "name": "Wood-Fired Peri-Peri Chicken Skewers",
    "description": "Succulent free-range chicken thighs flame-roasted on bamboo skewers with roasted pineapple glaze, toum garlic whip, and pickled turnip.",
    "price": 760,
    "currency": "INR",
    "category": "Small Plates & Grill",
    "course": "starter",
    "dietary": [
      "Gluten-Free",
      "High Protein"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": false,
    "isVeg": false,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": 440,
    "servingSize": "4 Skewers · Serves 2",
    "variants": [
      {
        "id": "reg",
        "name": "4 Skewers",
        "priceDelta": 0
      },
      {
        "id": "bucket",
        "name": "Sharing Platter (8 Skewers + Fries)",
        "priceDelta": 650
      }
    ],
    "addons": [
      {
        "id": "pita",
        "name": "Warm Zaatar Pita (2 Pcs)",
        "price": 160,
        "isVeg": true
      }
    ],
    "pairings": [
      "Smoked Rosemary Lemonade"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 2
  },
  {
    "id": "deccan-sky-grill-artisanal-mezze-truffle-hummus-board",
    "restaurantId": "deccan-sky-grill",
    "restaurantName": "Deccan Sky Grill",
    "name": "Artisanal Mezze & Truffle Hummus Board",
    "description": "Velvety truffle hummus, smoky baba ghanoush, muhammara, crispy falafel, marinated olives, warm zaatar pita & spiced lavash.",
    "price": 720,
    "currency": "INR",
    "category": "Small Plates & Grill",
    "course": "starter",
    "dietary": [
      "Vegetarian",
      "Vegan"
    ],
    "allergens": [
      "Sesame",
      "Gluten",
      "Nuts"
    ],
    "tags": [
      "Great to Share",
      "Vegan"
    ],
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 14,
    "calories": 520,
    "servingSize": "Sharing Board · Serves 2–3",
    "variants": [
      {
        "id": "classic",
        "name": "Classic Veg Board",
        "priceDelta": 0
      },
      {
        "id": "grand",
        "name": "Grand Board with Halloumi",
        "priceDelta": 340
      }
    ],
    "addons": [
      {
        "id": "extra-pita",
        "name": "Extra Warm Pita Basket",
        "price": 150,
        "isVeg": true
      }
    ],
    "pairings": [
      "Kokum Mint Spritz"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 3
  },
  {
    "id": "deccan-sky-grill-kokum-mint-botanical-spritz",
    "restaurantId": "deccan-sky-grill",
    "restaurantName": "Deccan Sky Grill",
    "name": "Kokum Mint Botanical Spritz",
    "description": "Coastal red kokum infusion shaken with garden mint, lime zest, sea salt rim, and crisp artisanal botanical tonic.",
    "price": 320,
    "currency": "INR",
    "category": "Beverages",
    "course": "beverage",
    "dietary": [
      "Vegan",
      "Gluten-Free",
      "Jain"
    ],
    "allergens": [],
    "tags": [
      "Signature Cooler"
    ],
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": 95,
    "servingSize": "300ml Chilled Bottle",
    "variants": [
      {
        "id": "single",
        "name": "Single Glass / Bottle",
        "priceDelta": 0
      },
      {
        "id": "duo",
        "name": "Pair of 2 Bottles",
        "priceDelta": 260
      }
    ],
    "addons": [],
    "pairings": [
      "Harissa Tiger Prawns"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 4
  },
  {
    "id": "deccan-sky-grill-rose-petal-pistachio-royal-lassi",
    "restaurantId": "deccan-sky-grill",
    "restaurantName": "Deccan Sky Grill",
    "name": "Rose Petal & Pistachio Royal Lassi",
    "description": "Thick probiotic farm-curd lassi delicately churned with Kannauj rose water, green cardamom, saffron threads, and crushed Iranian pistachios.",
    "price": 290,
    "currency": "INR",
    "category": "Beverages",
    "course": "beverage",
    "dietary": [
      "Vegetarian",
      "Gluten-Free",
      "Jain"
    ],
    "allergens": [
      "Dairy",
      "Nuts"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": 210,
    "servingSize": "300ml Sealed Glass Bottle",
    "variants": [
      {
        "id": "sweet",
        "name": "Classic Royal Sweet",
        "priceDelta": 0
      },
      {
        "id": "lite",
        "name": "Low-Sugar Honey Edition",
        "priceDelta": 30
      }
    ],
    "addons": [],
    "pairings": [
      "Nellore Natu Kodi Biryani"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 5
  }
];

export function getFallbackRestaurantWithMenu(id: string): RestaurantDTO | null {
  const found = FALLBACK_RESTAURANTS.find((r) => r.id === id);
  if (!found) return null;
  return {
    ...found,
    menuItems: FALLBACK_MENU_ITEMS.filter((m) => m.restaurantId === found.id),
  };
}

// Ephemeral in-memory order store for serverless demo mode when no persistent DB is connected
const globalForOrders = globalThis as unknown as {
  __g7FallbackOrders?: Map<string, FoodOrderDTO>;
  __g7FallbackAvailability?: Map<string, boolean>;
};

export function getFallbackOrderStore(): Map<string, FoodOrderDTO> {
  if (!globalForOrders.__g7FallbackOrders) {
    globalForOrders.__g7FallbackOrders = new Map();
  }
  return globalForOrders.__g7FallbackOrders;
}

export function getFallbackAvailabilityMap(): Map<string, boolean> {
  if (!globalForOrders.__g7FallbackAvailability) {
    globalForOrders.__g7FallbackAvailability = new Map();
  }
  return globalForOrders.__g7FallbackAvailability;
}
