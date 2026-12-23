/**
 * The Google Business Profile whose reviews the site shows: the service-area
 * profile with the most reviews, not the Auburn one. Place IDs are public.
 * If the profiles are merged, update this to the one that is kept.
 */
export const GOOGLE_PLACE_ID = "ChIJAYWtDiTXUwARpiGG9ATqXsw";

export const googleProfileUrl =
    `https://www.google.com/maps/search/?api=1&query=Attic+To+Basement+Estate+Liquidators&query_place_id=${GOOGLE_PLACE_ID}`;

export interface GoogleReview {
    id: string;
    author: string;
    authorUrl?: string;
    authorPhotoUrl?: string;
    rating: number;
    text: string;
    relativeTime?: string;
    url: string;
}

export interface GoogleReviewsData {
    rating: number;
    reviewCount: number;
    profileUrl: string;
    reviews: GoogleReview[];
}

/** Server only: the browser never sees the key, just whether reviews are on. */
export function isGoogleReviewsEnabled(): boolean {
    return Boolean(process.env.GOOGLE_PLACES_API_KEY?.trim());
}
