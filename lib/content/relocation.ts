import { serviceRegion, siteConfig } from "@/lib/data/navigation";

/**
 * Relocation hub copy. Facts are limited to what this site already publishes,
 * plus the job areas Natalie asked to name in general terms. No rates, rankings,
 * prices, or employer partnerships.
 */

export type RelocationPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  creditName: string;
  creditUrl: string;
};

export type RelocationCity = {
  /** URL segment: moving-to-spring */
  slug: string;
  name: string;
  path: string;
  metaTitle: string;
  metaDescription: string;
  photo?: RelocationPhoto;
  /** New-construction city page when one exists. */
  newHomesPath: string | null;
  /** Community pages to link from the new-construction section. */
  communityLinks?: { href: string; label: string }[];
  overview: string[];
  commute: string[];
  lifestyle: string[];
  /** District names only. Empty when this site does not name one for the city. */
  districts: string[];
  schools: string[];
};

const phoneLine = `Call or text Natalie at ${siteConfig.phone}.`;

export const relocationHubPath = "/buyers/relocation";
export const relocationCorporatePath = "/buyers/relocation/corporate";
export const relocationGuidePath = "/buyers/relocation/guide";

export const relocationHubMeta = {
  title: "Relocating to North Houston",
  description:
    "Natalie Pilkinton helps people relocate to Spring, The Woodlands, Conroe, and north Houston. She is a REALTOR, not a lender. Call or text (832) 981-5271.",
};

export const relocationCorporateMeta = {
  title: "Corporate Relocation, North Houston",
  description:
    "Corporate relocation in north Houston with Natalie Pilkinton. She helps transferees and HR contacts. She is a REALTOR, not a lender. Call (832) 981-5271.",
};

export const relocationGuideMeta = {
  title: "Free North Houston Relocation Guide",
  description:
    "Free North Houston relocation guide from Natalie Pilkinton: steps, city pages, and questions to ask before you move. She is a REALTOR. Call (832) 981-5271.",
};

export const relocationGuideStorageKey = "np-relocation-guide";

export const relocationAudiences: { title: string; body: string }[] = [
  {
    title: "Corporate transferees",
    body: "Moving for a job, with or without a company packet. Natalie helps you find the home. She does not replace your employer, a relocation company, or HR.",
  },
  {
    title: "Military and VA buyers",
    body: "If you may use a VA loan, you choose the lender. Natalie is a REALTOR, not a lender, and she does not decide VA eligibility.",
  },
  {
    title: "Families",
    body: "She can shape the search around who is moving and which schools you need to ask about. This site does not rate schools.",
  },
  {
    title: "Remote workers",
    body: "If you work from home, the search can start with the neighborhood and how you want to live, then any days you still drive to an office.",
  },
  {
    title: "Out-of-state movers",
    body: "You do not have to be in Texas to start. Tell her where you are moving from and when you need to be here.",
  },
  {
    title: "International movers",
    body: "She can help with the home search in her service area. Visas, immigration, and foreign income are questions for the professionals you choose. Ask Natalie what she needs from you to start.",
  },
];

export const relocationSteps: { title: string; description: string }[] = [
  {
    title: "Tell her the move",
    description:
      "Where you are moving from, who is coming, your timing, and what has to be true about the home. Call or text, email, or use the guide form on this page.",
  },
  {
    title: "Use the lender you choose",
    description:
      "Natalie is not a lender. She works with your lender, including one your company or your VA eligibility points you to. A pre-approval tells both of you what to shop.",
  },
  {
    title: "Tour before you travel",
    description:
      "She can narrow neighborhoods and set up virtual tours and video walkthroughs so you are not starting from zero on the day you land.",
  },
  {
    title: "Match the neighborhood",
    description:
      "Work, daily life, and schools. She will name the district an address falls in when this site or the district map supports it. She does not publish school ratings. Ask Natalie.",
  },
  {
    title: "Compare new homes and resale",
    description:
      "New construction has its own pages, including builder registration rules. Resale is part of the same search. She can look at both.",
  },
  {
    title: "Offer and close, even if you are away",
    description:
      "She can keep the purchase moving while you are still out of town. Remote closing depends on your lender and the title company. Ask Natalie what they need from you.",
  },
];

