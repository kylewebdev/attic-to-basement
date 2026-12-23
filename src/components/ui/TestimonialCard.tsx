interface TestimonialCardProps {
    quote: string;
    name: string;
    source: string;
    /** Shorten long quotes; the full text is on the reviews page. */
    clamp?: boolean;
}

export default function TestimonialCard({ quote, name, source, clamp }: TestimonialCardProps) {
    return (
        <blockquote className="rounded-xl bg-bg-card border border-border-default p-6">
            <p
                className={`text-text-body leading-relaxed italic mb-4 whitespace-pre-line ${
                    clamp ? "line-clamp-5" : ""
                }`}
            >
                &ldquo;{quote}&rdquo;
            </p>
            <footer className="text-sm text-text-secondary">
                <cite className="not-italic font-semibold text-text-heading">{name}</cite>
                {" — "}
                {source}
            </footer>
        </blockquote>
    );
}
