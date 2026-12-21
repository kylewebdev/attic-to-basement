import { Libre_Baskerville, Nunito_Sans } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ThemeScript from "@/components/layout/ThemeScript";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import { getAnnouncementContent } from "@/lib/data/announcement";
import JsonLd from "@/components/seo/JsonLd";
import { getLocalBusinessSchema } from "@/lib/schema";
import { SpeedInsights } from "@vercel/speed-insights/next";
import GoogleTag from "@/components/analytics/GoogleTag";
import type { Metadata } from "next";
import { siteUrl } from "@/lib/site";

const libreBaskerville = Libre_Baskerville({
    subsets: ["latin"],
    weight: ["400", "700"],
    variable: "--font-libre-baskerville",
    display: "swap",
});

const nunitoSans = Nunito_Sans({
    subsets: ["latin"],
    variable: "--font-nunito-sans",
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "ABE Liquidators | Estate Sales & Liquidation Services",
        template: "%s",
    },
    description:
        "Full-service estate sales, buyouts, cleanouts, and appraisals across Northern California.",
    metadataBase: new URL(siteUrl),
    icons: {
        icon: [
            { url: "/favicon.ico", sizes: "48x48" },
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        ],
        apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const hasAnnouncement = getAnnouncementContent() !== null;

    return (
        <html
            lang="en"
            className={`${libreBaskerville.variable} ${nunitoSans.variable}`}
            suppressHydrationWarning
        >
            <head>
                <ThemeScript />
            </head>
            <body>
                <ThemeProvider>
                    <JsonLd data={getLocalBusinessSchema()} />
                    <SmoothScroll>
                        <a
                            href="#main-content"
                            className="sr-only focus:not-sr-only focus:fixed focus:top-14 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-sage-500 focus:text-white focus:font-semibold"
                        >
                            Skip to main content
                        </a>
                        <AnnouncementBar />
                        <Header hasAnnouncement={hasAnnouncement} />
                        <main id="main-content">{children}</main>
                        <Footer />
                    </SmoothScroll>
                </ThemeProvider>
                <SpeedInsights />
                <GoogleTag />
            </body>
        </html>
    );
}
