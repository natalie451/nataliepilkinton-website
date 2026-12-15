export type NavChild = {
  label: string;
  href: string;
  /** Shown once above the first link in this group. */
  group?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
  /** When true, the menu does not add an "Overview" link to href. */
  hideOverview?: boolean;
  /** Open the desktop dropdown from the item's right edge. */
  alignMenu?: "end";
};

const northHouston = "North Houston";
const northwest = "Northwest";
const westKaty = "West/Katy";
const fortBend = "Southwest/Fort Bend";
const southBrazoria = "South/Brazoria";
const bayArea = "Bay Area/Galveston";
const eastHouston = "East";

export const primaryNav: NavItem[] = [
  {
    label: "Buy",
    href: "/buyers",
    children: [
      { label: "Search Homes", href: "/listings" },
      { label: "Free Home List", href: "/buyers/free-home-list" },
      { label: "First-Time Buyers", href: "/buyers/first-time-buyers" },
      { label: "Financing", href: "/buyers/financing" },
      { label: "Credit", href: "/buyers/credit" },
      { label: "Home Buying Process", href: "/buyers/process" },
      { label: "Buyer FAQ", href: "/buyers/faq" },
      { label: "Buyer Resources", href: "/buyers/resources" },
    ],
  },
  {
    label: "Sell",
    href: "/sellers",
    children: [
      { label: "Free Home Value", href: "/sellers/home-value" },
      { label: "Selling Process", href: "/sellers/process" },
      { label: "Marketing", href: "/sellers/marketing" },
      { label: "Pricing", href: "/sellers/pricing" },
      { label: "Staging", href: "/sellers/staging" },
      { label: "Seller FAQ", href: "/sellers/faq" },
    ],
  },
  {
    label: "New Construction",
    href: "/new-homes",
    children: [
      { label: "Buying Guide", href: "/buyers/new-construction" },
      { label: "Gardenlight City Place", href: "/new-homes/spring/gardenlight-city-place" },
      { label: "All builders", href: "/new-homes/builders", group: "Builders" },
      { label: "Toll Brothers", href: "/new-homes/builders/toll-brothers", group: "Builders" },
      { label: "Perry Homes", href: "/new-homes/builders/perry-homes", group: "Builders" },
      { label: "Conroe", href: "/new-homes/conroe", group: northHouston },
      { label: "Montgomery", href: "/new-homes/montgomery", group: northHouston },
      { label: "Willis", href: "/new-homes/willis", group: northHouston },
      { label: "Spring", href: "/new-homes/spring", group: northHouston },
      { label: "Huntsville", href: "/new-homes/huntsville", group: northHouston },
      { label: "Porter", href: "/new-homes/porter", group: northHouston },
      { label: "Splendora", href: "/new-homes/splendora", group: northHouston },
      { label: "New Caney", href: "/new-homes/new-caney", group: northHouston },
      { label: "Humble", href: "/new-homes/humble", group: northHouston },
      { label: "Tomball", href: "/new-homes/tomball", group: northwest },
      { label: "Cypress", href: "/new-homes/cypress", group: northwest },
      { label: "Magnolia", href: "/new-homes/magnolia", group: northwest },
      { label: "Waller", href: "/new-homes/waller", group: northwest },
      { label: "Katy", href: "/new-homes/katy", group: westKaty },
      { label: "Fulshear", href: "/new-homes/fulshear", group: westKaty },
      { label: "Sugar Land", href: "/new-homes/sugar-land", group: fortBend },
      { label: "Missouri City", href: "/new-homes/missouri-city", group: fortBend },
      { label: "Richmond", href: "/new-homes/richmond", group: fortBend },
      { label: "Rosenberg", href: "/new-homes/rosenberg", group: fortBend },
      { label: "Manvel", href: "/new-homes/manvel", group: southBrazoria },
      { label: "Pearland", href: "/new-homes/pearland", group: southBrazoria },
      { label: "League City", href: "/new-homes/league-city", group: bayArea },
      { label: "Texas City", href: "/new-homes/texas-city", group: bayArea },
      { label: "Dickinson", href: "/new-homes/dickinson", group: bayArea },
      { label: "Webster", href: "/new-homes/webster", group: bayArea },
      { label: "Crosby", href: "/new-homes/crosby", group: eastHouston },
      { label: "Dayton", href: "/new-homes/dayton", group: eastHouston },
      { label: "Huffman", href: "/new-homes/huffman", group: eastHouston },
      { label: "Mont Belvieu", href: "/new-homes/mont-belvieu", group: eastHouston },
    ],
  },
  {
    label: "Relocation",
    href: "/buyers/relocation",
    hideOverview: true,
    children: [
      { label: "Relocation Hub", href: "/buyers/relocation" },
      { label: "Corporate Relocation", href: "/buyers/relocation/corporate" },
      { label: "Moving to Spring", href: "/buyers/relocation/moving-to-spring", group: "Moving to" },
      { label: "Moving to The Woodlands", href: "/buyers/relocation/moving-to-the-woodlands", group: "Moving to" },
      { label: "Moving to Conroe", href: "/buyers/relocation/moving-to-conroe", group: "Moving to" },
      { label: "Moving to Tomball", href: "/buyers/relocation/moving-to-tomball", group: "Moving to" },
      { label: "Moving to Cypress", href: "/buyers/relocation/moving-to-cypress", group: "Moving to" },
      { label: "Moving to Katy", href: "/buyers/relocation/moving-to-katy", group: "Moving to" },
      { label: "Moving to Magnolia", href: "/buyers/relocation/moving-to-magnolia", group: "Moving to" },
      { label: "Moving to Montgomery", href: "/buyers/relocation/moving-to-montgomery", group: "Moving to" },
      { label: "Free Relocation Guide", href: "/buyers/relocation/guide" },
    ],
  },
  {
    label: "Invest",
    href: "/investors",
    children: [
      { label: "First Rental", href: "/investors/beginner" },
      { label: "Multifamily", href: "/investors/multifamily" },
      { label: "Passive Investing", href: "/investors/passive" },
      { label: "BRRRR", href: "/investors/brrrr" },
      { label: "Private Lending", href: "/investors/private-lending" },
      { label: "DSCR Loans", href: "/investors/dscr-loans-texas" },
      { label: "DSCR Calculator", href: "/investors/dscr-calculator" },
      { label: "DSCR Lenders", href: "/investors/dscr-lenders-texas" },
      { label: "Brian Lupton", href: "/lenders/brian-lupton" },
      { label: "Investor Vendors", href: "/investors/vendors" },
      { label: "Case Studies", href: "/investors/case-studies" },
    ],
  },
  {
    label: "Join My Team",
    href: "/join-my-team",
    alignMenu: "end",
    children: [
      { label: "Realtor Academy", href: "/realtors" },
      { label: "Join HomeRock", href: "/realtors/join" },
      { label: "Agent Attraction", href: "/realtors/agent-attraction" },
      { label: "Coaching", href: "/realtors/coaching" },
      { label: "Training", href: "/realtors/training" },
      { label: "Referral Agent", href: "/referral-agent" },
    ],
  },
  {
    label: "About",
    href: "/about",
    alignMenu: "end",
    children: [
      { label: "Reviews", href: "/#google-reviews" },
      { label: "Podcast", href: "/podcast" },
      { label: "Home Buyer Webinar", href: "/webinar" },
      { label: "Market Updates", href: "/market-updates" },
      { label: "Blog", href: "/blog" },
      { label: "Resources", href: "/resources" },
      { label: "Vendor Sponsorship", href: "/vendor-sponsorship" },
      { label: "Advertise to Investors", href: "/vendor-sponsorship/advertise-to-investors" },
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const bookingCta: NavChild = { label: "Book a Call", href: "/booking" };

/** Spring is home base. She serves all of Greater Houston, with the focus on this corridor. */
export const serviceRegion = "Greater Houston, especially north of I-10 up to Huntsville";

export const serviceAreas = [
  "Spring",
  "Houston",
  "Conroe",
  "The Woodlands",
  "Tomball",
  "Magnolia",
  "Huntsville",
  "Humble",
  "Klein",
  "Kingwood",
] as const;

export function formatCityList(cities: readonly string[]) {
  if (cities.length < 2) return cities[0] ?? "";
  return `${cities.slice(0, -1).join(", ")}, and ${cities[cities.length - 1]}`;
}

export const footerNav = {
  learning: {
    title: "Learning",
    links: [
      { label: "Buyers", href: "/buyers" },
      { label: "Sellers", href: "/sellers" },
      { label: "Investors", href: "/investors" },
      { label: "Realtors", href: "/realtors" },
      { label: "Featured Listings", href: "/listings" },
    ] as NavChild[],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "About Natalie", href: "/about" },
      { label: "New homes", href: "/new-homes" },
      { label: "Referral agent", href: "/referral-agent" },
      { label: "Podcast", href: "/podcast" },
      { label: "Book a time", href: "/booking" },
      { label: "Contact", href: "/contact" },
      { label: "Blog", href: "/blog" },
    ] as NavChild[],
  },
  company: {
    title: "Company",
    links: [
      { label: "Why HomeRock", href: "/about" },
      { label: "Join My Team", href: "/join-my-team" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ] as NavChild[],
  },
  connect: {
    title: "Connect",
    links: [
      { label: "Facebook", href: "https://www.facebook.com/natalie.pilkinton.1" },
      { label: "Instagram", href: "https://instagram.com/nataliepilkinton" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/nataliepilkinton1" },
      { label: "YouTube", href: "https://www.youtube.com/@NataliePilkintonRealtor" },
      { label: "HAR.com Profile", href: "https://www.har.com/web/nataliepilkinton" },
    ] as NavChild[],
  },
};

export const siteConfig = {
  name: "Natalie Pilkinton",
  brand: "HomeRock Realty",
  logoUrl:
    "https://assets.cdn.filesafe.space/p6coQEMK9WucfxjPnduV/media/6a58bdddbaf5f6da40993769.jpg",
  logoAlt: "HomeRock Realty Logo",
  faviconUrl:
    "https://assets.cdn.filesafe.space/p6coQEMK9WucfxjPnduV/media/69bd835a9d53bf7545b5be81.png",
  headshotUrl:
    "https://assets.cdn.filesafe.space/p6coQEMK9WucfxjPnduV/media/6a58be7f524a3ec4c61853f3.png",
  phone: "(832) 981-5271",
  phoneHref: "tel:+18329815271",
  smsHref: "sms:+18329815271",
  email: "natalie@nataliepilkinton.com",
  emailHref: "mailto:natalie@nataliepilkinton.com",
  googleReviewUrl: "https://g.page/r/CTl2UurDdEQLEBM/review",
  /** Natalie's business mailing address — the canonical NAP for the site, schema and profiles. */
  address: {
    line1: "HomeRock Realty",
    line2: "6046 FM 2920, Ste 326",
    line3: "Spring, TX 77379",
    street: "6046 FM 2920, Ste 326",
    city: "Spring",
    region: "TX",
    postalCode: "77379",
    country: "US",
  },
  /** TREC sales agent license. */
  licenseNumber: "744998",
  yearsExperience: "20+",
  /** Sponsoring brokerage (required brokerage disclosures). */
  brokerage: {
    name: "HomeRock Realty",
    url: "https://www.homerockrealty.com",
    street: "24624 Interstate 45 N, Suite 120",
    city: "Spring",
    region: "TX",
    postalCode: "77386",
    iabsUrl: "https://dtzulyujzhqiu.cloudfront.net/newhomeprogramsllc11526/compliance/tx/entity/11526_3_iabs.pdf",
    consumerProtectionUrl: "https://www.trec.texas.gov/sites/default/files/pdf-forms/CN%201-5.pdf",
  },
  /** Natalie's monthly investor meetup (organizer: Natalie). */
  meetup: {
    name: "Spring/Woodlands Passive & Active Real Estate Investing",
    url: "https://www.meetup.com/passiveandactiveinvestors/",
  },
  /** Natalie's Eventbrite organizer page for home buyer seminars. */
  eventbrite: {
    organizerId: "31586767379",
    url: "https://www.eventbrite.com/o/31586767379",
  },
  /** Markets Natalie serves, used in schema areaServed. Spring is the home market. */
  areasServed: [...serviceAreas],
  bookingUrl: "https://calendly.com/nataliepilkinton",
  /** Natalie's official HAR member profile — the real, MLS-backed source for her current listings. */
  harProfileUrl: "https://www.har.com/web/nataliepilkinton",
  social: {
    facebook: "https://www.facebook.com/natalie.pilkinton.1",
    instagram: "https://instagram.com/nataliepilkinton",
    linkedin: "https://www.linkedin.com/in/nataliepilkinton1",
    youtube: "https://www.youtube.com/@NataliePilkintonRealtor",
  },
  siteUrl: "https://www.nataliepilkinton.com",
};
