/**
 * Copy for /estate-cleanouts. Keep to services confirmed elsewhere on the site
 * or by Cortnee: no prices, turnaround times, or past jobs we cannot trace.
 */

/** Cities where people already find us through cleanout searches. */
export const cleanoutCities = [
    "Sacramento",
    "Auburn",
    "Roseville",
    "Rocklin",
    "Lincoln",
    "Loomis",
    "Granite Bay",
    "Folsom",
];

/** Rendered on the page and in the FAQ structured data, so the two always match. */
export const cleanoutFaq: { question: string; answer: string }[] = [
    {
        question: "Do I need to have an estate sale first?",
        answer: "Not always. Most of our cleanouts go along with an estate sale, but we also take on some by themselves. Tell us about the property and we will let you know. If we see enough in the home to make a sale worthwhile, we will say so, and the choice is yours.",
    },
    {
        question: "Should I sort or throw things away before you come?",
        answer: "Please don't throw anything away. Things that look like clutter sometimes sell or can be donated. Take what you want to keep, and leave the rest where it is.",
    },
    {
        question: "What happens to everything you take out?",
        answer: "Donations come first. We coordinate with the nonprofit of your choice and do our best to place items with people who will use them. What can't be donated is loaded on a truck and taken to a refuse station.",
    },
    {
        question: "How much does an estate cleanout cost?",
        answer: "It depends on the size of the property, how much is in it, and the condition it is in, so we look first and agree on the price with you before any work starts. The consultation is free, and there is no obligation.",
    },
    {
        question: "How long does a cleanout take?",
        answer: "Typically about a day, depending on the house. A larger or fuller home can take longer. If you have a closing date, a lease ending, or another deadline, tell us when you call so we can talk through what is realistic.",
    },
    {
        question: "Can you help with a hoarding situation, or with paint and chemicals?",
        answer: "Often, yes. We have cleared hoarding situations before, and we don't judge. Tell us up front about the condition of the home and about any paint or chemicals, so we can plan for them and include them in the price.",
    },
    {
        question: "Do you clear garages, sheds, and yards?",
        answer: "Yes, when they are part of a property where we are also handling an estate sale. We don't usually take on a garage, shed, or yard by itself.",
    },
    {
        question: "Are you insured and bonded?",
        answer: "Yes. We are fully insured, bonded, and BBB accredited.",
    },
];