export const relocationHubFaqs = [
  {
    question: "Can I start if I am not in Texas yet?",
    answer: `Yes. You do not have to be in Texas. Call or text Natalie at ${siteConfig.phone}, email ${siteConfig.email}, or use the guide form on this page. Tell her where you are moving from and your timing.`,
  },
  {
    question: "Does Natalie help corporate transferees and HR or relocation managers?",
    answer:
      "Yes. A transferee can contact her directly, and so can an HR contact or relocation manager. This site does not publish employer partnerships or preferred-vendor agreements. The corporate relocation page explains how that conversation works.",
  },
  {
    question: "Is Natalie a lender? Can I use a VA loan or my own bank?",
    answer:
      "Natalie is a REALTOR, not a lender. She works with the lender you choose, including a VA lender if you are eligible. The lender decides whether you qualify. She does not quote rates.",
  },
  {
    question: "Can I see homes before I travel?",
    answer:
      "Yes. She can set up virtual tours and video walkthroughs and narrow neighborhoods before you fly or drive in. Ask Natalie which homes are worth a closer look.",
  },
  {
    question: "Can I close if I am still out of town?",
    answer:
      "Often the lender and the title company can finish documents while you are away. What they require depends on your loan and the closing. Ask Natalie what your lender and title company need.",
  },
  {
    question: "Which cities does this relocation hub cover?",
    answer: `The city pages cover Spring, The Woodlands, Conroe, Tomball, Cypress, Katy, Magnolia, and Montgomery. She also serves ${serviceRegion}. Ask Natalie about a neighborhood that does not have its own page.`,
  },
  {
    question: "What is the free relocation guide?",
    answer:
      "It is a short guide on this website: how she works a move, links to the city pages, school questions to ask, and how financing conversations work when you choose the lender. There is no separate PDF. Submit the form and the guide opens on the guide page.",
  },
];

export const corporateFaqs = [
  {
    question: "Can my HR team or relocation manager contact Natalie?",
    answer: `Yes. Call or text Natalie at ${siteConfig.phone} or email ${siteConfig.email}. She will need the employee's target dates and any written rules in the company packet. She does not replace HR.`,
  },
  {
    question: "Does Natalie have a contract with my employer?",
    answer:
      "This site does not list employer partnerships, preferred vendors, or relocation contracts. If your company requires a named relocation company, follow that rule and ask Natalie how she can still help with the local home search.",
  },
  {
    question: "What should I send before the first call?",
    answer:
      "Where you are moving from, your target start date, who is moving, whether you need a place to stay before you buy, and any written relocation packet. If you already have a lender, send that lender's name.",
  },
  {
    question: "Can she help me buy after temporary housing?",
    answer:
      "Yes. She can start the purchase search while you are in temporary housing or a short stay. She does not provide the temporary housing. Ask Natalie how to line up the dates.",
  },
  {
    question: "Will she work with the lender my company suggests?",
    answer:
      "Yes. She works with the lender you choose. She is not a lender and she does not require a lender she names.",
  },
];

export const guideOutline = [
  "How a north Houston move starts with Natalie, including virtual tours before you travel.",
  "City pages for Spring, The Woodlands, Conroe, Tomball, Cypress, Katy, Magnolia, and Montgomery.",
  "School questions to ask. District names only, with no ratings.",
  "How financing talks work. She is a REALTOR and you choose the lender.",
  "What corporate transferees and HR contacts should send.",
  "How to reach Natalie.",
];

