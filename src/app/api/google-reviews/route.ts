import { NextResponse } from 'next/server';

const MAPS_URL = 'https://maps.app.goo.gl/ZTG5DtgHkzhs5imD8';
const COORDS = { latitude: 13.699556, longitude: 79.6131993 };

export interface GoogleReviewDTO {
  id: string;
  authorName: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string;
  googleUri?: string;
}

/**
 * Official Google Places API (New) proxy for G7 RESTAURANT (13.699556, 79.6131993).
 * Set GOOGLE_PLACES_API_KEY (and optionally GOOGLE_PLACE_ID) in Vercel Environment Variables
 * to stream all real 5-star Google Maps reviews automatically with 1-hour edge caching.
 */
export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        live: false,
        reason: 'missing_api_key',
        mapsUrl: MAPS_URL,
        rating: null,
        reviewCount: null,
        reviews: [] as GoogleReviewDTO[],
      },
      { headers: { 'Cache-Control': 'public, s-maxage=300' } }
    );
  }

  try {
    let placeId = process.env.GOOGLE_PLACE_ID?.trim();

    // Auto-resolve Place ID near G7 RESTAURANT's exact coordinates if not pinned
    if (!placeId) {
      const searchRes = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'places.id,places.displayName',
        },
        body: JSON.stringify({
          textQuery: 'G7 RESTAURANT Merlapaka Yerpedu Srikalahasti',
          locationBias: {
            circle: { center: COORDS, radius: 500 },
          },
          maxResultCount: 1,
        }),
        next: { revalidate: 86400 },
      });
      if (searchRes.ok) {
        const sj = await searchRes.json();
        placeId = sj?.places?.[0]?.id;
      }
    }

    if (!placeId) {
      return NextResponse.json({
        live: false,
        reason: 'place_not_found',
        mapsUrl: MAPS_URL,
        rating: null,
        reviewCount: null,
        reviews: [] as GoogleReviewDTO[],
      });
    }

    const detailRes = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
        },
        next: { revalidate: 3600 },
      }
    );

    if (!detailRes.ok) {
      return NextResponse.json({
        live: false,
        reason: `places_http_${detailRes.status}`,
        mapsUrl: MAPS_URL,
        rating: null,
        reviewCount: null,
        reviews: [] as GoogleReviewDTO[],
      });
    }

    const data = await detailRes.json();
    const rawReviews = Array.isArray(data?.reviews) ? data.reviews : [];
    const fiveStarReviews: GoogleReviewDTO[] = rawReviews
      .filter((r: any) => Number(r?.rating) === 5 && (r?.text?.text || '').trim().length > 0)
      .map((r: any, idx: number) => ({
        id: r?.name || `gm-${idx}`,
        authorName: r?.authorAttribution?.displayName || 'Google Guest',
        authorPhoto: r?.authorAttribution?.photoUri || undefined,
        rating: 5,
        text: String(r?.text?.text || '').trim(),
        relativeTime: r?.relativePublishTimeDescription || 'Google Review',
        googleUri: r?.googleMapsUri || data?.googleMapsUri || MAPS_URL,
      }));

    return NextResponse.json(
      {
        live: true,
        mapsUrl: data?.googleMapsUri || MAPS_URL,
        rating: typeof data?.rating === 'number' ? data.rating : null,
        reviewCount: typeof data?.userRatingCount === 'number' ? data.userRatingCount : null,
        reviews: fiveStarReviews,
      },
      { headers: { 'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400' } }
    );
  } catch {
    return NextResponse.json({
      live: false,
      reason: 'fetch_error',
      mapsUrl: MAPS_URL,
      rating: null,
      reviewCount: null,
      reviews: [] as GoogleReviewDTO[],
    });
  }
}
