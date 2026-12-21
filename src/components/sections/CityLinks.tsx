import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { cities } from "@/lib/data/service-areas";

interface CityLinksProps {
    title: string;
    serviceSlug: "estate-sales" | "appraisals";
    linkLabel: string;
    className?: string;
}

/** Links a main service page to each of its city pages so crawlers and visitors can reach them. */
export default function CityLinks({
    title,
    serviceSlug,
    linkLabel,
    className = "bg-bg-primary",
}: CityLinksProps) {
    return (
        <section
            className={`py-16 md:py-24 border-t border-border-default ${className}`}
        >
            <div className="max-w-4xl mx-auto px-4">
                <SectionHeading title={title} />
                <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
                    {cities.map((city) => (
                        <li key={city.slug}>
                            <Link
                                href={`/services/${city.slug}/${serviceSlug}`}
                                className="inline-flex min-h-11 items-center text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                            >
                                {linkLabel} in {city.city}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
