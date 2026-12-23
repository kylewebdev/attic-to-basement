import { getPageMetadata } from "@/lib/metadata";
import JsonLd from "@/components/seo/JsonLd";
import { getServiceSchema, getBreadcrumbSchema, getFAQSchema } from "@/lib/schema";
import { cleanoutFaq } from "@/lib/data/cleanouts";

export const metadata = getPageMetadata("estateCleanouts");

export default function EstateCleanoutsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <JsonLd
                data={getServiceSchema({
                    name: "Estate Cleanouts",
                    description:
                        "Estate and house cleanouts across Greater Sacramento and the foothills, with donations coordinated to the nonprofit of your choice.",
                    path: "/estate-cleanouts",
                })}
            />
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Estate Cleanouts", path: "/estate-cleanouts" },
                ])}
            />
            <JsonLd data={getFAQSchema(cleanoutFaq)} />
            {children}
        </>
    );
}
