import type { Sale } from "@/lib/data/sales";
import { siteUrl } from "@/lib/site";

const businessName = "Attic to Basement Estate Liquidators";
const businessId = `${siteUrl}/#business`;

const sameAs = [
    "https://www.facebook.com/profile.php?id=100094393143202",
    "https://www.instagram.com/abe.liquidators/",
    "https://www.tiktok.com/@abeliquidators",
    "https://www.linkedin.com/in/cortnee-beggs",
    "https://www.youtube.com/channel/UCpjAUP5CTfaCRy-cl172TeA",
    "https://www.google.com/maps/place/Attic+To+Basement+Estate+Liquidators/data=!4m2!3m1!1s0x0:0xfb929a50e6a0072a?sa=X&ved=1t:2428&hl=en&ictx=111",
    "https://www.yelp.com/biz/attic-to-basement-estate-liquidators-sacramento",
    "https://estatesales.org/estate-sale-companies/attic-to-basement-estate-liquidators-23935",
    "https://www.estatesales.net/companies/CA/Sacramento/95821/156176",
    "https://www.bbb.org/us/ca/sacramento/profile/estate-liquidators/attic-to-basement-estate-liquidators-1156-90098497",
];

export function getLocalBusinessSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "@id": businessId,
        name: businessName,
        alternateName: ["A2B Liquidators", "ABE Liquidators"],
        url: siteUrl,
        telephone: "+19165211077",
        priceRange: "$",
        // State only: the business travels to clients, so the site lists service areas instead.
        address: {
            "@type": "PostalAddress",
            addressRegion: "CA",
            addressCountry: "US",
        },
        logo: `${siteUrl}/logo.webp`,
        image: `${siteUrl}/lo.jpg`,
        sameAs,
        founder: {
            "@type": "Person",
            name: "Cortnee Beggs",
            jobTitle: "Owner",
        },
        areaServed: [
            { "@type": "State", name: "California" },
            { "@type": "City", name: "Sacramento" },
            { "@type": "City", name: "Roseville" },
            { "@type": "City", name: "Elk Grove" },
            { "@type": "City", name: "Folsom" },
            { "@type": "City", name: "Citrus Heights" },
            { "@type": "City", name: "Rocklin" },
            { "@type": "AdministrativeArea", name: "Sacramento County" },
            { "@type": "AdministrativeArea", name: "Placer County" },
            { "@type": "AdministrativeArea", name: "El Dorado County" },
            { "@type": "Place", name: "San Francisco Bay Area" },
        ],
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
        },
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Estate Liquidation Services",
            itemListElement: [
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Estate Sales",
                        description:
                            "Full-service estate sale management including setup, pricing, marketing, and cleanup.",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Estate Liquidation",
                        description:
                            "Complete estate liquidation and buyout services for homes and properties.",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Estate Cleanouts",
                        description:
                            "Estate and house cleanouts with donation coordination and hauling.",
                        url: `${siteUrl}/estate-cleanouts`,
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Personal Property Appraisals",
                        description:
                            "Expert valuations for household goods, antiques, collectibles, and personal property.",
                    },
                },
                {
                    "@type": "Offer",
                    itemOffered: {
                        "@type": "Service",
                        name: "Free Consultation",
                        description:
                            "No-obligation consultation to discuss your estate sale or liquidation needs.",
                    },
                },
            ],
        },
        description:
            "Full-service estate sales, buyouts, cleanouts, and appraisals across Northern California.",
    };
}

export function getServiceSchema({
    name,
    description,
    path,
}: {
    name: string;
    description: string;
    path: string;
}) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        description,
        url: `${siteUrl}${path}`,
        provider: {
            "@type": "ProfessionalService",
            "@id": businessId,
        },
        areaServed: {
            "@type": "State",
            name: "California",
        },
    };
}

export function getBreadcrumbSchema(crumbs: { name: string; path: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
            ...crumbs.map((crumb, i) => ({
                "@type": "ListItem" as const,
                position: i + 2,
                name: crumb.name,
                item: `${siteUrl}${crumb.path}`,
            })),
        ],
    };
}

export function getFAQSchema(items: { question: string; answer: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };
}

export function getServiceAreaSchema({
    serviceName,
    description,
    path,
    city,
    county,
}: {
    serviceName: string;
    description: string;
    path: string;
    city: string;
    county: string;
}) {
    return {
        "@context": "https://schema.org",
        "@type": "Service",
        name: `${serviceName} in ${city}, CA`,
        description,
        url: `${siteUrl}${path}`,
        provider: {
            "@type": "ProfessionalService",
            "@id": businessId,
        },
        areaServed: [
            { "@type": "City", name: city },
            { "@type": "AdministrativeArea", name: `${county} County` },
        ],
    };
}

export function getServiceAreaBreadcrumbSchema(
    crumbs: { name: string; path: string }[]
) {
    return getBreadcrumbSchema(crumbs);
}

export function getEventSchema(salesToRender: Sale[]) {
    return salesToRender.map((sale) => ({
        "@context": "https://schema.org",
        "@type": "Event",
        name: sale.title,
        startDate: sale.startDate,
        endDate: sale.endDate,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: {
            "@type": "Place",
            name: sale.area,
            address: {
                "@type": "PostalAddress",
                addressLocality: sale.area.split(",")[0]?.trim(),
                addressRegion: sale.area.split(",")[1]?.trim() || "CA",
                addressCountry: "US",
            },
        },
        organizer: {
            "@type": "ProfessionalService",
            "@id": `${siteUrl}/#business`,
            name: businessName,
            url: siteUrl,
        },
        url: sale.externalUrlNet || `${siteUrl}/estate-sales`,
        description: `Estate sale in ${sale.area}. ${sale.dates}.`,
    }));
}
