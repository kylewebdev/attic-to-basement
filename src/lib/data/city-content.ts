/**
 * Hand-written copy for the /services/[city]/[service] pages.
 *
 * Every sale listed here is a real past listing, taken from the git history of
 * `sales.ts`. Do not add sales, neighborhoods, or client details that cannot be
 * traced to a real listing or confirmed with Cortnee.
 */

export interface PastSale {
    title: string;
    when: string;
    detail: string;
}

export interface CityContent {
    /** Slugs of nearby cities to link to, closest first. */
    nearby: string[];
    /** Date the copy was last revised (YYYY-MM-DD). Drives sitemap lastmod. */
    updatedAt: string;
    estateSales: {
        metaDescription: string;
        intro: string[];
        pastSales: PastSale[];
        local: string;
    };
    appraisals: {
        metaDescription: string;
        intro: string[];
        local: string;
    };
}

export const cityContent: Record<string, CityContent> = {
    sacramento: {
        nearby: ["west-sacramento", "rancho-cordova", "elk-grove", "citrus-heights"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales across Sacramento, from the Pocket and Natomas to East Sac and Tahoe Park. Setup, pricing, sale days, and cleanup. Call (916) 521-1077.",
            intro: [
                "Sacramento is home base for us, and it is where we work most. In 2026 we listed more than 50 sales here, in the Pocket, Natomas, East Sacramento, Tahoe Park, South Land Park, Rosemont, College Glen, Arden-Arcade, and Lemon Hill.",
                "Those homes had very little in common. One held mid-century furniture alongside Asian antiques. Another was mostly tools and computer equipment. Another had more than 70 years of lanterns, jewelry, and keepsakes. We plan each sale around what is actually in the house, so yours will not be priced or staged like the one before it.",
            ],
            pastSales: [
                {
                    title: "Mid Century Meets Ming Dynasty",
                    when: "May 2026",
                    detail: "Mid-century furniture, Asian antiques, and collectibles",
                },
                {
                    title: "Lladro, Crystal, Christmas and Much More",
                    when: "June 2026",
                    detail: "Lladro figurines, crystal, and Christmas decor",
                },
                {
                    title: "Eclectic Estate in Tahoe Park",
                    when: "November 2026",
                    detail: "Antiques and collectibles from a Tahoe Park home",
                },
                {
                    title: "Pocket Full of Treasure",
                    when: "November 2026",
                    detail: "One of several sales we held in the Pocket this year",
                },
            ],
            local: "An older street in East Sacramento and a newer subdivision in Natomas need different sale-day plans. When we visit, we look at parking, entrances, and how buyers will move through the rooms, and we talk through anything the neighbors should know. If you live out of town and are settling a Sacramento home from a distance, tell us on the first call so we can plan around it.",
        },
        appraisals: {
            metaDescription:
                "Personal property appraisals in Sacramento for antiques, art, jewelry, and household collections. On-site visits and written reports. Call (916) 521-1077.",
            intro: [
                "Sacramento homes hold a wide mix, and the valuable pieces are not always the obvious ones. In our 2026 sales here we handled Lladro figurines, uranium glass, vinyl records, Asian antiques, mid-century furniture, and vintage toys.",
                "We come to the home, look at the pieces in person, and tell you what they are likely to bring in today's market. That matters most before family members divide things up, or before anything is donated.",
            ],
            local: "An appraisal helps most when you are settling an estate, moving to a smaller place, or looking at an inherited collection you know little about. If the estate is in probate, ask your attorney which valuations the court needs before you schedule, and we will tell you plainly whether we are the right fit.",
        },
    },
    "citrus-heights": {
        nearby: ["roseville", "folsom", "rancho-cordova", "sacramento"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Citrus Heights for full households, workshops, and garages. We sort, price, run the sale, and clean up. Free visit: (916) 521-1077.",
            intro: [
                "Our Citrus Heights sales tend to run from the kitchen right out to the garage. We listed six here in 2026, and the titles tell the story: Kitchen to Workshop, Man Cave Mayhem, The Nesting Hen House, A Little of Everything.",
                "If you are looking at a packed garage and a kitchen that has not been sorted in decades, you do not need to clean it up before you call. Please leave it as it is. Sorting is our job, and useful things often get thrown out in a rush to tidy.",
            ],
            pastSales: [
                {
                    title: "Treasures From Around the Globe",
                    when: "March 2026",
                    detail: "Collectibles, antiques, and decor from around the world",
                },
                {
                    title: "Lifetime Estate Sale: Kitchen to Workshop",
                    when: "July 2026",
                    detail: "Tools, antiques, and a full household",
                },
                {
                    title: "Man Cave Mayhem: Movies, Tools and Audio",
                    when: "September 2026",
                    detail: "Movies, audio equipment, and workshop tools",
                },
            ],
            local: "Citrus Heights sits between Sacramento, Roseville, and Orangevale, so buyers can reach a sale here from several directions. We also work in the neighborhoods around it, with 2026 sales in Orangevale, Fair Oaks, Carmichael, and Antelope. If your family's home is just over the city line, the process is the same.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Citrus Heights for tools, collectibles, antiques, and household goods. Know what you have before you sell or donate. Call (916) 521-1077.",
            intro: [
                "Garages and workshops are easy to undervalue. Two of our Citrus Heights sales in 2026 were built around tools, and one also featured movies and audio equipment. These are the things families often plan to haul away without a second look.",
                "Before you do, let us walk through. We will point out what has resale value, what is better donated, and what a collector might want, in the house and in the garage.",
            ],
            local: "You do not need to make a list or pull things out of boxes before we come. Show us the rooms, sheds, and storage areas you want looked at, and tell us about any pieces with a family story. Receipts, original boxes, and paperwork help if you happen to have them.",
        },
    },
    "elk-grove": {
        nearby: ["sacramento", "rancho-cordova", "west-sacramento"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Elk Grove, from Old Town to rural acreage. We handle pricing, marketing, sale days, and cleanup. Free consultation: (916) 521-1077.",
            intro: [
                "Elk Grove is one of our busiest cities. We listed 11 sales here in 2026, including one in Old Town, a large estate out in rural Elk Grove, and a home packed with decades of belongings from one big family.",
                "The work changes with the property. A suburban home may come together quickly. A house with acreage, outbuildings, and a full garage takes longer to sort and needs more room for buyers. We will tell you which one we think yours is after we have walked it.",
            ],
            pastSales: [
                {
                    title: "A Glass Act",
                    when: "April 2026",
                    detail: "Art glass, teacups, and figurines",
                },
                {
                    title: "Old Town Treasures in Elk Grove",
                    when: "July 2026",
                    detail: "Mid-century furniture and antiques",
                },
                {
                    title: "Massive Estate in Rural Elk Grove",
                    when: "July 2026",
                    detail: "Antiques and collectibles from a large rural property",
                },
                {
                    title: "Old Souls and Timeless Treasures",
                    when: "December 2026",
                    detail: "Mid-century furniture, art, and glassware",
                },
            ],
            local: "For rural properties, we ask about gates, driveways, animals, and which buildings are part of the sale. For homes in Elk Grove's subdivisions, parking and neighbors come first. We also work farther south and east, with 2026 sales in Galt and Rancho Murieta.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Elk Grove for art glass, holiday collectibles, mid-century furniture, and more. We come to your home. Call (916) 521-1077.",
            intro: [
                "Collections come up again and again in Elk Grove. Our 2026 sales here included Jim Shore holiday pieces, art glass, teacups, figurines, and mid-century furniture. With a collection, small differences in maker, condition, and completeness can change the value a great deal.",
                "We look at the collection as a whole and at the individual pieces, then explain which ones should be priced on their own and which will do better sold together.",
            ],
            local: "If a parent collected for years, it can be hard to know whether you are looking at sentimental value, market value, or both. We respect both. Set aside anything the family wants to keep, or simply point it out when we arrive, and we will work around it.",
        },
    },
    "rancho-cordova": {
        nearby: ["folsom", "sacramento", "citrus-heights", "elk-grove"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Rancho Cordova and Gold River, from mid-century pieces to lifetime collections. Full setup through cleanup. Call (916) 521-1077.",
            intro: [
                "We listed five sales in Rancho Cordova in 2026, and two of them were in Gold River. They ranged from vintage and mid-century pieces to tools and electronics.",
                "One, in August, was a lifetime collection of coins, art, and holiday treasures. Collections like that need careful sorting before anyone starts writing price tags.",
            ],
            pastSales: [
                {
                    title: "Glamorous Gold River Sale",
                    when: "June 2026",
                    detail: "Home furnishings and decor",
                },
                {
                    title: "Tech, Tools and Treasures",
                    when: "June 2026",
                    detail: "Electronics, tools, and household finds",
                },
                {
                    title: "Lifetime Collection: Coins, Art and Holiday Treasures",
                    when: "August 2026",
                    detail: "Coins, art, and glassware",
                },
            ],
            local: "If your home is in a community with an association, check its rules on signs, parking, and visitors early, and share them with us. We can plan the sale around them. Small valuables such as coins and jewelry should be pointed out at the first visit so we can agree on how they will be handled before the doors open.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Rancho Cordova and Gold River for coins, art, mid-century furniture, and collections. On-site visits. Call (916) 521-1077.",
            intro: [
                "Coins, art, and mid-century furniture all came through our Rancho Cordova sales in 2026. They are also three of the easiest categories to misjudge from a quick online search, because asking prices are not the same as what buyers pay.",
                "We base our opinion on condition and on what similar pieces are actually selling for, and we explain how we got there. If something needs a specialist, we will say so.",
            ],
            local: "Please do not clean coins, polish metal, or refinish furniture before an appraisal. It is a kind instinct, but it can lower the value. Leave things as you found them, keep any paperwork with the item, and we will take it from there.",
        },
    },
    "west-sacramento": {
        nearby: ["sacramento", "elk-grove", "rancho-cordova"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in West Sacramento and nearby Yolo County. Sorting, pricing, sale days, and cleanup handled for you. Free visit: (916) 521-1077.",
            intro: [
                "West Sacramento is just across the river from the city, which makes it an easy trip for Sacramento buyers. We held two sales here in 2026. The first, in March, had model trains, crystal, holiday decor, clothing, and barware all under one roof.",
                "That mix is normal. Most homes are not one tidy collection. They are a hobby in the spare room, good dishes in a cabinet, and a closet nobody has opened in years. We go through all of it, room by room.",
            ],
            pastSales: [
                {
                    title: "Scent-sational Treasures",
                    when: "March 2026",
                    detail: "Trains, crystal, holiday decor, clothing, and barware",
                },
                {
                    title: "Home With Something for Everyone",
                    when: "September 2026",
                    detail: "Antiques, collectibles, and vintage pieces",
                },
            ],
            local: "West Sacramento is in Yolo County, not Sacramento County. If you are settling an estate, that can affect where court paperwork is filed, so mention it to your attorney. For the sale itself nothing changes. We also travel farther into Yolo County, with a 2026 sale in Winters.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in West Sacramento for model trains, crystal, antiques, and household collections. We visit you in Yolo County. Call (916) 521-1077.",
            intro: [
                "One West Sacramento home we worked in this year had model trains, crystal, and barware. Each of those has its own buyers and its own way of being valued. Trains depend on maker, scale, and whether the boxes survived. Crystal depends on pattern, maker, and chips you can feel but not always see.",
                "We go through pieces like these in person, because photos miss the details that decide the price.",
            ],
            local: "We come to you on the Yolo County side of the river, so there is no need to pack up fragile things and drive them across town. If you only have a few pieces, call and describe them first. We will tell you honestly whether a visit makes sense.",
        },
    },
    roseville: {
        nearby: ["rocklin", "citrus-heights", "lincoln", "folsom"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Roseville for downsizing and family estates. A dozen Roseville sales in 2026. Setup through cleanup. Call (916) 521-1077.",
            intro: [
                "Outside of Sacramento, we work in Roseville more than anywhere else. We listed a dozen sales here in 2026, from a time-capsule house in March to a crystal-filled holiday sale in December.",
                "One of them was for a family downsizing after 54 years. That kind of move is about far more than furniture. We give people time to decide what stays, and we do not start pricing until those decisions are made.",
            ],
            pastSales: [
                {
                    title: "54 Years, Same Family, Downsizing",
                    when: "May 2026",
                    detail: "Family heirlooms and vintage finds",
                },
                {
                    title: "Roseville Glitz and Glam",
                    when: "July 2026",
                    detail: "Jewelry, fashion, and home decor",
                },
                {
                    title: "A Blast From the Past",
                    when: "August 2026",
                    detail: "Toys, antiques, and collectibles",
                },
                {
                    title: "Glass and Class",
                    when: "November 2026",
                    detail: "Furniture, glassware, and home decor",
                },
            ],
            local: "Every Roseville sale needs a plan for parking and foot traffic, and we work that out when we visit. If you are moving to a smaller home or a senior community, tell us your move date first. We would rather build the schedule backward from that than rush you at the end.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Roseville for jewelry, vintage toys, glassware, art, and heirlooms. Clear answers before you sell or divide. Call (916) 521-1077.",
            intro: [
                "Our Roseville sales in 2026 included jewelry, vintage toys, art, glassware, and family heirlooms. They are the pieces siblings tend to ask about first, and the ones where a neutral opinion helps most.",
                "We can look at a single category or the whole house. Either way, you get a plain explanation of what each piece is, what condition it is in, and what it would reasonably sell for.",
            ],
            local: "If you are downsizing, an appraisal is most useful before you decide what to take with you. Sometimes a piece turns out to be worth less than everyone assumed, and that makes it easier to simply keep and enjoy. Sometimes the plain-looking one deserves a second look.",
        },
    },
    rocklin: {
        nearby: ["roseville", "lincoln", "auburn", "citrus-heights"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Rocklin for antiques, books, decor, and full households. We handle everything, start to finish. Free visit: (916) 521-1077.",
            intro: [
                "Our Rocklin sales have each had a personality. In 2026 we worked in a home full of antiques, one centered on books and religious items, and one known for its fashion and decor.",
                "We build the sale around that personality. A home library should be browsable, not stacked in boxes. Clothing should be hung so people can see it. Good presentation shows respect for the person who gathered these things, and it helps them sell.",
            ],
            pastSales: [
                {
                    title: "Old Rocklin Charm",
                    when: "April 2026",
                    detail: "Antiques, vintage pieces, and household goods",
                },
                {
                    title: "Faith, Books and Treasures",
                    when: "June 2026",
                    detail: "Books and religious items",
                },
                {
                    title: "Fashion Finds and Decor in Rocklin",
                    when: "October 2026",
                    detail: "Clothing, home decor, and antiques",
                },
            ],
            local: "Rocklin is close to several other places we work often, including Roseville, Lincoln, and Loomis, where we held two sales in late 2026. If a parent's home is in Rocklin and you live elsewhere in Placer County, we can meet you at the house and walk through it together.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Rocklin for books, religious items, antiques, and home decor. Respectful, in-home visits. Call (916) 521-1077.",
            intro: [
                "Books and religious items need a gentle hand. We sold both at a Rocklin home in June 2026, and we know they can be the hardest things for a family to put a number on.",
                "Most books have modest resale value, and a few have a great deal. We look at edition, condition, and subject, and we tell you which ones are worth pulling aside. For religious items, we are glad to talk about keeping, donating, or selling them, whichever feels right.",
            ],
            local: "Before we visit, check inside books, drawers, and coat pockets for letters, photographs, and documents. Families are often glad they did. If you have not had the chance, let us know, and we will set personal papers aside for you as we go.",
        },
    },
    lincoln: {
        nearby: ["rocklin", "roseville", "auburn"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Lincoln, including Sun City Lincoln Hills. Downsizing help from first visit to final cleanup. Call (916) 521-1077.",
            intro: [
                "An estate sale is not always about settling a loss. Sometimes it is about planning a move. We listed five sales here in 2026, including homes in Sun City and Lincoln Hills, with everything from mid-century furniture to cottage-style decor.",
                "When you are still living in the house, a sale feels different. You need a kitchen that works until you leave and a clear line between what is going and what is not. We plan for that from the first visit.",
            ],
            pastSales: [
                {
                    title: "Cottage-Core Estate Sale",
                    when: "May 2026",
                    detail: "Cottage decor and vintage finds",
                },
                {
                    title: "Sun City Lincoln Estate Sale",
                    when: "July 2026",
                    detail: "Mid-century furniture and home decor",
                },
                {
                    title: "Luxurious Lincoln Hills Estate",
                    when: "October 2026",
                    detail: "Antiques, collectibles, and vintage pieces",
                },
            ],
            local: "Active adult communities often have their own rules about estate sales, signs, and guest parking. Ask your association what it allows and send us what you learn. If a traditional open sale is not a good fit for your street, we will talk through the other options with you.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Lincoln and Lincoln Hills for downsizing, estates, and family planning. We come to your home. Call (916) 521-1077.",
            intro: [
                "Moving from a full house to a smaller one means a lot of decisions in a short time. An appraisal takes some of the guessing out of it. We have sold mid-century furniture, antiques, and cottage-style decor in Lincoln, and we can tell you which of your pieces are likely to find a buyer.",
                "It also helps with the conversation many families put off: who should have what. Knowing the values makes it easier to be fair.",
            ],
            local: "If the move is still months away, that is a good time to call. You can take the information, think it over, and decide later. Adult children are welcome to join the visit or listen in by phone, so everyone hears the same thing.",
        },
    },
    auburn: {
        nearby: ["rocklin", "lincoln", "placerville", "roseville"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Auburn and the foothills, including shops, barns, and warehouses. Sorted, priced, and sold for you. Call (916) 521-1077.",
            intro: [
                "Auburn jobs do not always stop at the front door. Of the five sales we listed here in 2026, one filled two warehouses and another cleared a consignment warehouse. A third had outdoor gear, Barbies, and cottage-style decor side by side.",
                "Larger foothill properties can hide a lot: a shop, a shed, a barn, a storage unit in town. Tell us about every space that needs attention, even the ones you are dreading. We would rather know at the start.",
            ],
            pastSales: [
                {
                    title: "Outdoorsman, Barbies, Collectibles and Cottage-Core",
                    when: "June 2026",
                    detail: "Outdoor gear, Barbies, and cottage-style decor",
                },
                {
                    title: "Two Warehouses, One Day",
                    when: "June 2026",
                    detail: "Vintage and antique pieces from two warehouses",
                },
                {
                    title: "Consignment Warehouse Clearance",
                    when: "November 2026",
                    detail: "Antiques, collectibles, and vintage pieces",
                },
            ],
            local: "Foothill weather and roads matter. Steep driveways, limited parking, and winter rain can all affect a sale date, and we plan with them in mind. We work throughout the area, and in 2026 that included a barn sale in Penryn and two sales in Loomis.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Auburn for antiques, outdoor gear, vintage dolls, and shop or barn contents. We come to the foothills. Call (916) 521-1077.",
            intro: [
                "In one Auburn sale we priced outdoor gear, Barbies, and cottage-style decor. In another we worked through two warehouses of vintage and antique pieces. Foothill properties reward patience, because good things turn up in odd places.",
                "We will walk the house, the shop, and the barn with you. We note what is worth selling individually, what belongs in a group, and what is past saving.",
            ],
            local: "If you own a small business, a shop, or a storage unit as part of the estate, mention it when you call. Inventory and tools are valued differently from household goods, and knowing the size of the job helps us set aside enough time for the visit.",
        },
    },
    folsom: {
        nearby: ["el-dorado-hills", "rancho-cordova", "citrus-heights", "roseville"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Folsom for furniture, fashion, art, and full households. We organize, price, sell, and clean up. Call (916) 521-1077.",
            intro: [
                "We held two sales in Folsom in 2026. One was built around furniture and fashion. The other, just before Christmas, offered art, books, glassware, and vintage collectibles.",
                "Good furniture and clothing sell best when people can picture them in their own homes. We stage rooms instead of lining things up on tables, take clear photos for the listings, and price each piece for the current market.",
            ],
            pastSales: [
                {
                    title: "Furniture, Fashion and Finds",
                    when: "September 2026",
                    detail: "Furniture, clothing, and antiques",
                },
                {
                    title: "A Little Bit of Yesterday",
                    when: "December 2026",
                    detail: "Art, books, glassware, and vintage collectibles",
                },
            ],
            local: "Many families call when a Folsom home is about to go on the market. If you are working with a real estate agent, put us in touch early. We can plan the sale and cleanup around photos, repairs, and the listing date, so the house is empty when it needs to be.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Folsom for furniture, art, books, glassware, and antiques. In-home visits with clear explanations. Call (916) 521-1077.",
            intro: [
                "Furniture is where expectations and prices most often part ways. A dining set that cost thousands may bring much less today, while a smaller vintage piece can surprise you. We sold furniture, art, books, and glassware in Folsom in 2026, and we will give you a realistic picture.",
                "We would rather you hear it from us at the kitchen table than find out on sale day.",
            ],
            local: "An appraisal can also help you choose between selling, donating, and shipping something to family. Moving a large piece across the country may cost more than it is worth, and that is good to know first. Bring us your questions, including the ones that feel small.",
        },
    },
    placerville: {
        nearby: ["el-dorado-hills", "auburn", "folsom"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in Placerville for homes, barns, vehicles, and equipment. We handle rural properties start to finish. Call (916) 521-1077.",
            intro: [
                "In Placerville, the biggest items are often outside. Both of our 2026 sales here featured vehicles and equipment, and one was made up of classic barn finds.",
                "Selling a tractor or an old truck is not like selling a china cabinet. Buyers want to look closely, ask questions, and arrange a way to haul it home. We plan the sale to allow for that, along with everything inside the house.",
            ],
            pastSales: [
                {
                    title: "Pickin' in Placerville",
                    when: "March 2026",
                    detail: "Vehicles, equipment, outdoor items, and household goods",
                },
                {
                    title: "Classic Barn Finds",
                    when: "May 2026",
                    detail: "Vehicles and equipment",
                },
            ],
            local: "Before our visit, it helps to gather titles and keys for any vehicles or trailers. If you cannot find them, do not worry, just tell us. Let us know about the road in, too, including whether a truck and trailer can turn around. We also work nearby, with 2026 sales in Rescue and Cameron Park.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in Placerville for barn finds, equipment, tools, and antiques. We visit rural El Dorado County homes. Call (916) 521-1077.",
            intro: [
                "Rust does not always mean worthless. Our Placerville sales in 2026 included vehicles, equipment, and barn finds, and pieces like those can appeal to restorers, collectors, and people who simply need a working tool.",
                "We look at what is there, what condition it is in, and who would realistically buy it. For vehicles or machinery that need a specialist's opinion, we will tell you that instead of guessing.",
            ],
            local: "Please hold off on calling a hauler until someone has looked through the barn and sheds. Old signs, hand tools, and parts are easily mistaken for scrap. Wear on a tool, original paint, and a maker's mark are all worth seeing before anything leaves the property.",
        },
    },
    "el-dorado-hills": {
        nearby: ["folsom", "placerville", "rancho-cordova"],
        updatedAt: "2026-12-21",
        estateSales: {
            metaDescription:
                "Estate sales in El Dorado Hills, including appointment-only sales. Discreet, organized, and full service. Call (916) 521-1077.",
            intro: [
                "Not every home suits an open door. In November 2026 we ran a small, appointment-only sale in El Dorado Hills. It is a good option when the street is quiet, parking is tight, or the family wants more privacy.",
                "We listed four sales in El Dorado Hills in 2026, and others were full estate sales with furnishings, decor, and household goods. We will recommend the format that fits your home and explain why.",
            ],
            pastSales: [
                {
                    title: "The Great El Dorado Hills Estate",
                    when: "April 2026",
                    detail: "Estate furnishings, household goods, and decor",
                },
                {
                    title: "El Dorado Estate Sale",
                    when: "June 2026",
                    detail: "Furniture, home decor, and collectibles",
                },
                {
                    title: "Small Sale by Appointment",
                    when: "November 2026",
                    detail: "Antiques and collectibles, by appointment only",
                },
            ],
            local: "If your home is behind a gate, tell us at the first visit. Buyer access, signs, and guest parking all need to be worked out with the community before a date is set. El Dorado Hills is also in a different county from neighboring Folsom, which is worth remembering if you are handling estate paperwork.",
        },
        appraisals: {
            metaDescription:
                "Appraisals in El Dorado Hills for furnishings, decor, antiques, and collections. Private in-home visits. Call (916) 521-1077.",
            intro: [
                "A large home can hold a lot of furnishings, and it is hard to know which pieces matter. Our El Dorado Hills sales in 2026 included furniture, decor, antiques, and collectibles, and we can help you separate the pieces with strong resale value from those that are simply nice to own.",
                "Our visits are private. What we see and what we discuss stay between us.",
            ],
            local: "An appraisal is also a good way to decide whether you need a sale at all. If only a handful of pieces have real value, a small appointment-only sale or a buyout may make more sense than opening the whole house. We will walk you through what each would look like.",
        },
    },
};

export function getCityContent(slug: string): CityContent {
    const content = cityContent[slug];
    if (!content) throw new Error(`Missing city-content.ts entry for "${slug}"`);
    return content;
}
