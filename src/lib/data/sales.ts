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
        id: "sacramento-november-2026",
        title: "50% OFF SUNDAY - A FLOCK OF FABULOUS FINDS - SEE DESCRIPTION FOR GATE CODE.",
        dates: "November 27–29th, 2026 | 9 AM – 2 PM",
        startDate: "2026-11-27",
        endDate: "2026-11-29",
        area: "Sacramento, CA",
        categories: ["Antiques", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Sacramento/95823/5169486",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/sacramento/95823/50-off-sunday-a-flock-2475040",
    },
    {
        id: "lincoln-november-2026",
        title: "LITTLE LUXURIOUS LINCOLN SALE!",
        dates: "November 30 – December 1st, 2026 | 9 AM – 2 PM",
        startDate: "2026-11-30",
        endDate: "2026-12-01",
        area: "Lincoln, CA",
        categories: ["Antiques", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Lincoln/95648/5173074",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/lincoln/95648/little-luxurious-lincoln-sale-2475516",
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
];
