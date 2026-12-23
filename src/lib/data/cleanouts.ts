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
        answer: "No. We do cleanouts on their own as well as after an estate sale. If we see enough in the home to make a sale worthwhile, we will tell you at the consultation, and the choice is yours.",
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
        answer: "It depends on the size of the property and how much is in it, so we look before we talk numbers. The consultation is free, and there is no obligation.",
    },
    {
        question: "How long does a cleanout take?",
        answer: "That also depends on the property. If you have a closing date, a lease ending, or another deadline, tell us when you call so we can talk through what is realistic.",
    },
    {
        question: "Are you insured and bonded?",
        answer: "Yes. We are fully insured, bonded, and BBB accredited.",
    },
];
