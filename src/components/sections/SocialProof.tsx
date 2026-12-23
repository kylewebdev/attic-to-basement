"use client";

import { useRef } from "react";
import { capture } from "@/lib/analytics";
import { useGSAP } from "@/lib/gsap";
import { useScrollStory, getSectionPosition } from "./ScrollStory";
import TestimonialCard from "@/components/ui/TestimonialCard";
import Button from "@/components/ui/Button";
import GoogleReviews from "@/components/reviews/GoogleReviews";
import type { ClientReview } from "@/lib/estate-sales-org-reviews";
import { stats } from "@/lib/data/stats";

interface SocialProofProps {
  reviews: ClientReview[];
  showGoogleReviews: boolean;
}

function formatStat(value: number, decimals = 0) {
  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();
}

export default function SocialProof({ reviews, showGoogleReviews }: SocialProofProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { registerSection } = useScrollStory();
  const { start, duration } = getSectionPosition(5);

  useGSAP(() => {
    registerSection(start, duration, (tl, s, d) => {
      if (!sectionRef.current) return;

      const headline = sectionRef.current.querySelector(
        "[data-social-headline]"
      );
      const cards = sectionRef.current.querySelectorAll("[data-social-card]");
      const statEls = sectionRef.current.querySelectorAll("[data-social-stat]");
      const statNumbers = sectionRef.current.querySelectorAll(
        "[data-stat-number]"
      );
      const footer = sectionRef.current.querySelector("[data-social-footer]");

      if (headline) {
        tl.fromTo(
          headline,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: d * 0.15, ease: "power2.out" },
          s
        );
      }

      cards.forEach((card, i) => {
        tl.fromTo(
          card,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: d * 0.08, ease: "power2.out" },
          s + d * (0.15 + i * 0.08)
        );
      });

      statEls.forEach((stat, i) => {
        tl.fromTo(
          stat,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: d * 0.06, ease: "power2.out" },
          s + d * (0.55 + i * 0.05)
        );
      });

      // Final values are rendered by default; only the desktop scrub counts up from 0
      statNumbers.forEach((el) => {
        const target = parseFloat(el.getAttribute("data-target") || "0");
        const decimals = parseInt(el.getAttribute("data-decimals") || "0");
        if (target > 0) {
          const proxy = { val: 0 };
          el.textContent = formatStat(0, decimals);
          tl.to(
            proxy,
            {
              val: target,
              duration: d * 0.2,
              ease: "none",
              onUpdate: () => {
                el.textContent = formatStat(proxy.val, decimals);
              },
            },
            s + d * 0.55
          );
        }
      });

      // Animate BBB badge
      const badge = sectionRef.current.querySelector("[data-stat-badge]");
      if (badge) {
        tl.fromTo(
          badge,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: d * 0.12, ease: "back.out(1.7)" },
          s + d * 0.6
        );
      }

      if (footer) {
        tl.fromTo(
          footer,
          { opacity: 0 },
          { opacity: 1, duration: d * 0.15 },
          s + d * 0.8
        );
      }
    });
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      data-scroll-section
      aria-label="Client testimonials"
      className="min-h-0 sm:min-h-[200vh] bg-bg-alt relative"
    >
      <div className="sm:sticky sm:top-0 sm:min-h-screen flex items-center py-20">
      <div className="w-full min-w-0 max-w-5xl mx-auto px-4">
        <h2
          data-social-headline
          data-animate
          className="font-serif text-3xl md:text-4xl text-text-heading text-center mb-12"
        >
          Do not take our word for it.
        </h2>

        {showGoogleReviews && (
          <div data-social-card data-animate className="mb-6">
            <GoogleReviews location="home_social_proof" compact />
          </div>
        )}

        {/* EstateSales.org reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {reviews.map((review) => (
            <div key={review.name} data-social-card data-animate>
              <TestimonialCard
                quote={review.quote}
                name={review.name}
                source="EstateSales.org"
                clamp
              />
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 border-y border-sage-200">
          {stats.map((stat, i) => {
            const content = (
              <>
                {stat.isBadge ? (
                  <div
                    data-stat-badge
                    className="inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-sage-500 text-white text-lg md:text-xl font-bold mx-auto"
                  >
                    A+
                  </div>
                ) : (
                  <div className="text-2xl md:text-3xl font-serif text-sage-300 font-bold">
                    <span
                      data-stat-number
                      data-target={stat.value}
                      data-decimals={stat.decimals || 0}
                    >
                      {formatStat(Number(stat.value), stat.decimals)}
                    </span>
                    {stat.suffix}
                  </div>
                )}
                <p className="mt-1 text-sm text-text-secondary">{stat.label}</p>
              </>
            );

            return stat.href ? (
              <a
                key={i}
                href={stat.href}
                target="_blank"
                rel="noopener noreferrer"
                data-social-stat
                data-animate
                className="text-center hover:opacity-80 transition-opacity"
                onClick={() =>
                  capture("external_review_platform_clicked", {
                    platform: stat.label,
                    location: "home_social_proof",
                    url: stat.href,
                  })
                }
              >
                {content}
              </a>
            ) : (
              <div
                key={i}
                data-social-stat
                data-animate
                className="text-center"
              >
                {content}
              </div>
            );
          })}
        </div>

        {/* Footer links */}
        <div
          data-social-footer
          data-animate
          className="mt-10 text-center"
        >
          <Button href="/reviews" variant="secondary">
            See All Reviews
          </Button>
        </div>
      </div>
      </div>
    </section>
  );
}
