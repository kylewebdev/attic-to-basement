"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { capture } from "@/lib/analytics";
import Hero from "@/components/sections/Hero";
import CityLinks from "@/components/sections/CityLinks";
import SectionHeading from "@/components/ui/SectionHeading";
import SaleCard from "@/components/ui/SaleCard";
import Button from "@/components/ui/Button";
import { sales, isSaleActive } from "@/lib/data/sales";
import NewsletterSignup from "@/components/sections/NewsletterSignup";
import { useScrollReveal } from "@/lib/useScrollReveal";
import { useFilterAnimation } from "@/lib/useFilterAnimation";

export default function EstateSalesPage() {
    const containerRef = useScrollReveal();
    const { applyFilter } = useFilterAnimation({ containerRef });
    const activeSales = sales.filter(isSaleActive);
    const uniqueAreas = Array.from(
        new Set(activeSales.map((s) => s.area))
    );
    const [activeFilter, setActiveFilter] = useState("all");

    // Count visible items for empty state
    const visibleCount =
        activeFilter === "all"
            ? activeSales.length
            : activeSales.filter((s) => s.area === activeFilter).length;

    const handleFilter = useCallback(
        (value: string, label: string) => {
            setActiveFilter(value);
            applyFilter((el) => {
                if (value === "all") return true;
                return el.getAttribute("data-area") === value;
            });
            capture("estate_sale_filter_selected", {
                filter_value: value,
                filter_label: label,
            });
        },
        [applyFilter]
    );

    return (
        <div ref={containerRef}>
            <Hero
                title="Upcoming Estate Sales"
                subtitle="Browse our current and upcoming sales. Addresses are posted at 6 AM on sale day."
                colorScheme="estate-sales"
            />

            {/* Sale listings */}
            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-6xl mx-auto px-4">
                    {activeSales.length > 0 ? (
                        <>
                            <div data-reveal>
                                <SectionHeading
                                    title="Current & Upcoming Sales"
                                    subtitle="Check back often — new sales are added regularly."
                                />
                            </div>
                            {uniqueAreas.length >= 3 && (
                                <div
                                    data-reveal
                                    role="group"
                                    aria-label="Filter by area"
                                    className="flex flex-wrap gap-2 justify-center mt-8"
                                >
                                    {[
                                        { label: "All", value: "all" },
                                        ...uniqueAreas.map((area) => ({
                                            label: area,
                                            value: area,
                                        })),
                                    ].map((f) => (
                                        <button
                                            key={f.value}
                                            onClick={() =>
                                                handleFilter(f.value, f.label)
                                            }
                                            aria-pressed={activeFilter === f.value}
                                            className={`rounded-full text-sm font-semibold transition-colors min-h-11 ${
                                                f.value === "all" ? "px-6 py-2.5" : "px-4 py-2"
                                            } ${
                                                activeFilter === f.value
                                                    ? "bg-sage-500 text-white"
                                                    : "bg-bg-card text-text-secondary hover:bg-border-default border border-border-default"
                                            }`}
                                        >
                                            {f.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                            <div className="mt-12 grid gap-6">
                                {activeSales.map((sale, i) => (
                                    <div
                                        key={sale.id}
                                        data-reveal
                                        data-reveal-delay={i * 100}
                                        data-filter-item
                                        data-area={sale.area}
                                    >
                                        <SaleCard sale={sale} />
                                    </div>
                                ))}
                            </div>
                            {visibleCount === 0 && (
                                <p className="text-center text-text-secondary mt-12">
                                    No sales in this area right now.
                                </p>
                            )}
                        </>
                    ) : (
                        <div data-reveal className="text-center py-12">
                            <p className="text-lg text-text-secondary mb-2">
                                No upcoming sales right now.
                            </p>
                            <p className="text-text-muted mb-4">
                                Follow us on Instagram for the latest updates
                                and sale announcements.
                            </p>
                            <p className="text-text-muted mb-6">
                                Looking for estate liquidation help?{" "}
                                <Link
                                    href="/contact"
                                    className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                                >
                                    Schedule a free consultation
                                </Link>
                                .
                            </p>
                            <a
                                href="https://www.instagram.com/abe.liquidators/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-sage-300 hover:text-sage-400 font-semibold transition-colors"
                                onClick={() =>
                                    capture("instagram_link_clicked", {
                                        location: "estate_sales_page",
                                    })
                                }
                            >
                                <svg
                                    className="w-5 h-5"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                Follow @abe.liquidators on Instagram
                            </a>
                        </div>
                    )}
                </div>
            </section>

            <NewsletterSignup />

            {/* Trust strip */}
            <section className="py-8 bg-bg-primary border-y border-border-default">
                <div
                    className="max-w-3xl mx-auto px-4 text-center text-sm text-text-secondary font-semibold tracking-wide"
                    data-reveal
                >
                    Fully Insured &amp; Bonded{" · "}
                    <a
                        href="https://www.bbb.org/us/ca/sacramento/profile/estate-liquidators/attic-to-basement-estate-liquidators-1156-90098497"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        onClick={() =>
                            capture("external_review_platform_clicked", {
                                platform: "BBB",
                                location: "estate_sales_trust_strip",
                                url: "https://www.bbb.org/us/ca/sacramento/profile/estate-liquidators/attic-to-basement-estate-liquidators-1156-90098497",
                            })
                        }
                    >
                        BBB Accredited
                    </a>{" · "}20+ Years Combined Experience
                </div>
            </section>

            {/* Cross-sell */}
            <section className="py-16 md:py-24 bg-bg-alt">
                <div className="max-w-3xl mx-auto px-4 text-center" data-reveal>
                    <h2 className="font-serif text-3xl md:text-4xl text-text-heading">
                        Have a home that needs an estate sale?
                    </h2>
                    <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
                        We handle everything from start to finish — organizing,
                        staging, pricing, marketing, and cleanup. Let us take it
                        from here.
                    </p>
                    <div className="mt-8" onClick={() =>
                        capture("estate_sale_cross_sell_cta_clicked", {
                            location: "estate_sales_cross_sell",
                        })
                    }>
                        <Button href="/contact" variant="primary">
                            Schedule a Free Consultation
                        </Button>
                    </div>
                    <p className="mt-4 text-sm text-text-secondary">
                        Learn more about our{" "}
                        <Link
                            href="/estate-liquidation"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        >
                            estate liquidation services
                        </Link>
                        {" "}or get an{" "}
                        <Link
                            href="/appraisals"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        >
                            accurate appraisal
                        </Link>
                        {" "}before your sale. If you only need the home
                        cleared, see our{" "}
                        <Link
                            href="/estate-cleanouts"
                            className="text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors"
                        >
                            estate cleanouts
                        </Link>
                        .
                    </p>
                </div>
            </section>

            <CityLinks
                title="Estate Sales by City"
                serviceSlug="estate-sales"
                linkLabel="Estate sales"
            />
        </div>
    );
}
