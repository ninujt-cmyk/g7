import catalogJson from './ingredients-catalog.json';
import type { MenuItemDTO } from './food-ordering';

export interface IngredientAsset {
  key: string;
  name: string;
  note: string;
  image: string;
  accent: string;
  jainSafe: boolean;
}

export const INGREDIENTS_CATALOG = catalogJson as Record<string, IngredientAsset>;

const KEYWORD_RULES: Array<[RegExp, string]> = [
  [/dosa|idly|idli|uttapam|vada/, 'batter'],
  [/paneer|cottage/, 'paneer'],
  [/mushroom/, 'mushroom'],
  [/gobi|cauliflower/, 'gobi'],
  [/baby corn|babycorn/, 'babycorn'],
  [/masala dosa|potato|poori/, 'potato'],
  [/onion/, 'onion'],
  [/tomato/, 'tomato'],
  [/garlic|manchurian|schezwan|manchow/, 'garlic'],
  [/ginger/, 'ginger'],
  [/karam|guntur|chilli|chilly|65|kolhapuri|schezwan/, 'red-chilli'],
  [/green chill/, 'green-chilli'],
  [/turmeric/, 'turmeric'],
  [/mustard/, 'mustard'],
  [/curry leav|sambar|pongal|rasam|podi/, 'curry-leaves'],
  [/coriander/, 'coriander'],
  [/mint|biryani|mojito/, 'mint'],
  [/coconut|chutney/, 'coconut'],
  [/tamarind|sambar|chana/, 'tamarind'],
  [/ghee/, 'ghee'],
  [/butter/, 'butter'],
  [/dal|sambar|pesarattu|pakoda/, 'dal'],
  [/chana|chola/, 'chana'],
  [/pea|matar|muttar/, 'peas'],
  [/palak|spinach/, 'spinach'],
  [/kaju|cashew|butterscotch/, 'cashew'],
  [/pepper/, 'pepper'],
  [/jeera|cumin/, 'cumin'],
  [/cardamom|biryani|pulao|lassi|tea/, 'cardamom'],
  [/lemon|hot 'n' sour|mosambi/, 'lemon'],
  [/corn/, 'corn'],
  [/roti|naan|kulcha|chapathi|parota|pulka|poori|rava|upma|wheat/, 'wheat'],
  [/tea/, 'tea'],
  [/coffee/, 'coffee'],
  [/milk|ice cream|lassi|sapota|boost|horlicks/, 'milk'],
  [/mango/, 'mango'],
  [/pomegranate/, 'pomegranate'],
  [/chocolate|boost/, 'chocolate'],
  [/pista|pistachio/, 'pistachio'],
  [/orange|mosambi/, 'orange'],
  [/watermelon/, 'watermelon'],
  [/pineapple/, 'pineapple'],
  [/strawberry|blackcurrant/, 'strawberry'],
  [/curd|lassi/, 'curd'],
  [/vanilla/, 'vanilla'],
  [/noodle|spring roll/, 'noodles'],
  [/rice|biryani|pulao|pongal/, 'rice'],
];

/**
 * Resolves exact Pure-Veg photographic WebP ingredient assets for any dish.
 * Prefers explicit ingredientKeys; falls back to intelligent dish-content analysis.
 */
export function resolveDishIngredients(item: MenuItemDTO, limit = 6): IngredientAsset[] {
  const keys: string[] = [];

  if (Array.isArray(item.ingredientKeys) && item.ingredientKeys.length > 0) {
    for (const k of item.ingredientKeys) {
      if (INGREDIENTS_CATALOG[k] && !keys.includes(k)) keys.push(k);
    }
  }

  if (keys.length < 4) {
    const text = `${item.name} ${item.description} ${item.category}`.toLowerCase();
    for (const [re, key] of KEYWORD_RULES) {
      if (re.test(text) && INGREDIENTS_CATALOG[key] && !keys.includes(key)) {
        keys.push(key);
      }
      if (keys.length >= limit) break;
    }
  }

  if (keys.length === 0) {
    ['turmeric', 'red-chilli', 'curry-leaves', 'ghee', 'coriander'].forEach((k) => {
      if (INGREDIENTS_CATALOG[k]) keys.push(k);
    });
  }

  return keys.slice(0, limit).map((k) => INGREDIENTS_CATALOG[k]);
}
