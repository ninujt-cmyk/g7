/**
 * G7 Hotels Automated Pure-Veg Ingredient & Image Agent
 * -------------------------------------------------------------------------
 * Workflow:
 *   1. Reads a dish ({ name, description, category })
 *   2. Calls Gemini (gemini-3.1-flash-lite) to extract exact pure-veg ingredients,
 *      origin region, and "New to it?" copy (enforcing strict Pure-Veg blocklist)
 *   3. Checks public/images/ingredients/<key>.webp cache
 *   4. Missing asset? Attempts Gemini native image gen (requires billing-enabled
 *      GEMINI_API_KEY) and falls back cleanly to verified Wikipedia macro photos
 *   5. Optimizes via sharp -> 192x192 WebP & updates src/lib/ingredients-catalog.json
 *
 * Usage:
 *   GEMINI_API_KEY="your-key" npx tsx scripts/ingredient-agent.ts "Ghee Karam Dosa" "Crispy rice crepe lined with Guntur red chilli paste and pure cow ghee"
 */

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { z } from 'zod';

const NON_VEG_BLOCKLIST = /\b(meat|chicken|lamb|mutton|goat|beef|pork|fish|prawn|shrimp|crab|lobster|egg|eggs|gelatin|rennet|anchovy|bacon|ham|turkey|duck)\b/i;

const AgentOutputSchema = z.object({
  origin: z.string(),
  newToIt: z.string(),
  ingredients: z
    .array(
      z.object({
        key: z.string().regex(/^[a-z0-9-]+$/),
        name: z.string(),
        note: z.string(),
        jainSafe: z.boolean(),
        accent: z.string().default('#bf8d30'),
        wikiTitle: z.string().optional(),
      })
    )
    .min(3)
    .max(6),
});

async function extractWithGemini(dishName: string, description: string, apiKey: string) {
  const prompt = `You are a Pure Vegetarian South Indian culinary curator for G7 Hotels (Srikalahasti, Andhra Pradesh).
Analyze this 100% PURE VEG dish and return ONLY valid JSON matching:
{
  "origin": "UPPERCASE REGION",
  "newToIt": "One warm, inviting sentence explaining the dish to a first-time guest",
  "ingredients": [
    {
      "key": "lowercase-slug",
      "name": "Short Display Name",
      "note": "One crisp appetizing tasting/origin sentence",
      "jainSafe": true,
      "accent": "#hex",
      "wikiTitle": "English Wikipedia article title for this ingredient"
    }
  ]
}
STRICT RULE: 100% Pure Vegetarian. Never include meat, fish, seafood, or egg. Return 5-6 ingredients.
Dish: ${dishName}
Description: ${description}`;

  const res = await fetch(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }
  );
  if (!res.ok) throw new Error(`Gemini text API failed: ${res.status}`);
  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  const parsed = AgentOutputSchema.parse(JSON.parse(raw));

  // Hard Pure-Veg safety check
  for (const ing of parsed.ingredients) {
    if (NON_VEG_BLOCKLIST.test(`${ing.key} ${ing.name} ${ing.note}`)) {
      throw new Error(`Pure-Veg safety guardrail rejected ingredient: ${ing.name}`);
    }
  }
  return parsed;
}

async function generateOrFetchImage(ing: { key: string; name: string; wikiTitle?: string }, apiKey?: string): Promise<Buffer> {
  // 1. Try Gemini native studio cutout generation if billing-enabled key is present
  if (apiKey) {
    const prompt = `Photorealistic top-down 90-degree flat-lay studio photograph of ${ing.name}, isolated neatly centered on a pure solid #FFFFFF background, crisp soft natural studio shadow, vibrant authentic Indian culinary color, zero text, zero labels, zero hands.`;
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ['IMAGE'] },
        }),
      }
    );
    if (res.ok) {
      const json = await res.json();
      const parts = json?.candidates?.[0]?.content?.parts || [];
      const imgPart = parts.find((p: any) => p.inlineData?.data);
      if (imgPart) return Buffer.from(imgPart.inlineData.data, 'base64');
    }
  }

  // 2. Fallback: Canonical Wikipedia macro photo
  const wikiTitle = ing.wikiTitle || ing.name;
  const wikiRes = await fetch(
    `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(wikiTitle)}&prop=pageimages&pithumbsize=400&redirects=1&format=json`,
    { headers: { 'User-Agent': 'G7HotelsMenuBot/1.0 (https://www.g7hotels.in)' } }
  );
  const wikiJson = await wikiRes.json();
  const page: any = Object.values(wikiJson.query?.pages || {})[0];
  const imgUrl = page?.thumbnail?.source;
  if (!imgUrl) throw new Error(`No image found for ${ing.name}`);

  const dl = await fetch(imgUrl, { headers: { 'User-Agent': 'G7HotelsMenuBot/1.0 (https://www.g7hotels.in)' } });
  if (!dl.ok) throw new Error(`Download failed for ${ing.name}`);
  return Buffer.from(await dl.arrayBuffer());
}

async function main() {
  const [dishName, description = ''] = process.argv.slice(2);
  if (!dishName) {
    console.log('Usage: GEMINI_API_KEY=... npx tsx scripts/ingredient-agent.ts "<Dish Name>" "<Description>"');
    process.exit(1);
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('Set GEMINI_API_KEY in environment (never hardcode in git).');

  console.log(`Analyzing Pure-Veg dish: ${dishName}...`);
  const extracted = await extractWithGemini(dishName, description, apiKey);

  const catalogPath = path.resolve('src/lib/ingredients-catalog.json');
  const outDir = path.resolve('public/images/ingredients');
  fs.mkdirSync(outDir, { recursive: true });
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

  for (const ing of extracted.ingredients) {
    const outFile = path.join(outDir, `${ing.key}.webp`);
    if (!fs.existsSync(outFile)) {
      console.log(`  Fetching/generating image for: ${ing.name} (${ing.key})...`);
      const buf = await generateOrFetchImage(ing, apiKey);
      await sharp(buf).resize(192, 192, { fit: 'cover', position: 'attention' }).webp({ quality: 82 }).toFile(outFile);
    } else {
      console.log(`  Cached: ${ing.key}.webp`);
    }
    catalog[ing.key] = {
      key: ing.key,
      name: ing.name,
      note: ing.note,
      image: `/images/ingredients/${ing.key}.webp`,
      accent: ing.accent,
      jainSafe: ing.jainSafe,
    };
  }

  fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2));
  console.log('\nDONE! Extracted payload:\n', JSON.stringify(extracted, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
