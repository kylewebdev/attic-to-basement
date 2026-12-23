"use client";

import Link from "next/link";
import Hero from "@/components/sections/Hero";
import ConsultationCTA from "@/components/sections/ConsultationCTA";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import AccordionItem from "@/components/ui/AccordionItem";
import PhoneLink from "@/components/ui/PhoneLink";
import { cleanoutCities, cleanoutFaq } from "@/lib/data/cleanouts";
import { useScrollReveal } from "@/lib/useScrollReveal";

const linkClass =
    "text-sage-300 underline underline-offset-2 hover:text-sage-400 transition-colors";

const included = [
    {
        title: "Clearing the Home",
        description:
            "We take out what you are not keeping, room by room, from the attic to the basement. You don't have to sort it, box it, or carry it to the curb.",
    },
    {
        title: "Donations",
        description:
            "Usable items are offered for donation before anything is thrown away. If there is a nonprofit your family cares about, we coordinate with them.",
    },
    {
        title: "Hauling and Cleanup",
        description:
            "What can't be donated is loaded and taken to a refuse station. Then we clean up, so the property is ready to sell, rent, or hand over.",
    },
];

const situations = [
    "Settling a parent's or relative's estate",
    "Moving a family member into care",
    "Downsizing to a smaller home",
    "Getting a house ready to list or rent",
    "Handling a property from out of town",
    "Clearing what is left after an estate sale",
];

const steps = [
    {
        title: "Free Consultation",
        description:
            "We walk through the property with you and talk about your timeline and what matters to your family. Cortnee, our owner, leads most of these visits herself.",
    },
    {
        title: "You Choose What Stays",
        description:
            "Take what you want to keep and show us anything else that should not leave. We agree on the plan and the price before work starts.",
    },
    {
        title: "We Clear and Donate",
        description:
            "Our crew empties the space. Donations go out first, and the rest is hauled away.",
    },
    {
        title: "The Property Is Ready",
        description:
            "We clean up as agreed, and the home is ready for whatever comes next.",
    },
];

export default function EstateCleanoutsPage() {
    const containerRef = useScrollReveal();

    return (
        <div ref={containerRef}>
            <Hero
                title="Estate Cleanouts in Sacramento and the Foothills"
                subtitle="A full house is a lot to face, especially after a loss. Keep what matters to you, and we will take care of the rest."
                primaryCTA={{
                    label: "Schedule a Free Consultation",
                    href: "/contact",
                }}
                colorScheme="estate-cleanouts"
            />

            {/* What is included */}
            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-6xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading
                            title="What an Estate Cleanout Includes"
                            subtitle="One team handles the clearing, the donations, and the hauling."
                        />
                    </div>
                    <div className="mt-12 grid gap-6 md:grid-cols-3">
                        {included.map((item, i) => (
                            <div
                                key={item.title}
                                data-reveal
                                data-reveal-delay={i * 100}
                            >
                                <Card
                                    title={item.title}
                                    description={item.description}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Situations */}
            <section className="py-16 md:py-24 bg-bg-alt">
                <div className="max-w-4xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading title="When a Cleanout Can Help" />
                    </div>
                    <ul className="mt-12 grid gap-4 sm:grid-cols-2">
                        {situations.map((item, i) => (
                            <li
                                key={item}
                                data-reveal
                                data-reveal-delay={i * 100}
                                className="flex items-start gap-3"
                            >
                                <span className="mt-0.5 flex-shrink-0 text-sage-500">
                                    <svg
                                        className="w-5 h-5"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </span>
                                <span className="text-text-body text-lg">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Process */}
            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-3xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading title="How a Cleanout Works" />
                    </div>
                    <ol className="mt-12 space-y-8">
                        {steps.map((step, i) => (
                            <li
                                key={step.title}
                                data-reveal
                                data-reveal-delay={i * 100}
                                className="flex gap-4"
                            >
                                <div
                                    className="flex-shrink-0 w-8 h-8 rounded-full bg-sage-500 text-white flex items-center justify-center font-semibold text-sm"
                                    aria-hidden="true"
                                >
                                    {i + 1}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg text-text-heading">
                                        {step.title}
                                    </h3>
                                    <p className="mt-1 text-text-secondary">
                                        {step.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            {/* Sale or cleanout */}
            <section className="py-16 md:py-24 bg-bg-alt">
                <div className="max-w-3xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading title="Estate Sale, Cleanout, or Both?" />
                    </div>
                    <div
                        className="mt-8 space-y-6 text-lg text-text-body leading-relaxed"
                        data-reveal
                        data-reveal-delay={100}
                    >
                        <p>
                            If the home holds furniture, collections, or
                            household goods that people will buy, an{" "}
                            <Link href="/estate-liquidation" className={linkClass}>
                                estate sale
                            </Link>{" "}
                            can come first, with a cleanout for whatever is left.
                            That is how most of our cleanouts happen.
                            If most of it has already been divided or given away,
                            a cleanout alone may be all you need.
                        </p>
                        <p>
                            You don&apos;t have to know which one fits. We do
                            both, so we can look at what is there and give you a
                            straight answer.
                        </p>
                    </div>
                </div>
            </section>

            {/* Service area */}
            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <div data-reveal>
                        <SectionHeading
                            title="Where We Do Cleanouts"
                            subtitle="We work across Greater Sacramento, Placer County, El Dorado County, the Bay Area, and the Sierra foothills, including:"
                        />
                    </div>
                    <ul
                        className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 text-lg text-text-body"
                        data-reveal
                        data-reveal-delay={100}
                    >
                        {cleanoutCities.map((city) => (
                            <li key={city}>{city}</li>
                        ))}
                    </ul>
                    <p className="mt-8 text-text-secondary" data-reveal>
                        Don&apos;t see your town?{" "}
                        <PhoneLink location="estate_cleanouts_service_area">
                            Call us
                        </PhoneLink>{" "}
                        and we will let you know if we can help.
                    </p>
                </div>
            </section>

            {/* Trust strip */}
            <section className="py-8 bg-bg-alt border-y border-border-default">
                <div className="max-w-3xl mx-auto px-4 text-center text-sm text-text-secondary font-semibold tracking-wide">
                    Fully Insured &amp; Bonded{" · "}BBB Accredited
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 md:py-24 bg-bg-primary">
                <div className="max-w-3xl mx-auto px-4">
                    <div data-reveal>
                        <SectionHeading title="Estate Cleanout Questions" />
                    </div>
                    <div className="mt-12" data-reveal data-reveal-delay={100}>
                        {cleanoutFaq.map((item) => (
                            <AccordionItem
                                key={item.question}
                                question={item.question}
                            >
                                <p>{item.answer}</p>
                            </AccordionItem>
                        ))}
                    </div>
                </div>
            </section>

            <ConsultationCTA />
        </div>
    );
}
