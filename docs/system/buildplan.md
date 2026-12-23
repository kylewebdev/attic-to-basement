# Implementation plan

## Domain migration — October 28, 2026

- [x] Replace duplicated production SEO origins with `src/lib/site.ts` (`https://attictobasement.com`).
- [x] Apply the origin to canonical tags, Open Graph, structured data, metadata base, sitemap, and robots.txt.
- [x] Audit all 36 live sitemap paths, internal page links, and 64 protocol/host/path samples; record redirect defects.
- [x] Complete production-build, lint, and generated-output validation (36 sitemap URLs/canonicals/Open Graph URLs).
- [x] Publish the code fix (`c6c9e84`, pushed to `main`).
- [x] Verify corrected metadata, sitemap, and robots on production after deployment (all 36 URLs return 200 with new-domain canonicals/Open Graph URLs).
- [x] Vercel www redirects are now permanent (308) on both domains (homepage and `/contact` sampled December 21, 2026). Old HTTP URLs still take two hops.
- [x] Search Console Change of Address active for old apex and www; corrected sitemap submitted (verified December 21, 2026).
- [x] Link to the 24 city/service pages from the main site; 16 are discovered but not crawled, and no main page links to them.
- [ ] Cortnee: confirm priority services and authoritative public profiles; update their website links.
- [ ] Record indexing and combined old/new Search Console clicks and impressions once data is available.

Evidence, acceptance criteria, and account handoff: [domain migration runbook](runbooks/domain-migration.md).

## SEO fixes — December 21, 2026 (merged to `main`)

- [x] Unique copy for all 24 city pages in `src/lib/data/city-content.ts`, based on real 2026 listings.
- [x] City links on `/estate-sales`, `/estate-liquidation`, and `/appraisals`; nearby-city links on every city page.
- [x] Shorter titles using "A2B Liquidators" as the short brand (replaces "ABE Liquidators").
- [x] Sales expire at 5 PM Pacific instead of 5 PM server time; `/estate-sales` revalidates hourly.
- [x] Business schema: photo, corrected EstateSales.net profile, BBB profile, short brand name.
- [x] Sitemap: real dates only, articles removed (33 URLs).
- [x] Resource articles removed. `/resources` (partners) stays noindex.
- [ ] Cortnee: review the city page copy.
- [ ] Publish, then request indexing for the eight appraisals pages not yet requested.
- [ ] Later: consider merging the city appraisals pages into `/appraisals`.

## Analytics fixes — December 21, 2026

- [x] Custom events go to Google Analytics only; they were also firing the Google Ads phone conversion.
- [x] City/service pages send `phone_number_clicked` instead of `service_area_phone_clicked`.
- [x] GA4: `phone_number_clicked` is a key event; event data retention raised to 14 months.
- [ ] GA4: remove the `generate_lead` rule (fires on every `/contact` page view) once confirmed that Google Ads does not import it.
- [ ] GA4: add office and home IPs to the internal traffic rule, then activate the filter.

## Security and privacy maintenance — December 22, 2026

- [x] Update Next.js from 16.1.6 to 16.5.3 to pick up published security fixes.
- [x] Remove the unused `@sentry/nextjs` dependency (nothing in the code imported it).
- [x] Remove Basecamp from the privacy page; consultation leads go to Formspree only.

## Service areas instead of an address — December 2026

- [x] Footer: remove the Auburn map and the Sacramento address; show service areas and one Google link.
- [x] Contact page and business schema: service areas instead of Sacramento 95821.
- [x] Privacy page: remove the Google Maps entry, since no map is embedded.
- [ ] Killah and Cortnee: consolidate to one Google Business Profile with a hidden address, then confirm the footer and schema link to the profile that is kept.

## Cleanouts page — December 2026

- [x] Add `/estate-cleanouts` (copy in `src/lib/data/cleanouts.ts`), linked from the menus, footer, sitemap, city pages, Estate Sales, and Estate Liquidation.
- [x] Point cleanout searches at the new page: drop "cleanouts" from the Estate Liquidation title, description, and keywords.
- [x] Add timing, hoarding, chemicals, and garage details from Killah (December 23, 2026).
- [ ] Cortnee: review the cleanout copy.
- [x] After it is live, request indexing in Search Console (requested December 23, 2026).
- [ ] Later: city versions, only where there are real local cleanout jobs to describe.

## Live reviews — December 2026

- [x] Replace the 11 typed-in quotes, which could not be matched to any review site, with reviews read from their source.
- [x] Google: `/api/google-reviews` fetches the rating and up to five reviews live from the Places API and shows them in the site's own cards. Google doesn't allow storing them, so they load when the panel nears the screen. The profile is set in `src/lib/google-reviews.ts`.
- [x] EstateSales.org: reviews refresh daily from the company's profile, with a saved copy in `src/lib/data/estate-sales-org-reviews.json` if the page can't be read.
- [x] Remove the review category filter, since live reviews have no categories.
- [x] Killah: `GOOGLE_PLACES_API_KEY` added in Vercel for Preview and Production (December 23, 2026). The panel is hidden wherever the key is missing.
- [x] Homepage panel shows only 4 and 5 star reviews and says so; `/reviews` shows all that Google returns.
- [x] Yelp is link-only: its API is paid and returns three short excerpts.
- [ ] Later: Google Business Profile API, which can return every review, once Killah has manager access.
