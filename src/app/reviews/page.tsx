import ReviewsContent from "./ReviewsContent";
import { getEstateSalesOrgReviews } from "@/lib/estate-sales-org-reviews";
import { isGoogleReviewsEnabled } from "@/lib/google-reviews";

export default async function ReviewsPage() {
    return (
        <ReviewsContent
            reviews={await getEstateSalesOrgReviews()}
            showGoogleReviews={isGoogleReviewsEnabled()}
        />
    );
}
