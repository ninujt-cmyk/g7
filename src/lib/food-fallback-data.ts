import type { FoodOrderDTO, MenuItemDTO, RestaurantDTO } from './food-ordering';

/**
 * Official G7 Restaurant Pure Veg Menu (extracted directly from G7 Menu.pdf).
 * 100% Pure Vegetarian · Taste | Trust | Purity — In Every Bowl.
 * Total: 3 Pure Veg counters & 121 authentic dishes.
 */
export const FALLBACK_RESTAURANTS: RestaurantDTO[] = [
  {
    "id": "g7-tiffins-kitchen",
    "name": "G7 Tiffins & Morning Kitchen",
    "description": "100% Pure Vegetarian South Indian breakfast & traditional midday meals. Hot idlies, crispy ghee karam dosas, mini tiffins, and wholesome Satvik thalis crafted fresh from 6:00 AM.",
    "shortDescription": "Pure Veg South Indian tiffins, dosas & midday thalis.",
    "cuisine": [
      "South Indian",
      "Pure Veg",
      "Satvik"
    ],
    "mealTypes": [
      "Breakfast",
      "Mini Tiffin",
      "Lunch"
    ],
    "images": [
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80"
    ],
    "capacity": 120,
    "openingHours": {
      "weekdays": "06:00 AM - 04:00 PM",
      "weekends": "06:00 AM - 04:00 PM"
    },
    "todayHoursLabel": "06:00 AM - 04:00 PM",
    "isOpen24x7": false,
    "dressCode": "Smart Casual",
    "priceRange": "ONE",
    "priceRangeSymbol": "₹",
    "features": [
      "100% Pure Veg",
      "Satvik & Jain Friendly",
      "Live Dosa Tawa"
    ],
    "dietaryOptions": [
      "Pure Vegetarian",
      "Jain / Satvik",
      "Gluten-Free Options"
    ],
    "chef": {
      "name": "Chef Raghavan Pillai",
      "title": "Executive Culinary Director",
      "bio": "Master of South Indian heritage breakfasts and temple-pure Satvik meals crafted in cow ghee.",
      "image": "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80"
    },
    "featured": true,
    "tableBookingEnabled": true,
    "rating": 4.9,
    "reviewCount": 412,
    "dishCount": 33
  },
  {
    "id": "g7-spice-house",
    "name": "G7 Pure Veg Spice House",
    "description": "Our signature Pure Veg dining hall serving piping soups, crispy Indo-Chinese & South Indian starters, tandoor breads, royal paneer & kaju curries, dum biryanis, fried rice, and wok noodles.",
    "shortDescription": "Pure Veg starters, royal curries, breads, biryanis & noodles.",
    "cuisine": [
      "North Indian",
      "Andhra Pure Veg",
      "Indo-Chinese"
    ],
    "mealTypes": [
      "Lunch",
      "Dinner"
    ],
    "images": [
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80"
    ],
    "capacity": 110,
    "openingHours": {
      "weekdays": "12:00 PM - 04:00 PM, 07:00 PM - 11:00 PM",
      "weekends": "12:00 PM - 04:00 PM, 07:00 PM - 11:00 PM"
    },
    "todayHoursLabel": "12–4 PM & 7–11 PM",
    "isOpen24x7": false,
    "dressCode": "Casual Elegant",
    "priceRange": "TWO",
    "priceRangeSymbol": "₹₹",
    "features": [
      "100% Pure Veg",
      "Family Dining",
      "Dedicated Jain Line"
    ],
    "dietaryOptions": [
      "Pure Vegetarian",
      "Vegan Options",
      "Jain / Satvik"
    ],
    "chef": {
      "name": "Chef Arjun Prasad",
      "title": "Head Curry & Tandoor Chef",
      "bio": "Specializing in stone-ground masalas, silky cashew gravies, and wok-tossed vegetarian specialties.",
      "image": "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=600&q=80"
    },
    "featured": true,
    "tableBookingEnabled": true,
    "rating": 4.8,
    "reviewCount": 368,
    "dishCount": 66
  },
  {
    "id": "g7-beverages-creamery",
    "name": "G7 Beverages & Creamery",
    "description": "Round-the-clock pure veg tea, filter coffee, cold-pressed fresh fruit juices, sweet & salt lassi, and creamy ice cream scoops to refresh pilgrims and highway travelers anytime.",
    "shortDescription": "24/7 tea, coffee, fresh fruit juices, lassi & ice creams.",
    "cuisine": [
      "Beverages",
      "Fresh Juices",
      "Ice Cream"
    ],
    "mealTypes": [
      "All Day",
      "Round The Clock"
    ],
    "images": [
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80"
    ],
    "capacity": 60,
    "openingHours": {
      "weekdays": "Open 24/7",
      "weekends": "Open 24/7"
    },
    "todayHoursLabel": "Open 24/7",
    "isOpen24x7": true,
    "dressCode": "Casual",
    "priceRange": "ONE",
    "priceRangeSymbol": "₹",
    "features": [
      "Open 24/7",
      "Fresh Cold-Pressed Juices",
      "100% Eggless Ice Creams"
    ],
    "dietaryOptions": [
      "Pure Vegetarian",
      "Vegan Juices",
      "Eggless Desserts"
    ],
    "chef": {
      "name": "Chef Meera Nair",
      "title": "Beverage & Dessert Lead",
      "bio": "Curating aromatic brews, fresh seasonal juices, and nostalgic creamy scoops round the clock.",
      "image": "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=600&q=80"
    },
    "featured": true,
    "tableBookingEnabled": false,
    "rating": 4.9,
    "reviewCount": 289,
    "dishCount": 22
  }
];

