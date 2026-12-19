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
        id: "roseville-december-2026",
        title: "25% off SATURDAY!! ROCKIN’ AROUND THE CRYSTAL TREE!",
        dates: "December 18–20th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-18",
        endDate: "2026-12-20",
        area: "Roseville, CA",
        categories: ["Glassware", "Antiques", "Collectibles"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Roseville/95661/5188371",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/roseville/95661/25-off-saturday-rockin-around-2477702",
    },
    {
        id: "elk-grove-december-2026",
        title: "25% OFF SATURDAY- THE MOTHERLODE OF MISCELLANEOUS.",
        dates: "December 18–20th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-18",
        endDate: "2026-12-20",
        area: "Elk Grove, CA",
        categories: ["Fashion", "Furniture", "Antiques", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Elk-Grove/95758/5191506",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/elk-grove/95758/25-off-saturday-the-motherlode-2478243",
    },
    {
        id: "folsom-december-2026",
        title: "A LITTLE BIT OF YESTERDAY",
        dates: "December 19–20th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-19",
        endDate: "2026-12-20",
        area: "Folsom, CA",
        categories: ["Collectibles", "Vintage", "Art", "Books", "Glassware"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Folsom/95630/5192208",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/folsom-/95630/a-little-bit-of-yesterday-2478331",
    },
];
