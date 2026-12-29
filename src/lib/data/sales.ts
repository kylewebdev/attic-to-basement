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

export const sales: Sale[] = [];
