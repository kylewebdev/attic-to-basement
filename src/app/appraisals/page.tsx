"use client";

import Link from "next/link";
import { capture } from "@/lib/analytics";
import Hero from "@/components/sections/Hero";
import ConsultationCTA from "@/components/sections/ConsultationCTA";
import CityLinks from "@/components/sections/CityLinks";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { useScrollReveal } from "@/lib/useScrollReveal";

const appraisalCategories = [
    {
        title: "Household Goods",
        description:
            "Furniture, kitchenware, linens, decor, and everyday items assessed for fair market value.",
    },
    {
        title: "Antiques",
        description:
            "Period furniture, vintage items, and historical pieces evaluated with expert knowledge of current markets.",
    },
    {
        title: "Collectibles",
        description:
            "Coins, stamps, sports memorabilia, figurines, and specialty collections priced accurately.",
    },
    {
        title: "Furniture",
        description:
            "From mid-century modern to traditional hardwood pieces, we know what buyers are looking for.",
    },
    {
        title: "Fine Art",
        description:
            "Paintings, prints, sculptures, and decorative art appraised based on artist, condition, and provenance.",
    },
    {
        title: "Jewelry & Accessories",
        description:
            "Costume and fine jewelry, watches, and accessories evaluated for resale or insurance purposes.",
    },
];

const appraisalReasons = [
    "Estate sale preparation",
    "Insurance documentation",
    "Legal and probate proceedings",
    "Divorce settlements",
    "Charitable donation valuation",
];

const credentials = [
    {
        title: "Certified Appraisals",
        description: "Accurate, market-informed valuations",
    },
    {
        title: "20+ Years Experience",
        description: "Deep knowledge across all categories",
    },
    {
        title: "Trusted & Professional",
        description: "Insured, bonded, and BBB accredited",
    },
];

export default function AppraisalsPage() {
    const containerRef = useScrollReveal();

    return (
        <div ref={containerRef}>
            <Hero
                title="Accurate, Professional Appraisals"
                subtitle="Knowing what your belongings are worth is the foundation of a successful estate sale."
                colorScheme="appraisals"
            />

            {/* What we appraise */}
            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-6xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading
                            title="What We Appraise — Categories and Item Types"
                            subtitle="From everyday household items to rare collectibles, we provide accurate valuations across a wide range of categories."
                        />
                    </div>
                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {appraisalCategories.map((category, i) => (
                            <div
                                key={category.title}
                                data-reveal
                                data-reveal-delay={i * 100}
                            >
                                <Card
                                    title={category.title}
                                    description={category.description}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* When you need an appraisal */}
            <section className="py-16 md:py-24 bg-bg-alt">
                <div className="max-w-4xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading title="When Do You Need a Professional Appraisal?" />
                    </div>
                    <ul className="mt-12 grid gap-4 sm:grid-cols-2 max-w-2xl mx-auto">
                        {appraisalReasons.map((reason, i) => (
                            <li
                                key={reason}
                                data-reveal
                                data-reveal-delay={i * 100}
                                className="flex items-start gap-3"
                            >
                                <span className="mt-0.5 flex-shrink-0 text-sage-500">
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </span>
                                <span className="text-text-body text-lg">
                                    {reason}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p
                        className="mt-10 text-sm text-text-secondary max-w-2xl mx-auto text-center"
                        data-reveal
                    >
                        All appraisals are performed by Cortnee Beggs and her
                        team — Northern California estate professionals with
                        over 20 years of combined experience in personal
                        property valuation.
                    </p>
                    <p
                        className="mt-4 text-sm text-text-secondary max-w-2xl mx-auto text-center"
                        data-reveal
                    >
                        Ready to move forward? Browse our{" "}
                        <Link
                            href="/estate-sales"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        >
                            upcoming estate sales
                        </Link>
                        {" "}or explore our full{" "}
                        <Link
                            href="/estate-liquidation"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        >
                            estate liquidation services
                        </Link>
                        .
                    </p>
                </div>
            </section>

            {/* Credentials */}
            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-6xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading title="Our Appraisal Qualifications" />
                    </div>
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {credentials.map((credential, i) => (
                            <div
                                key={credential.title}
                                data-reveal
                                data-reveal-delay={i * 100}
                            >
                                <Card
                                    title={credential.title}
                                    description={credential.description}
                                />
                            </div>
                        ))}
                    </div>
                    <p
                        className="mt-8 text-center text-sm text-text-secondary"
                        data-reveal
                    >
                        Verify our accreditation on{" "}
                        <a
                            href="https://www.bbb.org/us/ca/sacramento/profile/estate-liquidators/attic-to-basement-estate-liquidators-1156-90098497"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                            onClick={() =>
                                capture("appraisals_bbb_link_clicked", {
                                    location: "appraisals_credentials",
                                })
                            }
                        >
                            BBB
                        </a>
                        {" · "}
                        See what our clients say in our{" "}
                        <Link
                            href="/reviews"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        >
                            reviews
                        </Link>
                        {" · "}
                        Learn about{" "}
                        <Link
                            href="/our-promise"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        >
                            our promise to you
                        </Link>
                    </p>
                </div>
            </section>

            <CityLinks
                title="Appraisals by City"
                serviceSlug="appraisals"
                linkLabel="Appraisals"
            />

            <ConsultationCTA />
        </div>
    );
}
