export default function StarRating({ rating }: { rating: number }) {
    return (
        <span className="inline-flex gap-1" role="img" aria-label={`${rating} out of 5 stars`}>
            {Array.from({ length: 5 }, (_, i) => (
                <span
                    key={i}
                    className={i < Math.round(rating) ? "text-gold-400" : "text-border-muted"}
                    aria-hidden="true"
                >
                    ★
                </span>
            ))}
        </span>
    );
}
