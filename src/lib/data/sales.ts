export interface Sale {
    id: string;
    title: string;
    dates: string;
    /** First day of the sale in YYYY-MM-DD format (e.g. "2026-03-01"). */
    startDate: string;
    /** Last day of the sale in YYYY-MM-DD format (e.g. "2026-03-01"). Used to auto-hide sales after 5 PM on their final day. */
    endDate: string;
    area: string;
    categories: string[];
    externalUrlNet?: string;
    externalUrlOrg?: string;
    imageAlt?: string;
}

/** Returns true if the sale should still be displayed. Hides sales after 5 PM on their end date. */
export function isSaleActive(sale: Sale): boolean {
    const [year, month, day] = sale.endDate.split("-").map(Number);
    const cutoff = new Date(year, month - 1, day, 17, 0, 0); // 5 PM on end date
    return new Date() < cutoff;
}

export const sales: Sale[] = [
    {
        id: "sacramento-december-2026",
        title: "25% OFF CHARMING ROSEMONT ESTATE SALE",
        dates: "December 4–6th, 2026 | 9 AM – 3 PM",
        startDate: "2026-12-04",
        endDate: "2026-12-06",
        area: "Sacramento, CA",
        categories: ["Furniture", "Antiques", "Collectibles"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Sacramento/95826/5175954",
    },
    {
        id: "loomis-december-2026",
        title: "50% OFF SUNDAY -LOTS TO LOVE IN LOOMIS!",
        dates: "December 4–6th, 2026 | 9 AM – 3 PM",
        startDate: "2026-12-04",
        endDate: "2026-12-06",
        area: "Loomis, CA",
        categories: ["Cars", "Mid-Century Furniture", "Fashion", "Antiques", "Collectibles"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Loomis/95650/5176353",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/loomis/95650/50-off-sunday-lots-to-2475984",
    },
    {
        id: "roseville-decor-so-much-december-2026",
        title: "DECOR & SO MUCH MORE",
        dates: "December 5–6th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-05",
        endDate: "2026-12-06",
        area: "Roseville, CA",
        categories: ["Furniture", "Collectibles", "Glassware", "Home Decor"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Roseville/95747/5174763",
    },
    {
        id: "elk-grove-december-2026",
        title: "OLD SOULS & TIMELESS TREASURES IN ELK GROVE",
        dates: "December 10–12th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-10",
        endDate: "2026-12-12",
        area: "Elk Grove, CA",
        categories: ["Mid-Century Furniture", "Collectibles", "Vintage", "Art", "Glassware"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Elk-Grove/95624/5179455",
    },
    {
        id: "roseville-well-kept-finds-december-2026",
        title: "ROSEVILLE WELL KEPT FINDS",
        dates: "December 12–13th, 2026 | 9 AM – 3 PM",
        startDate: "2026-12-12",
        endDate: "2026-12-13",
        area: "Roseville, CA",
        categories: ["Antiques", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Roseville/95747/5183577",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/roseville/95747/roseville-well-kept-finds-2477035",
    },
];