export const guideSections: { title: string; paragraphs: string[] }[] = [
  {
    title: "Start with the move, not a listing",
    paragraphs: [
      "Tell Natalie where you are moving from, who is moving, your timing, and what the home has to do for you. You can do that by phone, email, or the form you just sent.",
      phoneLine,
    ],
  },
  {
    title: "Choose your own lender",
    paragraphs: [
      "Natalie is a REALTOR with HomeRock Realty. She is not a lender and she does not quote rates or promise that you will qualify.",
      "Bring the lender you want, including a lender your company suggests or a VA lender if you are eligible. A pre-approval tells you what to shop before you write an offer. The financing page on this site is general education.",
    ],
  },
  {
    title: "See homes before you travel",
    paragraphs: [
      "Virtual tours and video walkthroughs let you rule neighborhoods in or out before a trip. She can also meet you in person when you are here.",
      "Ask Natalie which homes are actually available. This guide does not list houses.",
    ],
  },
  {
    title: "Match a neighborhood",
    paragraphs: [
      "Use the city pages for Spring, The Woodlands, Conroe, Tomball, Cypress, Katy, Magnolia, and Montgomery. Each one has commute notes in general terms, lifestyle notes from the pages already on this site, and the school districts those pages name.",
      "Job areas people ask about include the ExxonMobil campus in Spring, The Woodlands business district, and the Energy Corridor along I-10 west of Houston. Drive times change. Ask Natalie about a specific address.",
    ],
  },
  {
    title: "Schools",
    paragraphs: [
      "Ask which district and campus cover the address. This site names districts only where a community page already names them. It does not publish ratings, test scores, or rankings.",
      "A mailing city and a school district are not always the same. Ask Natalie to confirm the home.",
    ],
  },
  {
    title: "Ways to pay for the home",
    paragraphs: [
      "Buyers ask about down payment assistance, Homes for Texas Heroes, FHA, VA, USDA, and conventional loans, plus builder incentives and seller concessions. Those are general categories. A lender, and the program's own rules, decide what you can use.",
      "Some builders publish a Hometown Heroes incentive for buyers in jobs such as military, teaching, health care, or first response. That is a builder offer, separate from the TSAHC Homes for Texas Heroes program. Offers change. Ask Natalie what is current. She does not promise an incentive.",
      "Builder incentives and seller concessions are only real when the contract and the lender allow them. Nothing here promises that an incentive will be offered or approved.",
      "Ask Natalie which options are worth a conversation with your lender. She will not choose the loan for you.",
    ],
  },
  {
    title: "Offer, temporary housing, and closing",
    paragraphs: [
      "Some people need a short stay before they buy. Natalie does not provide temporary housing. She can start the purchase search while you are in that stay.",
      "She can also work the offer and the closing while you are still out of town. Ask Natalie what your lender and the title company need for a remote closing. She cannot promise that every file can close without you.",
    ],
  },
  {
    title: "If the move is for work",
    paragraphs: [
      "Corporate transferees, and the HR or relocation manager helping them, can use the corporate relocation page. Bring the written packet if you have one.",
      "This site does not claim a partnership, preferred-vendor role, or relocation contract with any employer.",
    ],
  },
  {
    title: "What to do next",
    paragraphs: [
      `${phoneLine} Email ${siteConfig.email}. You can also book a time on her calendar.`,
      "Texas Real Estate Commission sales agent license 744998. Sponsoring brokerage: HomeRock Realty.",
    ],
  },
];

const springPhoto: RelocationPhoto = {
  src: "/new-homes/harmony/hero.webp",
  alt: "Splash pad at Harmony, the hero photo on the Land Tejas page",
  width: 1800,
  height: 563,
  creditName: "Harmony",
  creditUrl: "https://landtejas.com/historical/harmony/",
};

