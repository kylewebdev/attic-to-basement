import { getPageMetadata } from "@/lib/metadata";
import ScrollStory from "@/components/sections/ScrollStory";
import Hook from "@/components/sections/Hook";
import Tension from "@/components/sections/Tension";
import Turn from "@/components/sections/Turn";
import Process from "@/components/sections/Process";
import ServiceArea from "@/components/sections/ServiceArea";
import SocialProof from "@/components/sections/SocialProof";
import TheAsk from "@/components/sections/TheAsk";
import { getEstateSalesOrgReviews, pickHomepageReviews } from "@/lib/estate-sales-org-reviews";
import { isGoogleReviewsEnabled } from "@/lib/google-reviews";

export const metadata = getPageMetadata("home");

export default async function HomePage() {
    const showGoogleReviews = isGoogleReviewsEnabled();
    const reviews = pickHomepageReviews(
        await getEstateSalesOrgReviews(),
        showGoogleReviews ? 2 : 4,
    );

    return (
        <ScrollStory>
            <Hook />
            <Tension />
            <Turn />
            <Process />
            <ServiceArea />
            <SocialProof reviews={reviews} showGoogleReviews={showGoogleReviews} />
            <TheAsk />
        </ScrollStory>
    );
}
