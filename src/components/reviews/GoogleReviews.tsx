"use client";

import { useEffect, useRef, useState } from "react";
import { capture } from "@/lib/analytics";
import { googleProfileUrl, type GoogleReview, type GoogleReviewsData } from "@/lib/google-reviews";
import StarRating from "@/components/ui/StarRating";

// One request per visit, shared between pages. Each one counts toward Google's
// monthly free allowance.
let request: Promise<GoogleReviewsData> | null = null;

function loadReviews(): Promise<GoogleReviewsData> {
    request ??= fetch("/api/google-reviews")
        .then((response) => {
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return response.json() as Promise<GoogleReviewsData>;
        })
        .catch((error) => {
            request = null;
            throw error;
        });
    return request;
}

interface GoogleReviewsProps {
    /** Where the panel is shown, for analytics. */
    location: string;
    /** Compact: one row of up to three equal-height cards, rated 4 or 5 stars, with shortened text. */
    compact?: boolean;
}

export default function GoogleReviews({ location, compact = false }: GoogleReviewsProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const [data, setData] = useState<GoogleReviewsData | null>(null);
    const [failed, setFailed] = useState(false);

    // Load only when the panel is close to the screen
    useEffect(() => {
        const panel = panelRef.current;
        if (!panel) return;
        let active = true;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                loadReviews().then(
                    (result) => active && setData(result),
                    () => active && setFailed(true),
                );
            },
            { rootMargin: "600px" },
        );
        observer.observe(panel);

        return () => {
            active = false;
            observer.disconnect();
        };
    }, []);

    const profileUrl = data?.profileUrl ?? googleProfileUrl;
    const trackClick = () =>
        capture("external_review_platform_clicked", {
            platform: "Google",
            location,
            url: profileUrl,
        });

    const reviews = compact
        ? data?.reviews.filter(({ rating }) => rating >= 4).slice(0, 3)
        : data?.reviews;

    return (
        <div
            ref={panelRef}
            aria-busy={!data && !failed}
            className="rounded-2xl border border-border-muted bg-bg-primary p-5 md:p-6"
        >
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 mb-5">
                {/* Height covers the rating line, so it doesn't push the cards down when it loads */}
                <div className="min-h-14">
                    <GoogleMapsLabel />
                    {data && (
                        <p className="flex flex-wrap items-center gap-x-3 text-text-secondary text-sm">
                            <span className="font-serif text-2xl font-bold text-text-heading">
                                {data.rating.toFixed(1)}
                            </span>
                            <StarRating rating={data.rating} />
                            <span>{data.reviewCount} reviews</span>
                        </p>
                    )}
                </div>
                <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={trackClick}
                    className="inline-flex items-center min-h-11 w-full sm:w-auto text-sm font-semibold text-sage-300 hover:text-sage-400 underline underline-offset-2 transition-colors"
                >
                    Read all our Google reviews
                </a>
            </div>

            {failed ? (
                <p className={`flex items-center justify-center text-center text-text-secondary ${compact ? "h-72" : "py-8"}`}>
                    Our Google reviews didn&rsquo;t load. You can read them on Google Maps with the link above.
                </p>
            ) : compact ? (
                // Fixed card height, so nothing below moves when the reviews arrive
                <ul
                    tabIndex={0}
                    aria-label="Google reviews"
                    className="flex gap-4 overflow-x-auto snap-x snap-mandatory md:grid md:grid-cols-3 md:overflow-visible"
                >
                    {(reviews ?? [null, null, null]).map((review, i) => (
                        <li key={review?.id ?? i} className="h-72 w-[85%] shrink-0 snap-start md:w-auto">
                            {review ? <ReviewCard review={review} compact /> : <Placeholder />}
                        </li>
                    ))}
                </ul>
            ) : (
                <ul className="columns-1 md:columns-2 gap-6">
                    {(reviews ?? [null, null, null, null]).map((review, i) => (
                        <li key={review?.id ?? i} className="break-inside-avoid mb-6">
                            {review ? <ReviewCard review={review} /> : <div className="h-56"><Placeholder /></div>}
                        </li>
                    ))}
                </ul>
            )}

            <p className="mt-4 text-xs text-text-muted">
                {/* Google requires a clear notice of how reviews are ordered and filtered */}
                {compact
                    ? "Showing only 4 and 5 star reviews, in Google’s order of relevance. The rating above counts every review."
                    : "Reviews in Google’s order of relevance, not filtered by rating."}{" "}
                Google doesn&rsquo;t verify reviews, but removes fake content when it finds it.
            </p>
        </div>
    );
}

function ReviewCard({ review, compact }: { review: GoogleReview; compact?: boolean }) {
    return (
        <article className="flex h-full flex-col rounded-xl bg-bg-card border border-border-default p-5">
            <header className="flex items-center gap-3 mb-3">
                {review.authorPhotoUrl && (
                    // Google's policies don't allow storing the photo, which next/image would do
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={review.authorPhotoUrl}
                        alt=""
                        width={40}
                        height={40}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="size-10 shrink-0 rounded-full"
                    />
                )}
                <div className="min-w-0 text-sm">
                    <p className="truncate font-semibold text-text-heading">
                        {review.authorUrl ? (
                            <a
                                href={review.authorUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline underline-offset-2"
                            >
                                {review.author}
                            </a>
                        ) : (
                            review.author
                        )}
                    </p>
                    <p className="flex flex-wrap items-center gap-x-2 text-text-secondary">
                        <StarRating rating={review.rating} />
                        {review.relativeTime}
                    </p>
                </div>
            </header>
            {review.text && (
                <p
                    className={`text-text-body leading-relaxed whitespace-pre-line ${
                        compact ? "line-clamp-5" : ""
                    }`}
                >
                    {review.text}
                </p>
            )}
            <a
                href={review.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Read ${review.author}'s review on Google Maps`}
                className="mt-auto pt-3 text-sm text-sage-300 hover:text-sage-400 underline underline-offset-2 transition-colors"
            >
                Read on Google Maps
            </a>
        </article>
    );
}

function Placeholder() {
    return (
        <div
            aria-hidden="true"
            className="h-full rounded-xl bg-bg-card border border-border-default motion-safe:animate-pulse"
        />
    );
}

/** Text attribution, in the font, size, and colors Google's policies require. */
function GoogleMapsLabel() {
    return (
        <p
            translate="no"
            className="whitespace-nowrap text-sm font-normal text-[#1F1F1F] dark:text-white"
            style={{ fontFamily: "Roboto, sans-serif" }}
        >
            Google Maps
        </p>
    );
}