export const FALLBACK_MENU_ITEMS: (MenuItemDTO & { ingredientKeys?: string[] })[] = [
  {
    "id": "g7-tiffins-kitchen-idly-2-pc-0",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Idly (2 Pc)",
    "description": "Soft steamed rice-and-lentil idlies served piping hot with fresh coconut chutney and sambar.",
    "price": 50,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Pure Veg"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "batter",
      "dal",
      "coconut",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 1
  },
  {
    "id": "g7-tiffins-kitchen-idly-1-vada-1-1",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Idly (1) + Vada (1)",
    "description": "The classic South Indian combo — one pillowy steamed idly paired with a golden crispy medu vada.",
    "price": 60,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "batter",
      "dal",
      "pepper",
      "coconut",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 2
  },
  {
    "id": "g7-tiffins-kitchen-upma-2",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Upma",
    "description": "Warm, comforting roasted rava cooked with ghee, mustard seeds, cashews, and fresh curry leaves.",
    "price": 80,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Light"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "mustard",
      "curry-leaves",
      "cashew",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 3
  },
  {
    "id": "g7-tiffins-kitchen-pongal-3",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Pongal",
    "description": "Creamy golden ven pongal tempered generously in pure cow ghee with cracked black pepper and cashews.",
    "price": 80,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Classic"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "dal",
      "ghee",
      "pepper",
      "cashew",
      "cumin"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 4
  },
  {
    "id": "g7-tiffins-kitchen-pesarattu-4",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Pesarattu",
    "description": "Wholesome Andhra green gram crepe griddled crisp and served with fresh ginger and coconut chutneys.",
    "price": 100,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "High Protein"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "dal",
      "green-chilli",
      "ginger",
      "cumin",
      "coconut"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 5
  },
  {
    "id": "g7-tiffins-kitchen-onion-pesarattu-5",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Onion Pesarattu",
    "description": "Crispy protein-rich green gram crepe topped generously with sweet chopped red onions and green chilli.",
    "price": 120,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Regional"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "dal",
      "onion",
      "green-chilli",
      "ginger",
      "cumin",
      "coconut"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 6
  },
  {
    "id": "g7-tiffins-kitchen-onion-uttapam-6",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Onion Uttapam",
    "description": "Thick, soft fermented rice pancake studded with crisp caramelized onions and garden coriander.",
    "price": 120,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "batter",
      "onion",
      "green-chilli",
      "coriander",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 7
  },
  {
    "id": "g7-tiffins-kitchen-plain-uttapam-7",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Plain Uttapam",
    "description": "Golden spongy South Indian uttapam cooked light on the tawa with fresh chutney trio and sambar.",
    "price": 100,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Pure Veg"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "batter",
      "ghee",
      "coconut",
      "curry-leaves",
      "dal"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 8
  },
  {
    "id": "g7-tiffins-kitchen-button-idly-8",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Button Idly",
    "description": "Adorable bite-sized mini idlies bathed in warm aromatic sambar, ghee, and fresh coriander.",
    "price": 110,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Kids Favorite"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "batter",
      "dal",
      "ghee",
      "turmeric",
      "curry-leaves",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 9
  },
  {
    "id": "g7-tiffins-kitchen-sambar-vada-2-9",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Sambar Vada (2)",
    "description": "Two crisp lentil vadas soaked gently in rich, tangy drumstick sambar until tender inside.",
    "price": 80,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Classic"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "dal",
      "tamarind",
      "curry-leaves",
      "mustard",
      "pepper"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 10
  },
  {
    "id": "g7-tiffins-kitchen-sambar-idly-2-10",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Sambar Idly (2)",
    "description": "Two fluffy idlies drenched in steaming homestyle sambar with a fragrant spoon of pure ghee.",
    "price": 70,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Comfort"
    ],
    "image": "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "batter",
      "dal",
      "tamarind",
      "curry-leaves",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 11
  },
  {
    "id": "g7-tiffins-kitchen-poori-2-11",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Poori (2)",
    "description": "Two puffed golden whole-wheat pooris paired with comforting spiced yellow potato masala.",
    "price": 110,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Morning Hit"
    ],
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "potato",
      "turmeric",
      "mustard",
      "onion",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 12
  },
  {
    "id": "g7-tiffins-kitchen-plain-dosa-12",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Plain Dosa",
    "description": "Crispy golden fermented crepe straight off a hot cast-iron tawa with chutney and sambar.",
    "price": 80,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Pure Veg"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "ghee",
      "coconut",
      "dal",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 13
  },
  {
    "id": "g7-tiffins-kitchen-onion-dosa-13",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Onion Dosa",
    "description": "Crisp golden dosa scattered with finely diced red onions, green chilli, and fresh coriander.",
    "price": 120,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "onion",
      "green-chilli",
      "coriander",
      "coconut"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 14
  },
  {
    "id": "g7-tiffins-kitchen-masala-dosa-14",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Masala Dosa",
    "description": "Iconic crispy crepe folded around mild turmeric-spiced potato mash, mustard seeds & curry leaves.",
    "price": 120,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "potato",
      "onion",
      "turmeric",
      "mustard",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 15
  },
  {
    "id": "g7-tiffins-kitchen-ghee-dosa-15",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Ghee Dosa",
    "description": "Paper-thin golden roast glazed lavishly in aromatic pure cow ghee for rich nutty crispness.",
    "price": 130,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "ghee",
      "coconut",
      "dal",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 16
  },
  {
    "id": "g7-tiffins-kitchen-set-dosa-16",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Set Dosa",
    "description": "A comforting stack of soft, spongy tawa dosas served warm with coconut chutney and sambar.",
    "price": 100,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Soft & Fluffy"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "ghee",
      "coconut",
      "curry-leaves",
      "dal"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 17
  },
  {
    "id": "g7-tiffins-kitchen-paper-dosa-17",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Paper Dosa",
    "description": "Dramatically large, wafer-thin crispy dosa rolled long and finished with a delicate ghee sheen.",
    "price": 150,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Extra Crisp"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "ghee",
      "coconut",
      "dal",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 18
  },
  {
    "id": "g7-tiffins-kitchen-ghee-karam-dosa-18",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Ghee Karam Dosa",
    "description": "Our fiery Andhra showstopper: crisp golden dosa lined with Guntur red chilli karam paste and pure cow ghee.",
    "price": 140,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Chef's Pick",
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 3,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "ghee",
      "red-chilli",
      "garlic",
      "coconut",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 19
  },
  {
    "id": "g7-tiffins-kitchen-g7-spl-dosa-19",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "G7 Spl. Dosa",
    "description": "G7’s crown jewel — loaded golden ghee roast stuffed with spiced paneer, cashews, herbs, and karam chutney.",
    "price": 250,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "House Special",
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "ghee",
      "paneer",
      "cashew",
      "red-chilli",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 20
  },
  {
    "id": "g7-tiffins-kitchen-rava-dosa-20",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Rava Dosa",
    "description": "Lacy, extra-crispy semolina and rice crepe speckled with cracked pepper, cumin, and curry leaves.",
    "price": 120,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Crispy Lace"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "wheat",
      "rice",
      "pepper",
      "cumin",
      "curry-leaves",
      "green-chilli"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 21
  },
  {
    "id": "g7-tiffins-kitchen-onion-rava-dosa-21",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Onion Rava Dosa",
    "description": "Golden lacy rava dosa enriched with caramelized red onions, cumin seeds, and bright green chilli.",
    "price": 140,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "wheat",
      "rice",
      "onion",
      "cumin",
      "pepper",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 22
  },
  {
    "id": "g7-tiffins-kitchen-onion-rava-masala-dosa-22",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Onion Rava Masala Dosa",
    "description": "Extra-crispy onion rava crepe wrapped generously around warm turmeric potato masala.",
    "price": 150,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Hearty"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "wheat",
      "rice",
      "onion",
      "potato",
      "turmeric",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 23
  },
  {
    "id": "g7-tiffins-kitchen-paneer-mushroom-dosa-23",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Paneer / Mushroom Dosa",
    "description": "Savory golden ghee dosa generously stuffed with smoky sautéed paneer and tender button mushrooms.",
    "price": 240,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Loaded"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "paneer",
      "mushroom",
      "onion",
      "red-chilli",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 24
  },
  {
    "id": "g7-tiffins-kitchen-spring-roll-dosa-24",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Spring Roll Dosa",
    "description": "Playful Indo-fusion dosa rolled tight with spiced wok noodles, crisp veggies, and zesty sauce.",
    "price": 230,
    "currency": "INR",
    "category": "Breakfast",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Gluten-Free"
    ],
    "allergens": [],
    "tags": [
      "Fusion Hit"
    ],
    "image": "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 12,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [
      {
        "id": "extra-ghee",
        "name": "Extra Pure Cow Ghee",
        "price": 30,
        "isVeg": true
      },
      {
        "id": "extra-chutney",
        "name": "Extra Coconut Chutney & Sambar",
        "price": 25,
        "isVeg": true
      }
    ],
    "pairings": [
      "Coffee",
      "Idly (1) + Vada (1)"
    ],
    "ingredientKeys": [
      "batter",
      "noodles",
      "red-chilli",
      "onion",
      "coriander",
      "green-chilli"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 25
  },
  {
    "id": "g7-tiffins-kitchen-g7-mini-tiffin-combo-25",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "G7 Mini Tiffin Combo",
    "description": "The complete morning feast: Idly (1), Vada (1), Poori (1), Pongal, Upma, Mini Dosa, Sweet & Coffee/Tea/Milk.",
    "price": 240,
    "currency": "INR",
    "category": "Mini Tiffin",
    "course": "breakfast",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "Value Feast"
    ],
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "batter",
      "dal",
      "ghee",
      "wheat",
      "rice",
      "coffee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 26
  },
  {
    "id": "g7-spice-house-tomato-soup-26",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Tomato Soup",
    "description": "Velvety slow-simmered ripe tomato soup finished with creamy butter and fresh cracked pepper.",
    "price": 90,
    "currency": "INR",
    "category": "Soups",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Classic"
    ],
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 10,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "tomato",
      "butter",
      "pepper",
      "coriander",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 27
  },
  {
    "id": "g7-spice-house-sweet-corn-veg-soup-27",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Sweet Corn Veg. Soup",
    "description": "Warm, gently sweet golden corn broth brimming with crisp garden vegetables and silky body.",
    "price": 100,
    "currency": "INR",
    "category": "Soups",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 10,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "corn",
      "pepper",
      "butter",
      "green-chilli",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 28
  },
  {
    "id": "g7-spice-house-veg-manchow-soup-28",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg. Manchow Soup",
    "description": "Bold Indo-Chinese vegetable broth infused with ginger-garlic warmth and topped with crispy noodles.",
    "price": 90,
    "currency": "INR",
    "category": "Soups",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Crowd Favorite"
    ],
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 10,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "garlic",
      "ginger",
      "green-chilli",
      "coriander",
      "noodles",
      "onion"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 29
  },
  {
    "id": "g7-spice-house-hot-n-sour-veg-soup-29",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Hot 'n' Sour Veg Soup",
    "description": "Zesty dark broth balancing fiery chilli warmth with bright tangy vinegar and crisp vegetables.",
    "price": 100,
    "currency": "INR",
    "category": "Soups",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Tangy & Spicy"
    ],
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 10,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "red-chilli",
      "pepper",
      "ginger",
      "garlic",
      "lemon",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 30
  },
  {
    "id": "g7-spice-house-lemon-coriander-soup-30",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Lemon Coriander Soup",
    "description": "Light, soothing aromatic clear soup brightened with fresh lemon juice and generous coriander.",
    "price": 90,
    "currency": "INR",
    "category": "Soups",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Wellness"
    ],
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 10,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "lemon",
      "coriander",
      "pepper",
      "ginger",
      "green-chilli"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 31
  },
  {
    "id": "g7-spice-house-baby-corn-soup-31",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Baby Corn Soup",
    "description": "Delicate golden vegetable soup featuring crisp sliced baby corn and gentle aromatic seasoning.",
    "price": 90,
    "currency": "INR",
    "category": "Soups",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Light"
    ],
    "image": "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 10,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "babycorn",
      "corn",
      "pepper",
      "butter",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 32
  },
  {
    "id": "g7-tiffins-kitchen-south-indian-thali-32",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "South Indian Thali",
    "description": "Traditional full South Indian meal with steamed rice, sambar, rasam, poriyal, kootu, curd, appalam & sweet.",
    "price": 239,
    "currency": "INR",
    "category": "Lunch & Thalis",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "Satvik Option"
    ],
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 179
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "dal",
      "tamarind",
      "curd",
      "ghee",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 33
  },
  {
    "id": "g7-tiffins-kitchen-north-indian-thali-33",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "North Indian Thali",
    "description": "Generous North Indian platter with soft breads, paneer curry, dal, pulao, raita, salad, and sweet.",
    "price": 279,
    "currency": "INR",
    "category": "Lunch & Thalis",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Complete Meal"
    ],
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 209
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "paneer",
      "dal",
      "rice",
      "butter",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 34
  },
  {
    "id": "g7-tiffins-kitchen-g7-spl-thali-34",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "G7 Spl. Thali",
    "description": "Our grandest royal platter bringing together South & North Indian Pure Veg favorites, sweet, papad & butter.",
    "price": 299,
    "currency": "INR",
    "category": "Lunch & Thalis",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Chef's Pick",
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 224
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "paneer",
      "dal",
      "ghee",
      "cashew",
      "curd"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 35
  },
  {
    "id": "g7-tiffins-kitchen-plain-rice-35",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Plain Rice",
    "description": "Steaming, feathery-soft white rice cooked fresh — perfect companion to sambar, dal, or curries.",
    "price": 80,
    "currency": "INR",
    "category": "Lunch & Thalis",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Simple"
    ],
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 36
  },
  {
    "id": "g7-tiffins-kitchen-sambar-rice-36",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Sambar Rice",
    "description": "Hearty bisibele-style rice simmered with yellow lentils, tamarind sambar spices, veggies, and ghee.",
    "price": 100,
    "currency": "INR",
    "category": "Lunch & Thalis",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Comfort"
    ],
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "dal",
      "tamarind",
      "ghee",
      "mustard",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 37
  },
  {
    "id": "g7-tiffins-kitchen-curd-rice-37",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Curd Rice",
    "description": "Soothing temple-style curd rice tempered with mustard, curry leaves, ginger & ruby pomegranate jewels.",
    "price": 100,
    "currency": "INR",
    "category": "Lunch & Thalis",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Cooling Classic"
    ],
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "curd",
      "mustard",
      "curry-leaves",
      "green-chilli",
      "pomegranate"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 38
  },
  {
    "id": "g7-tiffins-kitchen-plain-curd-38",
    "restaurantId": "g7-tiffins-kitchen",
    "restaurantName": "G7 Tiffins & Morning Kitchen",
    "name": "Plain Curd",
    "description": "Cool, fresh house-set thick probiotic curd served chilled.",
    "price": 20,
    "currency": "INR",
    "category": "Lunch & Thalis",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Side"
    ],
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 15
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "curd",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 39
  },
  {
    "id": "g7-spice-house-gobi-manchurian-39",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Gobi Manchurian",
    "description": "Crispy golden cauliflower florets wok-tossed in glossy, tangy Indo-Chinese garlic sauce.",
    "price": 179,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "gobi",
      "garlic",
      "ginger",
      "green-chilli",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 40
  },
  {
    "id": "g7-spice-house-baby-corn-manchurian-40",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Baby Corn Manchurian",
    "description": "Tender baby corn spears flash-fried crunchy and coated in zesty spiced Manchurian glaze.",
    "price": 219,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Crispy"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "babycorn",
      "garlic",
      "ginger",
      "green-chilli",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 41
  },
  {
    "id": "g7-spice-house-gobi-65-41",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Gobi 65",
    "description": "Fiery South Indian classic: crisp cauliflower tossed with Guntur chilli, curry leaves, and tangy lemon.",
    "price": 199,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Andhra Favorite"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 3,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "gobi",
      "red-chilli",
      "curry-leaves",
      "turmeric",
      "lemon",
      "pepper"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 42
  },
  {
    "id": "g7-spice-house-paneer-65-42",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer 65",
    "description": "Soft golden paneer cubes spiced bold with Guntur chilli, aromatic curry leaves, and crisp yogurt coating.",
    "price": 239,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "Spicy"
    ],
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 3,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "paneer",
      "red-chilli",
      "curry-leaves",
      "turmeric",
      "curd",
      "lemon"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 43
  },
  {
    "id": "g7-spice-house-paneer-manchurian-43",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer Manchurian",
    "description": "Crisp battered cottage cheese simmered dry in savory, spicy ginger-garlic soy reduction.",
    "price": 239,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "paneer",
      "garlic",
      "ginger",
      "green-chilli",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 44
  },
  {
    "id": "g7-spice-house-chilli-paneer-44",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Chilli Paneer",
    "description": "High-flame wok classic with soft paneer, crisp bell peppers, shallots, and bright chilli heat.",
    "price": 239,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Crowd Hit"
    ],
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "paneer",
      "green-chilli",
      "onion",
      "garlic",
      "ginger",
      "red-chilli"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 45
  },
  {
    "id": "g7-spice-house-mushroom-chilly-45",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mushroom Chilly",
    "description": "Juicy button mushrooms seared golden with fiery green chillies, scallions, and crisp capsicum.",
    "price": 239,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Savory"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "mushroom",
      "green-chilli",
      "onion",
      "garlic",
      "pepper",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 46
  },
  {
    "id": "g7-spice-house-mushroom-65-46",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mushroom 65",
    "description": "Crispy spice-marinated mushrooms crackling with South Indian curry leaves and bold chilli heat.",
    "price": 239,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Spicy"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 3,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "mushroom",
      "red-chilli",
      "curry-leaves",
      "pepper",
      "lemon",
      "turmeric"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 47
  },
  {
    "id": "g7-spice-house-mushroom-manchurian-47",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mushroom Manchurian",
    "description": "Golden mushroom bites glazed glossy in aromatic Indo-Chinese garlic and spring onion sauce.",
    "price": 239,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "mushroom",
      "garlic",
      "ginger",
      "green-chilli",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 48
  },
  {
    "id": "g7-spice-house-pepper-mushroom-48",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Pepper Mushroom",
    "description": "Fragrant South Indian roast featuring tender mushrooms tossed in freshly cracked black pepper & curry leaves.",
    "price": 239,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Chef's Pick"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "mushroom",
      "pepper",
      "curry-leaves",
      "garlic",
      "onion",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 49
  },
  {
    "id": "g7-spice-house-paneer-pakoda-49",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer Pakoda",
    "description": "Thick soft paneer slices dipped in spiced gram-flour batter and fried crisp golden.",
    "price": 249,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Crispy Snack"
    ],
    "image": "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "paneer",
      "dal",
      "turmeric",
      "red-chilli",
      "cumin",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 50
  },
  {
    "id": "g7-spice-house-kaju-pakoda-50",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Kaju Pakoda",
    "description": "Crunchy Andhra cashews fried golden with fragrant curry leaves, cracked pepper, and spiced besan.",
    "price": 249,
    "currency": "INR",
    "category": "Starters",
    "course": "starter",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Royal Crunch"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [
      "Veg. Manchow Soup",
      "Lassi (Sweet & Salt)"
    ],
    "ingredientKeys": [
      "cashew",
      "dal",
      "curry-leaves",
      "red-chilli",
      "pepper",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 51
  },
  {
    "id": "g7-spice-house-chapathi-51",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Chapathi",
    "description": "Two soft, home-style whole wheat griddle flatbreads brushed light with warmth.",
    "price": 80,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Wholesome"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 52
  },
  {
    "id": "g7-spice-house-parota-52",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Parota",
    "description": "Hand-layered, flaky golden South Indian parota — irresistible with spicy curries.",
    "price": 80,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Flaky Classic"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "ghee",
      "butter"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 53
  },
  {
    "id": "g7-spice-house-pulka-53",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Pulka",
    "description": "Light flame-puffed whole wheat phulka — soft, wholesome, and zero oil.",
    "price": 30,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Oil-Free"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 54
  },
  {
    "id": "g7-spice-house-roti-54",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Roti",
    "description": "Classic clay-oven whole wheat roti with gentle smoky blistered edges.",
    "price": 40,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Tandoor"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 55
  },
  {
    "id": "g7-spice-house-butter-roti-55",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Butter Roti",
    "description": "Smoky tandoor whole wheat roti glazed warmly with pure cultured butter.",
    "price": 50,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "butter"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 56
  },
  {
    "id": "g7-spice-house-naan-56",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Naan",
    "description": "Soft, pillowy refined-flour naan baked blistered inside our glowing clay tandoor.",
    "price": 50,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Tandoor"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "curd",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 57
  },
  {
    "id": "g7-spice-house-butter-naan-57",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Butter Naan",
    "description": "Our most ordered bread — pillowy tandoori naan brushed lavishly with melted butter.",
    "price": 60,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "butter",
      "curd",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 58
  },
  {
    "id": "g7-spice-house-plain-kulcha-58",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Plain Kulcha",
    "description": "Fluffy leavened tandoor kulcha finished light with fresh coriander leaves.",
    "price": 100,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Soft"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "curd",
      "coriander",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 59
  },
  {
    "id": "g7-spice-house-butter-kulcha-59",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Butter Kulcha",
    "description": "Tender tandoor kulcha brushed generously with golden butter and herbs.",
    "price": 120,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Rich"
    ],
    "image": "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "butter",
      "curd",
      "coriander",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 60
  },
  {
    "id": "g7-spice-house-chola-poori-60",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Chola Poori",
    "description": "Two giant golden fluffy pooris served alongside rich, tangy Punjabi-style chana masala.",
    "price": 130,
    "currency": "INR",
    "category": "Indian Breads",
    "course": "bread",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Hearty Combo"
    ],
    "image": "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "wheat",
      "chana",
      "tomato",
      "onion",
      "turmeric",
      "cumin"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 61
  },
  {
    "id": "g7-spice-house-paneer-butter-masala-61",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer Butter Masala",
    "description": "Silky, velvety tomato-cashew gravy finished with cultured butter and pillowy cottage cheese cubes.",
    "price": 239,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 179
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "paneer",
      "tomato",
      "butter",
      "cashew",
      "red-chilli",
      "cardamom"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 62
  },
  {
    "id": "g7-spice-house-matar-paneer-62",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Matar Paneer",
    "description": "Classic sweet green peas and soft paneer simmered in gently spiced golden tomato gravy.",
    "price": 229,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Homestyle"
    ],
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 172
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "paneer",
      "peas",
      "tomato",
      "onion",
      "turmeric",
      "cumin"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 63
  },
  {
    "id": "g7-spice-house-mushroom-masala-63",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mushroom Masala",
    "description": "Tender farm mushrooms slow-cooked in a savory roasted onion-tomato masala with fresh herbs.",
    "price": 219,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Rich"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 164
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "mushroom",
      "tomato",
      "onion",
      "ginger",
      "garlic",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 64
  },
  {
    "id": "g7-spice-house-paneer-tikka-masala-64",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer Tikka Masala",
    "description": "Char-grilled smoky paneer cubes folded into a vibrant, richly spiced tandoori tomato gravy.",
    "price": 239,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Chef's Pick"
    ],
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 179
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "paneer",
      "tomato",
      "red-chilli",
      "butter",
      "turmeric",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 65
  },
  {
    "id": "g7-spice-house-kadai-paneer-65",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Kadai Paneer",
    "description": "Wok-tossed cottage cheese and crunchy bell peppers in freshly pounded kadai masala.",
    "price": 239,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 179
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "paneer",
      "tomato",
      "onion",
      "red-chilli",
      "pepper",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 66
  },
  {
    "id": "g7-spice-house-veg-kadai-66",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg Kadai",
    "description": "Seasonal garden vegetables simmered bright in aromatic roasted coriander and black pepper masala.",
    "price": 189,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Classic"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 142
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "peas",
      "gobi",
      "potato",
      "tomato",
      "pepper",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 67
  },
  {
    "id": "g7-spice-house-kadai-mushroom-67",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Kadai Mushroom",
    "description": "Fresh button mushrooms tossed high-flame in bold crushed kadai spice and tomato gravy.",
    "price": 239,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Savory"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 179
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "mushroom",
      "tomato",
      "onion",
      "pepper",
      "red-chilli",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 68
  },
  {
    "id": "g7-spice-house-mixed-veg-curry-68",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mixed Veg Curry",
    "description": "Medley of colorful seasonal vegetables simmered in a rich, balanced spiced cream curry.",
    "price": 219,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Family Hit"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 164
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "peas",
      "gobi",
      "potato",
      "tomato",
      "cashew",
      "turmeric"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 69
  },
  {
    "id": "g7-spice-house-veg-kolhapuri-69",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg. Kolhapuri",
    "description": "Bold, fiery Maharashtrian-style vegetable curry enriched with toasted coconut and roasted spices.",
    "price": 199,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Spicy"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 3,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 149
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "red-chilli",
      "coconut",
      "pepper",
      "garlic",
      "onion",
      "tomato"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 70
  },
  {
    "id": "g7-spice-house-gobi-masala-70",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Gobi Masala",
    "description": "Tender cauliflower florets folded into a warmly spiced tomato-onion homestyle gravy.",
    "price": 179,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Homestyle"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 134
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "gobi",
      "tomato",
      "onion",
      "turmeric",
      "cumin",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 71
  },
  {
    "id": "g7-spice-house-dal-fry-71",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Dal Fry",
    "description": "Golden yellow lentils simmered velvety smooth and finished with fragrant cumin-ghee tempering.",
    "price": 169,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Comfort"
    ],
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 127
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "dal",
      "tomato",
      "ghee",
      "cumin",
      "turmeric",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 72
  },
  {
    "id": "g7-spice-house-dal-tadka-72",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Dal Tadka",
    "description": "Slow-cooked yellow dal topped sizzling with smoky ghee, roasted garlic, cumin & red chilli tadka.",
    "price": 179,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 134
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "dal",
      "ghee",
      "garlic",
      "red-chilli",
      "cumin",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 73
  },
  {
    "id": "g7-spice-house-kaju-masala-73",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Kaju Masala",
    "description": "Whole roasted Andhra cashews bathed in an opulent, mildly sweet creamy tomato-spice gravy.",
    "price": 269,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Royal Rich"
    ],
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 202
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "cashew",
      "tomato",
      "butter",
      "cardamom",
      "turmeric",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 74
  },
  {
    "id": "g7-spice-house-kaju-paneer-74",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Kaju Paneer",
    "description": "Our richest royal pairing — toasted golden cashews and soft paneer in silky golden masala.",
    "price": 269,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 202
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "cashew",
      "paneer",
      "butter",
      "tomato",
      "cardamom",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 75
  },
  {
    "id": "g7-spice-house-kadai-baby-corn-75",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Kadai Baby Corn",
    "description": "Crisp golden baby corn tossed vibrant with bell peppers and freshly ground kadai spices.",
    "price": 249,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Crunchy"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 187
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "babycorn",
      "tomato",
      "onion",
      "pepper",
      "red-chilli",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 76
  },
  {
    "id": "g7-spice-house-chana-masala-76",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Chana Masala",
    "description": "Wholesome chickpeas simmered in tangy pomegranate-spiced onion tomato gravy.",
    "price": 169,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Tangy"
    ],
    "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 127
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "chana",
      "tomato",
      "onion",
      "tamarind",
      "cumin",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 77
  },
  {
    "id": "g7-spice-house-green-peas-masala-77",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Green Peas Masala",
    "description": "Sweet plump green peas gently spiced in comforting golden tomato masala.",
    "price": 169,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Light"
    ],
    "image": "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 127
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "peas",
      "tomato",
      "onion",
      "turmeric",
      "cumin",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 78
  },
  {
    "id": "g7-spice-house-palak-paneer-78",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Palak Paneer",
    "description": "Fresh emerald spinach purée simmered velvety with soft paneer cubes and aromatic ghee.",
    "price": 179,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Wellness"
    ],
    "image": "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 134
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "spinach",
      "paneer",
      "ghee",
      "cumin",
      "garlic",
      "turmeric"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 79
  },
  {
    "id": "g7-spice-house-veg-sizzler-79",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg Sizzler",
    "description": "Dramatic hot-plate assortment of grilled paneer, spiced veggies, herb rice & savory pepper glaze.",
    "price": 249,
    "currency": "INR",
    "category": "Main Course",
    "course": "main",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Showstopper"
    ],
    "image": "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Regular Bowl",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Share Pack",
        "priceDelta": 187
      }
    ],
    "addons": [
      {
        "id": "butter-naan",
        "name": "Add Butter Naan (1 Pc)",
        "price": 60,
        "isVeg": true
      }
    ],
    "pairings": [
      "Butter Naan",
      "Jeera Rice"
    ],
    "ingredientKeys": [
      "paneer",
      "gobi",
      "babycorn",
      "butter",
      "pepper",
      "rice"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 80
  },
  {
    "id": "g7-spice-house-veg-fried-rice-80",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg Fried Rice",
    "description": "Fluffy wok-tossed basmati rice with crisp diced vegetables, light soy, and cracked pepper.",
    "price": 179,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Classic"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "peas",
      "onion",
      "green-chilli",
      "pepper",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 81
  },
  {
    "id": "g7-spice-house-gobi-fried-rice-81",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Gobi Fried Rice",
    "description": "Smoky fried rice studded generously with crispy golden cauliflower florets.",
    "price": 199,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "gobi",
      "onion",
      "garlic",
      "green-chilli",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 82
  },
  {
    "id": "g7-spice-house-mushroom-fried-rice-82",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mushroom Fried Rice",
    "description": "Fragrant basmati rice tossed high-flame with seared button mushrooms and garden herbs.",
    "price": 219,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Savory"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "mushroom",
      "garlic",
      "pepper",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 83
  },
  {
    "id": "g7-spice-house-paneer-fried-rice-83",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer Fried Rice",
    "description": "Golden paneer cubes folded through aromatic smoky wok-tossed fried rice.",
    "price": 239,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "paneer",
      "peas",
      "green-chilli",
      "onion",
      "pepper"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 84
  },
  {
    "id": "g7-spice-house-baby-corn-fried-rice-84",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Baby Corn Fried Rice",
    "description": "Vibrant wok-fried rice bursting with sweet crunchy baby corn and fresh aromatics.",
    "price": 219,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Crunchy"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "babycorn",
      "peas",
      "pepper",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 85
  },
  {
    "id": "g7-spice-house-schezwan-fried-rice-85",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Schezwan Fried Rice",
    "description": "Bold fiery wok rice tossed with house-made red chilli garlic Schezwan paste.",
    "price": 239,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Spicy Hit"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 3,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "red-chilli",
      "garlic",
      "ginger",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 86
  },
  {
    "id": "g7-spice-house-kaju-fried-rice-86",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Kaju Fried Rice",
    "description": "Elevated fried rice generously loaded with ghee-toasted golden cashews.",
    "price": 249,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Rich Crunch"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "cashew",
      "peas",
      "pepper",
      "ghee",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 87
  },
  {
    "id": "g7-spice-house-veg-biryani-87",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg. Biryani",
    "description": "Aromatic dum-steamed basmati layered with garden vegetables, mint, whole spices & pure ghee.",
    "price": 199,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller"
    ],
    "image": "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Single Handi",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Pack (Serves 3)",
        "priceDelta": 219
      }
    ],
    "addons": [
      {
        "id": "extra-raita",
        "name": "Cool Onion/Mint Raita",
        "price": 30,
        "isVeg": true
      }
    ],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "mint",
      "coriander",
      "turmeric",
      "cardamom",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 88
  },
  {
    "id": "g7-spice-house-paneer-biryani-88",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer Biryani",
    "description": "Fragrant royal dum biryani studded with tender spiced paneer, mint leaves & golden ghee.",
    "price": 229,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Chef's Pick",
      "Signature"
    ],
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Single Handi",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Pack (Serves 3)",
        "priceDelta": 252
      }
    ],
    "addons": [
      {
        "id": "extra-raita",
        "name": "Cool Onion/Mint Raita",
        "price": 30,
        "isVeg": true
      }
    ],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "paneer",
      "mint",
      "cardamom",
      "ghee",
      "red-chilli"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 89
  },
  {
    "id": "g7-spice-house-mushroom-biryani-89",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mushroom Biryani",
    "description": "Earthy button mushrooms layered carefully inside slow-steamed spiced basmati rice.",
    "price": 229,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Aromatic"
    ],
    "image": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 2,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [
      {
        "id": "reg",
        "name": "Single Handi",
        "priceDelta": 0
      },
      {
        "id": "family",
        "name": "Family Pack (Serves 3)",
        "priceDelta": 252
      }
    ],
    "addons": [
      {
        "id": "extra-raita",
        "name": "Cool Onion/Mint Raita",
        "price": 30,
        "isVeg": true
      }
    ],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "mushroom",
      "mint",
      "pepper",
      "cardamom",
      "ghee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 90
  },
  {
    "id": "g7-spice-house-veg-pulao-90",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg. Pulao",
    "description": "Delicately spiced royal pulao with sweet green peas, toasted cashews, and fragrant ghee.",
    "price": 199,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Mild & Fragrant"
    ],
    "image": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "peas",
      "cashew",
      "ghee",
      "cardamom",
      "cumin"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 91
  },
  {
    "id": "g7-spice-house-jeera-rice-91",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Jeera Rice",
    "description": "Fluffy long-grain basmati lightly tossed with crackling roasted cumin seeds and pure ghee.",
    "price": 179,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Classic"
    ],
    "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "cumin",
      "ghee",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 92
  },
  {
    "id": "g7-spice-house-ghee-rice-92",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Ghee Rice",
    "description": "Fragrant South Indian nei choru simmered gently with pure cow ghee, cashews & whole spices.",
    "price": 189,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Comfort"
    ],
    "image": "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "ghee",
      "cashew",
      "cardamom",
      "curry-leaves"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 93
  },
  {
    "id": "g7-spice-house-mixed-veg-fried-rice-93",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mixed Veg. Fried Rice",
    "description": "Grand wok bowl combining paneer, mushroom, baby corn, cauliflower, and garden veggies.",
    "price": 229,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Loaded"
    ],
    "image": "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "rice",
      "paneer",
      "mushroom",
      "gobi",
      "babycorn",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 94
  },
  {
    "id": "g7-spice-house-veg-noodles-94",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Veg. Noodles",
    "description": "Springy wok-tossed noodles with crisp julienned veggies and light savory spice.",
    "price": 179,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Street Classic"
    ],
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "noodles",
      "onion",
      "pepper",
      "green-chilli",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 95
  },
  {
    "id": "g7-spice-house-mushroom-noodles-95",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Mushroom Noodles",
    "description": "Smoky stir-fried noodles brimming with juicy golden mushrooms and cracked pepper.",
    "price": 199,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Savory"
    ],
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "noodles",
      "mushroom",
      "garlic",
      "pepper",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 96
  },
  {
    "id": "g7-spice-house-paneer-noodles-96",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Paneer Noodles",
    "description": "High-flame noodles tossed with crisp golden paneer cubes and savory seasonings.",
    "price": 199,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "noodles",
      "paneer",
      "onion",
      "green-chilli",
      "pepper",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 97
  },
  {
    "id": "g7-spice-house-gobi-noodles-97",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Gobi Noodles",
    "description": "Classic street-style noodles loaded with golden crisp cauliflower florets.",
    "price": 179,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Crunchy"
    ],
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 1,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "noodles",
      "gobi",
      "garlic",
      "green-chilli",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 98
  },
  {
    "id": "g7-spice-house-schezwan-veg-noodles-98",
    "restaurantId": "g7-spice-house",
    "restaurantName": "G7 Pure Veg Spice House",
    "name": "Schezwan Veg. Noodles",
    "description": "Fiery red chilli-garlic Schezwan noodles tossed piping hot for spice lovers.",
    "price": 189,
    "currency": "INR",
    "category": "Rice & Noodles",
    "course": "rice",
    "dietary": [
      "Pure Vegetarian"
    ],
    "allergens": [],
    "tags": [
      "Spicy Hit"
    ],
    "image": "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 3,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": false,
    "prepTimeMinutes": 18,
    "calories": null,
    "servingSize": "Serves 1",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "noodles",
      "red-chilli",
      "garlic",
      "ginger",
      "onion",
      "coriander"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 99
  },
  {
    "id": "g7-beverages-creamery-tea-99",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Tea",
    "description": "Steaming aromatic Indian milk tea brewed fresh round the clock.",
    "price": 30,
    "currency": "INR",
    "category": "Hot Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "24/7 Classic"
    ],
    "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "tea",
      "milk",
      "cardamom",
      "ginger"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 100
  },
  {
    "id": "g7-beverages-creamery-coffee-100",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Coffee",
    "description": "Classic frothy South Indian filter coffee served piping hot.",
    "price": 40,
    "currency": "INR",
    "category": "Hot Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Bestseller",
      "24/7"
    ],
    "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "coffee",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 101
  },
  {
    "id": "g7-beverages-creamery-milk-101",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Milk",
    "description": "Warm, pure farm milk served plain or lightly sweetened.",
    "price": 35,
    "currency": "INR",
    "category": "Hot Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Wholesome"
    ],
    "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "milk",
      "turmeric"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 102
  },
  {
    "id": "g7-beverages-creamery-green-tea-102",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Green Tea",
    "description": "Light, antioxidant-rich soothing green tea brewed crisp.",
    "price": 30,
    "currency": "INR",
    "category": "Hot Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Wellness"
    ],
    "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "tea",
      "mint",
      "lemon"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 103
  },
  {
    "id": "g7-beverages-creamery-lemon-tea-103",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Lemon Tea",
    "description": "Bright brisk black tea finished with a zesty squeeze of fresh lemon.",
    "price": 30,
    "currency": "INR",
    "category": "Hot Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Refreshing"
    ],
    "image": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "tea",
      "lemon",
      "ginger"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 104
  },
  {
    "id": "g7-beverages-creamery-black-coffee-104",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Black Coffee",
    "description": "Strong pure coffee decoction poured hot with zero milk.",
    "price": 40,
    "currency": "INR",
    "category": "Hot Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Bold"
    ],
    "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "coffee"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 105
  },
  {
    "id": "g7-beverages-creamery-boost-horlicks-105",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Boost / Horlicks",
    "description": "Warm, malty nostalgic milk drink — favorite for kids & late-night drives.",
    "price": 40,
    "currency": "INR",
    "category": "Hot Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Comfort"
    ],
    "image": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "milk",
      "chocolate"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 106
  },
  {
    "id": "g7-beverages-creamery-fresh-lemon-juice-106",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Fresh Lemon Juice",
    "description": "Freshly squeezed lime cooler served sweet, salt, or mixed over ice.",
    "price": 70,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Chilled"
    ],
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "lemon",
      "mint"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 107
  },
  {
    "id": "g7-beverages-creamery-watermelon-juice-107",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Watermelon Juice",
    "description": "Pure chilled ruby watermelon juice pressed fresh with zero artificial color.",
    "price": 80,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Summer Hit"
    ],
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "watermelon",
      "mint"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 108
  },
  {
    "id": "g7-beverages-creamery-mosambi-juice-108",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Mosambi Juice",
    "description": "Naturally sweet, refreshing cold-pressed sweet lime juice.",
    "price": 110,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Pure Fruit"
    ],
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "orange",
      "lemon"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 109
  },
  {
    "id": "g7-beverages-creamery-orange-juice-109",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Orange Juice",
    "description": "Bright, tangy fresh orange juice squeezed to order.",
    "price": 110,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Vitamin C"
    ],
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "orange",
      "mint"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 110
  },
  {
    "id": "g7-beverages-creamery-pineapple-juice-110",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Pineapple Juice",
    "description": "Sweet golden pineapple pressed smooth and poured ice-cold.",
    "price": 110,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Tropical"
    ],
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "pineapple",
      "mint"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 111
  },
  {
    "id": "g7-beverages-creamery-pomegranate-juice-111",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Pomegranate Juice",
    "description": "Rich ruby pomegranate arils cold-pressed fresh — pure antioxidant goodness.",
    "price": 130,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [],
    "tags": [
      "Bestseller",
      "Pure"
    ],
    "image": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "pomegranate"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 112
  },
  {
    "id": "g7-beverages-creamery-sapota-juice-112",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Sapota Juice",
    "description": "Thick, velvety chikoo milkshake blended natural with sweet ripe sapota.",
    "price": 120,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Creamy"
    ],
    "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "milk",
      "cardamom"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 113
  },
  {
    "id": "g7-beverages-creamery-lassi-sweet-salt-113",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Lassi (Sweet & Salt)",
    "description": "Thick probiotic house-churned curd lassi served your choice: classic sweet or spiced salt.",
    "price": 70,
    "currency": "INR",
    "category": "Cold Beverages",
    "course": "beverage",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Refreshing"
    ],
    "image": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Glass / Cup",
    "variants": [],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "curd",
      "milk",
      "cardamom",
      "mint"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 114
  },
  {
    "id": "g7-beverages-creamery-vanilla-ice-cream-114",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Vanilla Ice Cream",
    "description": "Classic creamy eggless vanilla bean scoop served chilled.",
    "price": 60,
    "currency": "INR",
    "category": "Ice Cream",
    "course": "dessert",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Eggless"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Eggless"
    ],
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Scoop",
    "variants": [
      {
        "id": "single",
        "name": "Single Scoop",
        "priceDelta": 0
      },
      {
        "id": "double",
        "name": "Double Scoop",
        "priceDelta": 45
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "vanilla",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 115
  },
  {
    "id": "g7-beverages-creamery-butterscotch-ice-cream-115",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Butterscotch Ice Cream",
    "description": "Rich caramel butterscotch swirled with crunchy golden praline bits.",
    "price": 80,
    "currency": "INR",
    "category": "Ice Cream",
    "course": "dessert",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Eggless"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Popular"
    ],
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Scoop",
    "variants": [
      {
        "id": "single",
        "name": "Single Scoop",
        "priceDelta": 0
      },
      {
        "id": "double",
        "name": "Double Scoop",
        "priceDelta": 60
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "butter",
      "cashew",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 116
  },
  {
    "id": "g7-beverages-creamery-blackcurrant-ice-cream-116",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Blackcurrant Ice Cream",
    "description": "Tangy-sweet velvety purple berry ice cream scoop.",
    "price": 80,
    "currency": "INR",
    "category": "Ice Cream",
    "course": "dessert",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Eggless"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Fruity"
    ],
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Scoop",
    "variants": [
      {
        "id": "single",
        "name": "Single Scoop",
        "priceDelta": 0
      },
      {
        "id": "double",
        "name": "Double Scoop",
        "priceDelta": 60
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "strawberry",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 117
  },
  {
    "id": "g7-beverages-creamery-strawberry-ice-cream-117",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Strawberry Ice Cream",
    "description": "Smooth rosy scoop bursting with real sweet strawberry flavor.",
    "price": 80,
    "currency": "INR",
    "category": "Ice Cream",
    "course": "dessert",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Eggless"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Eggless"
    ],
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "featured": false,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Scoop",
    "variants": [
      {
        "id": "single",
        "name": "Single Scoop",
        "priceDelta": 0
      },
      {
        "id": "double",
        "name": "Double Scoop",
        "priceDelta": 60
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "strawberry",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 118
  },
  {
    "id": "g7-beverages-creamery-mango-ice-cream-118",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Mango Ice Cream",
    "description": "Golden tropical Alphonso-style creamy mango scoop.",
    "price": 80,
    "currency": "INR",
    "category": "Ice Cream",
    "course": "dessert",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Eggless"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Seasonal Hit"
    ],
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Scoop",
    "variants": [
      {
        "id": "single",
        "name": "Single Scoop",
        "priceDelta": 0
      },
      {
        "id": "double",
        "name": "Double Scoop",
        "priceDelta": 60
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "mango",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 119
  },
  {
    "id": "g7-beverages-creamery-chocolate-ice-cream-119",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Chocolate Ice Cream",
    "description": "Decadent, velvety rich eggless dark cocoa ice cream.",
    "price": 80,
    "currency": "INR",
    "category": "Ice Cream",
    "course": "dessert",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Eggless"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Kids Hit"
    ],
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Scoop",
    "variants": [
      {
        "id": "single",
        "name": "Single Scoop",
        "priceDelta": 0
      },
      {
        "id": "double",
        "name": "Double Scoop",
        "priceDelta": 60
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "chocolate",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 120
  },
  {
    "id": "g7-beverages-creamery-pista-ice-cream-120",
    "restaurantId": "g7-beverages-creamery",
    "restaurantName": "G7 Beverages & Creamery",
    "name": "Pista Ice Cream",
    "description": "Fragrant royal green pistachio & cardamom scoop topped with nut crunch.",
    "price": 100,
    "currency": "INR",
    "category": "Ice Cream",
    "course": "dessert",
    "dietary": [
      "Pure Vegetarian",
      "Satvik / Jain",
      "Eggless"
    ],
    "allergens": [
      "Dairy"
    ],
    "tags": [
      "Royal Scoop"
    ],
    "image": "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    "featured": true,
    "spicy": 0,
    "vegetarian": true,
    "isVeg": true,
    "isEgg": false,
    "isJainAvailable": true,
    "prepTimeMinutes": 6,
    "calories": null,
    "servingSize": "1 Scoop",
    "variants": [
      {
        "id": "single",
        "name": "Single Scoop",
        "priceDelta": 0
      },
      {
        "id": "double",
        "name": "Double Scoop",
        "priceDelta": 75
      }
    ],
    "addons": [],
    "pairings": [],
    "ingredientKeys": [
      "pistachio",
      "cardamom",
      "milk"
    ],
    "orderable": true,
    "available": true,
    "sortOrder": 121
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
