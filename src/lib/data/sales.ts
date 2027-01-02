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
        id: "elk-grove-january-2027",
        title: "OUR FIRST ESTATE SALE OF 2027",
        dates: "January 2–4th, 2027 | 9 AM – 2 PM",
        startDate: "2027-01-02",
        endDate: "2027-01-04",
        area: "Elk Grove, CA",
        categories: ["Mid-Century Furniture", "Fashion", "Collectibles", "Vintage", "Art"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Elk-Grove/95624/5200746",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/elk-grove/95624/our-first-estate-sale-of-2479621",
    },
    {
        id: "fair-oaks-january-2027",
        title: "BUCKLES, BLADES & BOUNTY!!",
        dates: "January 8–10th, 2027 | 9 AM – 2 PM",
        startDate: "2027-01-08",
        endDate: "2027-01-10",
        area: "Fair Oaks, CA",
        categories: ["Cars", "Antiques", "Collectibles"],
        externalUrlNet:
            "https://www.estatesales.net/CA/Fair-Oaks/95628/5202396",
        externalUrlOrg:
            "https://estatesales.org/estate-sales/ca/fair-oaks/95628/buckles-blades-bounty-2479815",
    },
];
