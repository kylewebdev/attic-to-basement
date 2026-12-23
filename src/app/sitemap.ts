import type { MetadataRoute } from "next";
import { cities, services } from "@/lib/data/service-areas";
import { getCityContent } from "@/lib/data/city-content";
import { siteUrl as baseUrl } from "@/lib/site";

// lastModified is only set where we track a real date. A wrong date is worse than none.
export default function sitemap(): MetadataRoute.Sitemap {
    const serviceAreaPages: MetadataRoute.Sitemap = cities.flatMap((city) =>
        services.map((service) => ({
            url: `${baseUrl}/services/${city.slug}/${service.slug}`,
            lastModified: getCityContent(city.slug).updatedAt,
            changeFrequency: "monthly" as const,
            priority: service.slug === "estate-sales" ? 0.7 : 0.5,
        }))
    );

    return [
        {
            url: baseUrl,
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}/estate-sales`,
            changeFrequency: "weekly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/estate-liquidation`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/estate-cleanouts`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/appraisals`,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/our-promise`,
            changeFrequency: "monthly",
            priority: 0.6,
        },
        {
            url: `${baseUrl}/reviews`,
            changeFrequency: "weekly",
            priority: 0.7,
        },
        {
            url: `${baseUrl}/contact`,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/privacy`,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${baseUrl}/terms`,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        ...serviceAreaPages,
    ];
}
