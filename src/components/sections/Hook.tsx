"use client";

import { useRef } from "react";
import Image from "next/image";
import { capture } from "@/lib/analytics";
import { gsap, useGSAP } from "@/lib/gsap";
import Button from "@/components/ui/Button";
import PhoneLink, { PHONE_NUMBER } from "@/components/ui/PhoneLink";
import { useScrollStory, getSectionPosition } from "./ScrollStory";

export default function Hook() {
    const sectionRef = useRef<HTMLElement>(null);
    const { registerSection } = useScrollStory();
    const { start, duration } = getSectionPosition(0);

    useGSAP(
        () => {
            if (!sectionRef.current) return;

            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)",
            ).matches;

            const headline = sectionRef.current.querySelector(
                "[data-hook-headline]",
            );
            const subtext = sectionRef.current.querySelector(
                "[data-hook-subtext]",
            );
            const cta = sectionRef.current.querySelector("[data-hook-cta]");
            const arrow = sectionRef.current.querySelector("[data-hook-arrow]");

            // Skip entrance animation for reduced motion
            if (prefersReducedMotion) return;

            // Page-load entrance animation (not scroll-driven)
            const loadTl = gsap.timeline({ delay: 0.2 });
            if (headline) {
                loadTl.from(headline, {
                    opacity: 0,
                    y: 40,
                    duration: 1,
                    ease: "power3.out",
                });
            }
            if (subtext) {
                loadTl.from(
                    subtext,
                    { opacity: 0, y: 20, duration: 0.8, ease: "power2.out" },
                    "-=0.5",
                );
            }
            if (cta) {
                loadTl.from(
                    cta,
                    { opacity: 0, y: 20, duration: 0.8, ease: "power2.out" },
                    "-=0.5",
                );
            }
            if (arrow) {
                loadTl.from(
                    arrow,
                    { opacity: 0, duration: 0.6, ease: "power2.out" },
                    "-=0.3",
                );
            }

            // Only background zoom and arrow fade on the scrub timeline
            registerSection(start, duration, (tl, s, d) => {
                if (!sectionRef.current) return;

                const bg = sectionRef.current.querySelector("[data-hook-bg]");
                const scrollArrow =
                    sectionRef.current.querySelector("[data-hook-arrow]");

                if (bg) {
                    tl.fromTo(
                        bg,
                        { scale: 1 },
                        { scale: 1.05, duration: d * 0.5, ease: "none" },
                        s,
                    );
                }
                if (scrollArrow) {
                    tl.to(
                        scrollArrow,
                        { opacity: 0, duration: d * 0.3 },
                        s + d * 0.3,
                    );
                }
            });
        },
        { scope: sectionRef },
    );

    return (
        <section
            ref={sectionRef}
            data-scroll-section
            aria-label="Welcome"
            className="relative min-h-[115vh] overflow-hidden"
        >
            {/* Background image */}
            <div data-hook-bg className="absolute inset-0" aria-hidden="true">
                <Image
                    src="/IMG_6490.webp"
                    alt=""
                    fill
                    className="object-cover"
                    priority
                    sizes="100vw"
                />
                {/* Base overlay for text readability */}
                <div className="absolute inset-0 bg-warm-white/[0.78]" />
                {/* Edge fade — bottom dissolves into next section */}
                <div
                    className="absolute inset-x-0 bottom-0 h-1/3"
                    style={{
                        background:
                            "linear-gradient(to bottom, transparent 0%, var(--color-warm-white) 100%)",
                    }}
                />
                {/* Edge fade — top softens the header boundary */}
                <div
                    className="absolute inset-x-0 top-0 h-24"
                    style={{
                        background:
                            "linear-gradient(to top, transparent 0%, var(--color-warm-white) 100%)",
                    }}
                />
                {/* Edge fade — left */}
                <div
                    className="absolute inset-y-0 left-0 w-1/4"
                    style={{
                        background:
                            "linear-gradient(to left, transparent 0%, var(--color-warm-white) 100%)",
                    }}
                />
                {/* Edge fade — right */}
                <div
                    className="absolute inset-y-0 right-0 w-1/4"
                    style={{
                        background:
                            "linear-gradient(to right, transparent 0%, var(--color-warm-white) 100%)",
                    }}
                />
            </div>

            <div className="sticky top-0 min-h-screen pt-40 pb-24 flex items-center justify-center relative z-10">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h1
                        data-hook-headline
                        className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-heading leading-tight"
                    >
                        A lifetime of memories. One decision to make.
                    </h1>
                    <p
                        data-hook-subtext
                        className="mt-8 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed"
                    >
                        Whether you are downsizing, settling an estate, or
                        simply ready for a fresh start, the weight of sorting
                        through a home full of belongings can feel impossible.
                        You do not have to carry it alone.
                    </p>
                    <div
                        data-hook-cta
                        className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6"
                    >
                        <div
                            onClick={() =>
                                capture("cta_clicked", {
                                    label: "Free Consultation",
                                    location: "home_hero",
                                    destination: "/contact",
                                })
                            }
                        >
                            <Button href="/contact" variant="primary">
                                Free Consultation
                            </Button>
                        </div>
                        <PhoneLink
                            className="inline-flex min-h-11 items-center font-semibold text-sage-300 hover:text-sage-400 transition-colors"
                            location="home_hero"
                        >
                            Or call {PHONE_NUMBER}
                        </PhoneLink>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div
                    data-hook-arrow
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 text-text-muted animate-scroll-hint"
                    aria-hidden="true"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
