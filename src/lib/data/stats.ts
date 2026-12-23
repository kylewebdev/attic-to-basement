export interface Stat {
    value: number;
    suffix: string;
    label: string;
    isBadge?: boolean;
    decimals?: number;
    href?: string;
}

// The Yelp figures are typed in by hand: Yelp's API is paid only. Recheck them now and then.
export const stats: Stat[] = [
    { value: 20, suffix: "+", label: "Years Combined Experience" },
    { value: 4.5, suffix: "", label: "Star Average on Yelp", decimals: 1, href: "https://www.yelp.com/biz/attic-to-basement-estate-liquidators-sacramento" },
    { value: 49, suffix: "+", label: "Reviews on Yelp", href: "https://www.yelp.com/biz/attic-to-basement-estate-liquidators-sacramento" },
    { value: 0, suffix: "", label: "BBB Accredited", isBadge: true, href: "https://www.bbb.org/us/ca/sacramento/profile/estate-liquidators/attic-to-basement-estate-liquidators-1156-90098497" },
];
