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
        id: "sloughhouse-december-2026",
        title: "FULL HOUSE IN RANCHO MURIETA!",
        dates: "December 4–5th, 2026 | 9 AM – 3 PM",
        startDate: "2026-12-04",
        endDate: "2026-12-05",
        area: "Sloughhouse, CA",
        categories: ["Antiques", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Sloughhouse/95683/5176260",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/rancho-murieta/95683/full-house-in-rancho-murieta-2475976",
    },
    {
        id: "sacramento-december-2026",
        title: "CHARMING ROSEMONT ESTATE SALE",
        dates: "December 4–6th, 2026 | 9 AM – 3 PM",
        startDate: "2026-12-04",
        endDate: "2026-12-06",
        area: "Sacramento, CA",
        categories: ["Furniture", "Antiques", "Collectibles"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Sacramento/95826/5175954",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/sacramento/95826/charming-rosemont-estate-sale-2475945",
    },
    {
        id: "loomis-december-2026",
        title: "LOTS TO LOVE IN LOOMIS! DELAYED BY ONE DAY DUE TO RAIN.",
        dates: "December 4–6th, 2026 | 9 AM – 3 PM",
        startDate: "2026-12-04",
        endDate: "2026-12-06",
        area: "Loomis, CA",
        categories: ["Cars", "Mid-Century Furniture", "Fashion", "Antiques", "Collectibles"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Loomis/95650/5176353",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/loomis/95650/lots-to-love-in-loomis-2475984",
    },
    {
        id: "roseville-december-2026",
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
];
