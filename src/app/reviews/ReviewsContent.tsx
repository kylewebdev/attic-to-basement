"use client";

import Link from "next/link";
import { capture } from "@/lib/analytics";
import Hero from "@/components/sections/Hero";
import ConsultationCTA from "@/components/sections/ConsultationCTA";
import GoogleReviews from "@/components/reviews/GoogleReviews";
import TestimonialCard from "@/components/ui/TestimonialCard";
import type { ClientReview } from "@/lib/estate-sales-org-reviews";
import { googleProfileUrl } from "@/lib/google-reviews";
import { useScrollReveal } from "@/lib/useScrollReveal";

const platformLinks = [
    { label: "Google", href: googleProfileUrl },
    { label: "Yelp", href: "https://www.yelp.com/biz/attic-to-basement-estate-liquidators-sacramento" },
    { label: "BBB", href: "https://www.bbb.org/us/ca/sacramento/profile/estate-liquidators/attic-to-basement-estate-liquidators-1156-90098497" },
    { label: "EstateSales.org", href: "https://estatesales.org/estate-sale-companies/attic-to-basement-estate-liquidators-23935" },
    { label: "EstateSales.net", href: "https://www.estatesales.net/companies/CA/Sacramento/95821/156176" },
];

interface ReviewsContentProps {
    reviews: ClientReview[];
    showGoogleReviews: boolean;
}

export default function ReviewsContent({ reviews, showGoogleReviews }: ReviewsContentProps) {
    const containerRef = useScrollReveal();

    return (
        <div ref={containerRef}>
            <Hero
                title="What Families Are Saying"
                subtitle="What our clients and buyers have to say, in their own words."
                colorScheme="reviews"
            />

            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-5xl mx-auto px-4">
                    {showGoogleReviews && (
                        <div className="mb-16">
                            <h2 className="font-serif text-2xl md:text-3xl text-text-heading text-center mb-8">
                                Our Reviews on Google
                            </h2>
                            <GoogleReviews location="reviews_page" />
                        </div>
                    )}

                    <h2
                        className="font-serif text-2xl md:text-3xl text-text-heading text-center mb-8"
                        data-reveal
                    >
                        Client Reviews on EstateSales.org
                    </h2>
                    {/* CSS columns for masonry effect */}
                    <div className="columns-1 md:columns-2 gap-6 space-y-6">
                        {reviews.map((review, i) => (
                            <div
                                key={review.name}
                                className="break-inside-avoid"
                                data-reveal
                                data-reveal-delay={i * 50}
                            >
                                <TestimonialCard
                                    quote={review.quote}
                                    name={review.name}
                                    source="EstateSales.org"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* External platform links */}
            <section className="py-12 bg-bg-alt">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <h2
                        className="font-serif text-xl text-text-heading mb-6"
                        data-reveal
                    >
                        Read More Reviews on Google, Yelp, BBB, and Estate Sale Platforms
                    </h2>
                    <div
                        className="flex flex-wrap justify-center gap-4"
                        data-reveal
                        data-reveal-delay="100"
                    >
                        {platformLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-5 py-2.5 rounded-lg border-2 border-sage-500 text-sage-300 hover:bg-bg-alt font-semibold text-sm transition-colors min-h-11"
                                onClick={() =>
                                    capture("external_review_platform_clicked", {
                                        platform: link.label,
                                        url: link.href,
                                    })
                                }
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Services */}
            <section className="py-12 bg-bg-primary">
                <div
                    className="max-w-3xl mx-auto px-4 text-center text-sm text-text-secondary"
                    data-reveal
                >
                    We offer{" "}
                    <Link
                        href="/estate-sales"
                        className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                    >
                        estate sales
                    </Link>
                    ,{" "}
                    <Link
                        href="/estate-liquidation"
                        className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                    >
                        full-service estate liquidation
                    </Link>
                    , and{" "}
                    <Link
                        href="/appraisals"
                        className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                    >
                        professional appraisals
                    </Link>
                    .
                </div>
            </section>

            <ConsultationCTA />
        </div>
    );
}
