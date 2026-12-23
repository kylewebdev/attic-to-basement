import savedReviews from "@/lib/data/estate-sales-org-reviews.json";

export interface ClientReview {
    name: string;
    quote: string;
}

export const estateSalesOrgUrl =
    "https://estatesales.org/estate-sale-companies/attic-to-basement-estate-liquidators-23935";

/**
 * Client reviews from the company's EstateSales.org profile, refreshed daily.
 * They carry no star ratings. If the page can't be read or its markup changes,
 * the saved copy is used instead, so the site never shows an empty section.
 */
export async function getEstateSalesOrgReviews(): Promise<ClientReview[]> {
    try {
        const response = await fetch(estateSalesOrgUrl, {
            next: { revalidate: 86400 },
            signal: AbortSignal.timeout(8000),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const reviews = parseReviews(await response.text());
        if (reviews.length === 0) throw new Error("no reviews found on the page");
        return reviews;
    } catch (error) {
        console.warn(
            `EstateSales.org reviews: using the saved copy (${error instanceof Error ? error.message : error})`,
        );
        return savedReviews;
    }
}

/** Mid-length reviews in page order: long enough to say something, short enough for a card. */
export function pickHomepageReviews(reviews: ClientReview[], count: number): ClientReview[] {
    const fits = reviews.filter(({ quote }) => quote.length >= 200 && quote.length <= 800);
    return (fits.length >= count ? fits : reviews).slice(0, count);
}

export function parseReviews(html: string): ClientReview[] {
    const pattern = /<blockquote>([\s\S]*?)<\/blockquote>\s*<cite>([\s\S]*?)<\/cite>/g;
    return [...html.matchAll(pattern)]
        .map(([, quote, name]) => ({ name: toText(name), quote: toText(quote) }))
        .filter(({ name, quote }) => name && quote);
}

const ENTITIES: Record<string, string> = {
    amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
};

function toText(html: string): string {
    return html
        .replace(/<br\s*\/?>/gi, "\n")
        .replace(/<[^>]+>/g, "")
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
        .replace(/&(\w+);/g, (entity, key) => ENTITIES[key] ?? entity)
        // The page double-encodes curly punctuation, e.g. "Iâ€™ve"
        .replace(/â€™|â€˜/g, "’")
        .replace(/â€œ/g, "“")
        .replace(/â€\u009d|â€\u009D/g, "”")
        .replace(/â€“|â€”/g, "–")
        .replace(/[ \t]+/g, " ")
        .replace(/\s*\n\s*/g, "\n")
        .trim();
}
