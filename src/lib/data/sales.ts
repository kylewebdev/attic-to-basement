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

const pacificTime = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "America/Los_Angeles",
    dateStyle: "short",
    timeStyle: "short",
});

/**
 * Returns true if the sale should still be displayed. Hides sales after 5 PM
 * Pacific on their end date, whatever time zone the server or visitor is in.
 */
export function isSaleActive(sale: Sale): boolean {
    // sv-SE formats as "YYYY-MM-DD HH:mm", so string comparison is chronological.
    return pacificTime.format(new Date()) < `${sale.endDate} 17:00`;
}

export const sales: Sale[] = [
    {
        id: "davis-december-2026",
        title: "50% off MONDAY!! DAPPER IN DAVIS!",
        dates: "December 26–28th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-26",
        endDate: "2026-12-28",
        area: "Davis, CA",
        categories: ["Antiques", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Davis/95616/5197506",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/davis/95616/50-off-monday-dapper-in-2479192",
    },
    {
        id: "newcastle-december-2026",
        title: "50% OFF MONDAY - NOSTALGIA IN NEWCASTLE BY APPOINTMENT ONLY (see description for details)",
        dates: "December 26–28th, 2026 | 9 AM – 2 PM",
        startDate: "2026-12-26",
        endDate: "2026-12-28",
        area: "Newcastle, CA",
        categories: ["Antiques", "Collectibles", "Vintage"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Newcastle/95658/5197629",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/newcastle/95658/50-off-monday-nostalgia-in-2479211",
    },
];
