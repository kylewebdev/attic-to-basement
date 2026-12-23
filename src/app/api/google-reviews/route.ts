import { NextResponse } from "next/server";
import {
    GOOGLE_PLACE_ID,
    googleProfileUrl,
    type GoogleReviewsData,
} from "@/lib/google-reviews";

// Google's Places policies don't allow storing reviews, so every call is live.
export const dynamic = "force-dynamic";

const FIELDS = ["rating", "userRatingCount", "googleMapsUri", "reviews"].join(",");

interface PlaceResponse {
    rating?: number;
    userRatingCount?: number;
    googleMapsUri?: string;
    reviews?: {
        name: string;
        rating?: number;
        text?: { text?: string };
        originalText?: { text?: string };
        relativePublishTimeDescription?: string;
        googleMapsUri?: string;
        authorAttribution?: {
            displayName?: string;
            uri?: string;
            photoUri?: string;
        };
    }[];
}

/**
 * Live Google reviews for the business. Needs GOOGLE_PLACES_API_KEY. Google
 * returns at most five reviews, in its own relevance order; they are passed
 * through unfiltered; the homepage panel then picks the 4 and 5 star ones.
 */
export async function GET() {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
    if (!apiKey) return unavailable(503);

    try {
        const response = await fetch(
            `https://places.googleapis.com/v1/places/${GOOGLE_PLACE_ID}?languageCode=en`,
            {
                headers: {
                    "X-Goog-Api-Key": apiKey,
                    "X-Goog-FieldMask": FIELDS,
                },
                cache: "no-store",
                signal: AbortSignal.timeout(5000),
            },
        );

        if (!response.ok) {
            console.error(`google-reviews: Places API returned ${response.status} ${await response.text()}`);
            return unavailable(502);
        }

        const place = (await response.json()) as PlaceResponse;
        if (!place.rating || !place.userRatingCount || !place.reviews?.length) {
            console.error("google-reviews: Places API returned no reviews");
            return unavailable(502);
        }

        const profileUrl = place.googleMapsUri ?? googleProfileUrl;
        const data: GoogleReviewsData = {
            rating: place.rating,
            reviewCount: place.userRatingCount,
            profileUrl,
            reviews: place.reviews.map((review) => ({
                id: review.name,
                author: review.authorAttribution?.displayName ?? "Google user",
                authorUrl: review.authorAttribution?.uri,
                authorPhotoUrl: review.authorAttribution?.photoUri,
                rating: review.rating ?? 0,
                text: review.originalText?.text ?? review.text?.text ?? "",
                relativeTime: review.relativePublishTimeDescription,
                url: review.googleMapsUri ?? profileUrl,
            })),
        };

        return NextResponse.json(data, { headers: { "Cache-Control": "no-store" } });
    } catch (error) {
        console.error(`google-reviews: request failed: ${error instanceof Error ? error.message : error}`);
        return unavailable(502);
    }
}

function unavailable(status: number) {
    return NextResponse.json(
        { error: "Reviews are unavailable." },
        { status, headers: { "Cache-Control": "no-store" } },
    );
}
