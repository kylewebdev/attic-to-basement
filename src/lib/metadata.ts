import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

export { siteUrl } from "@/lib/site";
export const siteName = "Attic To Basement Estate Liquidators";
/** Short brand for title tags, where the full name gets cut off in search results. */
export const siteShortName = "A2B Liquidators";
export const sitePhone = "(916) 521-1077";
export const siteOwner = "Cortnee Beggs";

type PageKey =
    | "home"
    | "estateSales"
    | "estateLiquidation"
    | "estateCleanouts"
    | "appraisals"
    | "ourPromise"
    | "reviews"
    | "resources"
    | "contact"
    | "privacy"
    | "terms";

interface PageConfig {
    title: string;
    description: string;
    path: string;
    keywords: string[];
    robots?: string;
}

const pages: Record<PageKey, PageConfig> = {
    home: {
        title: `Estate Sales & Liquidation in Sacramento, CA | ${siteShortName}`,
        description: `Full-service estate sales, cleanouts, and appraisals across Northern California. Call ${sitePhone} for a free consultation. 20+ years experience.`,
        path: "",
        keywords: [
            "estate sales Sacramento",
            "estate liquidation Northern California",
            "estate sale company near me",
            "estate cleanout Sacramento",
            "estate appraisals Sacramento",
        ],
    },
    estateSales: {
        title: `Estate Sale Management in Sacramento | ${siteShortName}`,
        description:
            "Professional estate sale services from setup to cleanup. Free estimates, expert pricing, and full marketing included. Serving Sacramento and Northern CA.",
        path: "/estate-sales",
        keywords: [
            "estate sale company Sacramento",
            "professional estate sale services",
            "estate sale management",
            "estate sale pricing",
            "Sacramento estate sales",
        ],
    },
    estateLiquidation: {
        title: `Estate Liquidation Services in Sacramento | ${siteShortName}`,
        description:
            "Complete estate liquidation for Northern California families, from full-service estate sales to donations. Fully insured, bonded, and experienced.",
        path: "/estate-liquidation",
        keywords: [
            "estate liquidation Sacramento",
            "estate buyout Northern California",
            "full-service estate liquidation",
        ],
    },
    estateCleanouts: {
        title: `Estate Cleanouts in Sacramento & Auburn | ${siteShortName}`,
        description: `Estate and house cleanouts in Sacramento, Auburn, Roseville, and nearby. We clear, donate, and haul. Free consultation: ${sitePhone}.`,
        path: "/estate-cleanouts",
        keywords: [
            "estate cleanout Sacramento",
            "estate cleanout Auburn CA",
            "house cleanout Sacramento",
            "estate cleanout Roseville",
            "estate cleanout services",
        ],
    },
    appraisals: {
        title: `Personal Property Appraisals in Sacramento | ${siteShortName}`,
        description:
            "Accurate appraisals for household goods, antiques, collectibles, and more. Expert valuations backed by 20+ years of experience.",
        path: "/appraisals",
        keywords: [
            "personal property appraisal Sacramento",
            "estate appraisal services",
            "antique appraisal Northern California",
            "household goods appraisal",
            "estate valuation Sacramento",
        ],
    },
    ourPromise: {
        title: `Our Promise to You | ${siteShortName}`,
        description:
            "Transparent, respectful, and professional estate liquidation. Learn about our values and client-centered approach.",
        path: "/our-promise",
        keywords: [
            "trusted estate sale company",
            "respectful estate liquidation",
            "estate sale company values",
        ],
    },
    reviews: {
        title: `Client Reviews and Testimonials | ${siteShortName}`,
        description:
            "See what families across Northern California say about working with Attic To Basement Estate Liquidators, in reviews from past clients and buyers.",
        path: "/reviews",
        keywords: [
            "estate sale reviews Sacramento",
            "estate liquidator reviews",
            "Attic to Basement reviews",
            "estate sale testimonials",
        ],
    },
    resources: {
        title: `Resources & Partners | ${siteShortName}`,
        description:
            "Trusted partners and helpful resources for families navigating estate sales, probate, and life transitions in Northern California.",
        path: "/resources",
        keywords: [
            "estate sale resources Sacramento",
            "probate attorney Sacramento",
            "estate liquidation partners",
            "senior move manager Northern California",
            "estate planning resources",
        ],
    },
    contact: {
        title: `Contact Us for a Free Consultation | ${siteShortName}`,
        description: `Schedule a free, no-obligation estate sale consultation. Call ${sitePhone} or fill out our contact form. Available 24/7.`,
        path: "/contact",
        keywords: [
            "estate sale consultation Sacramento",
            "free estate sale estimate",
            "contact estate liquidator",
        ],
    },
    privacy: {
        title: `Privacy Policy | ${siteShortName}`,
        description:
            "How Attic To Basement Estate Liquidators collects, uses, and protects your personal information.",
        path: "/privacy",
        keywords: [],
    },
    terms: {
        title: `Terms of Service | ${siteShortName}`,
        description:
            "Terms and conditions for using the Attic To Basement Estate Liquidators website.",
        path: "/terms",
        keywords: [],
    },
};

export function getPageMetadata(page: PageKey): Metadata {
    const { title, description, path, keywords, robots } = pages[page];
    const url = `${siteUrl}${path}`;

    return {
        title,
        description,
        keywords: keywords.length > 0 ? keywords : undefined,
        robots:
            robots ?? "index, follow, max-snippet:-1, max-image-preview:large",
        alternates: { canonical: url },
        other: {
            "geo.region": "US-CA",
            "geo.placename": "Sacramento",
        },
        openGraph: {
            title,
            description,
            url,
            siteName,
            type: "website",
            images: [
                {
                    url: `${siteUrl}/og-image.jpg`,
                    width: 1200,
                    height: 630,
                    alt: "Attic To Basement Estate Liquidators — Estate Sales & Liquidation Services",
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [`${siteUrl}/og-image.jpg`],
        },
    };
}
