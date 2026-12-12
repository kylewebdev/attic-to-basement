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
        id: "elk-grove-december-2026",
        title: "50% OFF SATURDAY - OLD SOULS & TIMELESS TREASURES IN ELK GROVE",
        dates: "December 10–12th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-10",
        endDate: "2026-12-12",
        area: "Elk Grove, CA",
        categories: ["Mid-Century Furniture", "Collectibles", "Vintage", "Art", "Glassware"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Elk-Grove/95624/5179455",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/elk-grove/95624/50-off-saturday-old-souls-2476371",
    },
    {
        id: "sacramento-december-2026",
        title: "50% OFF SATURDAY - THE ODDS AND ENDS OLYMPICS!",
        dates: "December 10–12th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-10",
        endDate: "2026-12-12",
        area: "Sacramento, CA",
        categories: ["Cars", "Mid-Century Furniture", "Fashion", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Sacramento/95821/5184405",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/sacramento/95821/50-off-saturday-the-odds-2477176",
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
    {
        id: "roseville-rockin-around-crystal-december-2026",
        title: "ROCKIN’ AROUND THE CRYSTAL TREE!",
        dates: "December 18–20th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-18",
        endDate: "2026-12-20",
        area: "Roseville, CA",
        categories: ["Glassware", "Antiques", "Collectibles"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Roseville/95661/5188371",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/roseville/95661/rockin-around-the-crystal-tree-2477702",
    },
];