export const relocationCities: RelocationCity[] = [
  {
    slug: "moving-to-spring",
    name: "Spring",
    path: "/buyers/relocation/moving-to-spring",
    metaTitle: "Moving to Spring, Texas",
    metaDescription:
      "Moving to Spring, TX with Natalie Pilkinton. Neighborhood notes, Conroe ISD where this site names it, and new homes. She is a REALTOR. Call (832) 981-5271.",
    photo: springPhoto,
    newHomesPath: "/new-homes/spring",
    overview: [
      "Spring is Natalie's home base. Her mailing address is 6046 FM 2920, Ste 326, Spring, TX 77379, and she is a REALTOR with HomeRock Realty.",
      "The new-home pages for Spring cover Harmony, at Rayford Road and Riley Fuzzel Road, and Woodson's Reserve, on the Grand Parkway in southern Montgomery County. They also cover Gardenlight City Place, Brookfield Residential's district at City Place, formerly Springwoods Village, where the published pages say homes are coming in 2028.",
    ],
    commute: [
      "Those community pages name I-45, the Grand Parkway, Rayford Road, Riley Fuzzel Road, the Hardy Toll Road, and US 59. Harmony's page places it near the ExxonMobil campus. Woodson's Reserve's page describes access toward the ExxonMobil campus, The Woodlands, I-45, the Hardy Toll Road, and US 59.",
      "The Woodlands business district is another job area people ask about from Spring. This page does not publish drive times. Ask Natalie about the neighborhood you are considering.",
    ],
    lifestyle: [
      "Harmony is listed on this site as a historical Land Tejas community, with access toward the Spring Creek Greenway. Woodson's Reserve still has builders publishing new homes on its community page.",
      "Ask Natalie whether you want an established Spring neighborhood, one of those master-planned communities, or a resale nearby. This page does not rank them.",
    ],
    districts: ["Conroe ISD"],
    schools: [
      "Harmony and Woodson's Reserve name Conroe ISD on this site. Campus lists from older announcements are not a current zone map. A Spring address can sit in a different district. The Gardenlight City Place page does not name a school district. Ask Natalie.",
      "Ask Natalie to confirm the district and campus for the address. This page does not rate schools.",
    ],
  },
  {
    slug: "moving-to-the-woodlands",
    name: "The Woodlands",
    path: "/buyers/relocation/moving-to-the-woodlands",
    metaTitle: "Moving to The Woodlands, Texas",
    metaDescription:
      "Moving to The Woodlands with Natalie Pilkinton, a Spring REALTOR. Commute notes, nearby new homes, and schools to confirm. Call or text (832) 981-5271.",
    newHomesPath: null,
    overview: [
      "The Woodlands is in the area Natalie serves, with Spring and Conroe along the same north Houston corridor. She is a REALTOR with HomeRock Realty in Spring.",
      "This site does not publish a village-by-village guide for The Woodlands, and it does not have a new-construction city page under that name.",
    ],
    commute: [
      "Buyers ask about the Woodlands business district, the ExxonMobil campus in Spring, and trips north toward Conroe or south toward Houston. The community pages for Spring describe access toward The Woodlands. The Conroe new-home pages sit on the north side of The Woodlands along I-45 and SH 242.",
      "This page does not publish drive times. Ask Natalie about the village or the office you need to reach.",
    ],
    lifestyle: [
      "People compare The Woodlands with Spring and Conroe when they want a master-planned setting and a shorter conversation about where they will work.",
      "Ask Natalie what you want day to day. She can narrow villages before you travel. This page does not invent a lifestyle ranking.",
    ],
    districts: [],
    schools: [
      "This site does not publish a school-district list for The Woodlands itself. Nearby pages name Conroe ISD for some Spring and Conroe communities, and Willis ISD for The Woodlands Hills.",
      "The Woodlands Hills is a different place. It is a Conroe community, not part of The Woodlands. Ask Natalie which district covers the address you are considering. This page does not rate schools.",
    ],
  },
  {
    slug: "moving-to-conroe",
    name: "Conroe",
    path: "/buyers/relocation/moving-to-conroe",
    metaTitle: "Moving to Conroe, Texas",
    metaDescription:
      "Moving to Conroe, TX with Natalie Pilkinton. I-45 and SH 242 notes, school districts this site names, and new homes. Call or text Natalie at (832) 981-5271.",
    photo: {
      src: "/new-homes/artavia/hero.webp",
      alt: "Pine trail published as the ARTAVIA homepage hero",
      width: 1500,
      height: 844,
      creditName: "ARTAVIA",
      creditUrl: "https://artaviatx.com/",
    },
    newHomesPath: "/new-homes/conroe",
    communityLinks: [
      {
        href: "/new-homes/conroe/the-woodlands-hills",
        label: "The Woodlands Hills, a Conroe new-construction community",
      },
    ],
    overview: [
      "Conroe's new-home pages on this site cluster along SH 242 and I-45, on the north side of The Woodlands. They cover ARTAVIA, Evergreen, Grand Central Park, Harper's Preserve, Stewart's Ranch, Cielo, Madeley Creek Preserve, Hills of Westlake, Silverthorne, Stonebrooke, Pine Rock South, and The Woodlands Hills.",
      "Natalie is based in Spring and works with buyers moving to Conroe. She is a REALTOR, not a lender.",
    ],
    commute: [
      "From this part of Conroe, The Woodlands business district and the ExxonMobil campus in Spring are south along the I-45 corridor. SH 242 is the east-west road the city page names.",
      "This page does not publish drive times. Ask Natalie about the community and the office you need to reach.",
    ],
    lifestyle: [
      "Lake Conroe is north of the SH 242 corridor these pages cover. Hills of Westlake is the Conroe community D.R. Horton places off Highway 105, minutes from the lake. The Woodlands is to the south. The Woodlands Hills is a Conroe new-construction community on this site, and it is not the same as The Woodlands.",
      "Ask Natalie if you want to be closer to the lake, closer to The Woodlands, or along SH 242. This page does not rank those choices.",
    ],
    districts: ["Conroe ISD", "Willis ISD"],
    schools: [
      "ARTAVIA, Evergreen, Cielo, Hills of Westlake, Silverthorne, and Pine Rock South name Conroe ISD on this site. Madeley Creek Preserve names Willis ISD, and the builder documents do not agree on the elementary and middle school names. Stonebrooke lists nearby schools and does not label them as zoned. The Woodlands Hills names Willis ISD. Grand Central Park, Harper's Preserve, and Stewart's Ranch tell buyers to confirm the homesite.",
      "Ask Natalie to confirm the district and campus. This page does not rate schools.",
    ],
  },
  {
    slug: "moving-to-tomball",
    name: "Tomball",
    path: "/buyers/relocation/moving-to-tomball",
    metaTitle: "Moving to Tomball, Texas",
    metaDescription:
      "Moving to Tomball, TX with Natalie Pilkinton. Highway 249 and Grand Parkway notes, Tomball ISD, and new homes. She is a REALTOR. Call (832) 981-5271.",
    photo: {
      src: "/new-homes/amira/hero.webp",
      alt: "Resort pool and clubhouse at Amira",
      width: 1234,
      height: 685,
      creditName: "Amira",
      creditUrl: "https://amiratexas.com/",
    },
    newHomesPath: "/new-homes/tomball",
    overview: [
      "Tomball's new-home pages name the Grand Parkway and Highway 249. Amira and Oakhill Reserve are the master plans on this site that name Tomball ISD.",
      "Natalie helps people moving to Tomball from out of the area. She is a REALTOR with HomeRock Realty.",
    ],
    commute: [
      "Amira's page places the community just north of the Grand Parkway, with access toward Tomball, Cypress, and The Woodlands. Highway 249 is the other corridor the Tomball city page names.",
      "People also ask about the ExxonMobil campus in Spring, the Woodlands business district, and the Energy Corridor. This page does not publish drive times. Ask Natalie about the neighborhood you like.",
    ],
    lifestyle: [
      "The pages on this site are the newer master plans buyers ask about, not a full map of older Tomball neighborhoods.",
      "Ask Natalie if you want a new master plan or a resale in town. This page does not rank them.",
    ],
    districts: ["Tomball ISD"],
    schools: [
      "Amira and Oakhill Reserve name Tomball ISD. Amira's education page names an elementary school and tells buyers to confirm the rest of the zone. Tomball ISD has been opening west-side schools, so the campus for a lot can change.",
      "Ask Natalie to confirm the address. This page does not rate schools.",
    ],
  },
  {
    slug: "moving-to-cypress",
    name: "Cypress",
    path: "/buyers/relocation/moving-to-cypress",
    metaTitle: "Moving to Cypress, Texas",
    metaDescription:
      "Moving to Cypress, TX with Natalie Pilkinton. Northwest Houston notes, school districts this site names, and new homes. Call or text Natalie at (832) 981-5271.",
    photo: {
      src: "/new-homes/bridgeland/hero.webp",
      alt: "Runner on a boardwalk over Josey Lake in Bridgeland",
      width: 1114,
      height: 835,
      creditName: "Bridgeland",
      creditUrl: "https://www.bridgeland.com/",
    },
    newHomesPath: "/new-homes/cypress",
    overview: [
      "The Cypress new-home pages cover Bridgeland, Towne Lake, and Marvida, plus Toll Brothers at Dunham Pointe and the coming-soon Watersong community. Elyson uses a Katy address and is filed under Katy.",
      "Natalie works with relocation buyers looking at Cypress. She is a REALTOR, not a lender.",
    ],
    commute: [
      "Buyers ask about northwest Houston job centers and about the Energy Corridor along I-10 to the south. The city page names FM 529 and Tuckerton as the spread of these communities.",
      "This page does not publish drive times. Ask Natalie about the village and the office you need to reach.",
    ],
    lifestyle: [
      "Bridgeland is the large Howard Hughes community. Towne Lake is a Caldwell Companies community built around a private lake. Marvida is a Starwood Land community with The Island Amenity Village. Dunham Pointe is a Toll Brothers community. Watersong is a Toll Brothers community announced as coming soon.",
      "Ask Natalie which one fits how you want to live. This page does not rank them.",
    ],
    districts: ["Cypress-Fairbanks ISD", "Waller ISD"],
    schools: [
      "Marvida's page names Cypress-Fairbanks ISD and says zones can change. Towne Lake is described as part of the Cypress-Fairbanks area, without a campus list on the pages reviewed for this site. Bridgeland's page says more than one district can apply and notes that Creekland Village has been marketed with Waller ISD in builder materials. Dunham Pointe and Watersong name Cypress-Fairbanks ISD on their Toll Brothers pages.",
      "Ask Natalie to confirm the homesite. This page does not rate schools.",
    ],
  },
  {
    slug: "moving-to-katy",
    name: "Katy",
    path: "/buyers/relocation/moving-to-katy",
    metaTitle: "Moving to Katy, Texas",
    metaDescription:
      "Moving to Katy, TX with Natalie Pilkinton. I-10 and Energy Corridor notes, Katy ISD where named, and new homes. She is a REALTOR. Call (832) 981-5271.",
    photo: {
      src: "/new-homes/elyson/hero.webp",
      alt: "Residents by a lake in Elyson, from the community homepage",
      width: 723,
      height: 768,
      creditName: "Elyson",
      creditUrl: "https://www.elyson.com/",
    },
    newHomesPath: "/new-homes/katy",
    overview: [
      "Elyson, Cane Island, Grange, and Legacy Prairie at Katy Court have their own Katy pages. Elyson and Cane Island are north of Interstate 10. The Katy new-homes page also links Fulshear communities south of I-10, including Pecan Ridge, Heritage Bend, and Fulshear Lakes.",
      "Natalie helps people moving to Katy. She is a REALTOR with HomeRock Realty.",
    ],
    commute: [
      "The Katy pages name FM 529, the Grand Parkway, and I-10. The Energy Corridor is the I-10 west job area buyers ask about between central Houston and Katy. Cane Island's page places it on Cane Island Parkway, just west of the Grand Parkway and north of I-10.",
      "This page does not publish drive times. Ask Natalie about your office.",
    ],
    lifestyle: [
      "Elyson and Cane Island are master-planned communities north of I-10. Grange and Legacy Prairie at Katy Court are also on the Katy page. Fulshear, including Cross Creek West, Tamarron, Jordan Ranch, Pecan Ridge, Heritage Bend, and Fulshear Lakes, is a different search south of I-10.",
      "Ask Natalie whether you want to be north of I-10, nearer the Energy Corridor, or south toward Fulshear.",
    ],
    districts: ["Katy ISD", "Cypress-Fairbanks ISD"],
    schools: [
      "Cane Island names Katy ISD, including an on-site elementary on its community page. Elyson says students west of Peek Road attend Katy ISD and students east of Peek Road attend Cypress-Fairbanks ISD.",
      "Ask Natalie to confirm the lot. This page does not rate schools.",
    ],
  },
  {
    slug: "moving-to-magnolia",
    name: "Magnolia",
    path: "/buyers/relocation/moving-to-magnolia",
    metaTitle: "Moving to Magnolia, Texas",
    metaDescription:
      "Moving to Magnolia, TX with Natalie Pilkinton. SH 249 notes, Magnolia ISD where this site names it, and new homes. Call or text Natalie at (832) 981-5271.",
    photo: {
      src: "/new-homes/colton/hero.webp",
      alt: "White building with a Todd Mission sign, published on the COLTON site",
      width: 1600,
      height: 1068,
      creditName: "COLTON",
      creditUrl: "https://coltontx.com/",
    },
    newHomesPath: "/new-homes/magnolia",
    overview: [
      "Magnolia's new-home pages cover Audubon, COLTON, Kresston, Wildtree, Woodhavyn, and Escondido, along SH 249, FM 1488, and FM 1486. Audubon publishes a Magnolia address at SH 249 and FM 1488. COLTON publishes a Todd Mission address at SH 249 and FM 1486. Kresston's welcome center publishes a Montgomery address.",
      "Natalie works with buyers moving to this corridor. She is a REALTOR, not a lender.",
    ],
    commute: [
      "SH 249 runs south toward Tomball and the northwest side of Houston. The Woodlands business district and the ExxonMobil campus in Spring are to the east of this corridor.",
      "This page does not publish drive times. Ask Natalie about the community and where you need to be during the week.",
    ],
    lifestyle: [
      "Audubon, COLTON, Kresston, Wildtree, Woodhavyn, and Escondido are on the Magnolia new-homes guide. COLTON is filed under Magnolia because it publishes Magnolia ISD schools, even though the address says Todd Mission.",
      "Ask Natalie if you want to be closer to Magnolia, closer to Tomball, or farther out along SH 249. This page does not rank them.",
    ],
    districts: ["Magnolia ISD"],
    schools: [
      "Audubon and COLTON name Magnolia ISD on this site. Audubon's FAQ says to confirm the lot because the first neighborhoods use the campus list it prints.",
      "Ask Natalie to confirm the address. This page does not rate schools.",
    ],
  },
  {
    slug: "moving-to-montgomery",
    name: "Montgomery",
    path: "/buyers/relocation/moving-to-montgomery",
    metaTitle: "Moving to Montgomery, Texas",
    metaDescription:
      "Moving to Montgomery, TX with Natalie Pilkinton. Lake Conroe notes, districts this site names, and new homes. She is a REALTOR. Call (832) 981-5271.",
    photo: {
      src: "/new-homes/fairwater/lawn.webp",
      alt: "Open lawn at Fairwater",
      width: 1200,
      height: 801,
      creditName: "Fairwater",
      creditUrl: "https://www.forestar.com/community/fairwater/",
    },
    newHomesPath: "/new-homes/montgomery",
    overview: [
      "Montgomery's new-home pages name Lake Conroe, FM 2854, and FM 1488. Woodforest and Fairwater sit south of Lake Conroe. Two Step Farm is north of FM 1488, between I-45 and Highway 249. Briarley is minutes from Lake Conroe, with a J. Patrick model on Plott Hound Drive, and Perry Homes also publishes homes there. Walden Creek is the Lake Conroe-area community where Perry Homes lists a sales office on Scarlet Paintbrush Drive.",
      "Natalie helps people moving to Montgomery. She is a REALTOR with HomeRock Realty in Spring.",
    ],
    commute: [
      "A drive south from Lake Conroe toward The Woodlands business district, or toward the ExxonMobil campus in Spring, is the commute people ask about. FM 1488 and I-45 are the roads the community descriptions use.",
      "This page does not publish drive times. Ask Natalie about the side of Lake Conroe, or the FM 1488 address, you are considering.",
    ],
    lifestyle: [
      "Woodforest is the large Johnson Development community. Fairwater is the smaller community on FM 2854. Two Step Farm is the community north of FM 1488. Briarley is minutes from Lake Conroe. Walden Creek is also near Lake Conroe.",
      "Ask Natalie whether you want to be near the lake or farther south toward The Woodlands. This page does not rank them.",
    ],
    districts: ["Conroe ISD", "Montgomery ISD"],
    schools: [
      "Woodforest names both Conroe ISD and Montgomery ISD and tells buyers to confirm which side of the line a homesite is on. Two Step Farm names Montgomery ISD. Fairwater's page says Montgomery ISD was named in a 2020 opening notice and tells buyers to confirm the current zone. Briarley names Montgomery ISD, including Montgomery Elementary, Montgomery Junior High, and Montgomery High School. Confirm the lot.",
      "Ask Natalie to confirm the address. This page does not rate schools.",
    ],
  },
];

export function getRelocationCity(slug: string) {
  return relocationCities.find((city) => city.slug === slug);
}

export const relocationPublicPaths = [
  relocationCorporatePath,
  relocationGuidePath,
  ...relocationCities.map((city) => city.path),
];

export const relocationLlmsPages: { path: string; title: string; summary: string }[] = [
  {
    path: relocationCorporatePath,
    title: "Corporate relocation",
    summary: "For transferees and HR or relocation managers. No employer partnership is claimed.",
  },
  {
    path: relocationGuidePath,
    title: "Free North Houston Relocation Guide",
    summary: "Web guide for a move to north Houston. The form uses the existing lead form path.",
  },
  ...relocationCities.map((city) => ({
    path: city.path,
    title: `Moving to ${city.name}`,
    summary: `Relocation notes for ${city.name}, TX, with school district names from this site and a link to new homes.`,
  })),
];

export const hubPhoto: RelocationPhoto = {
  src: "/new-homes/artavia/hero.webp",
  alt: "Pine trail published as the ARTAVIA homepage hero",
  width: 1500,
  height: 844,
  creditName: "ARTAVIA",
  creditUrl: "https://artaviatx.com/",
};
