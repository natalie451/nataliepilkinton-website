/**
 * New-construction communities for /new-homes.
 * Every fact is taken from a developer, builder, or school page in `sources`.
 * Prices and school zones change. Pages tell buyers to confirm both.
 */

import { blueCreekCommunities } from "@/lib/data/newHomesBlueCreek";
import { pass2Communities } from "@/lib/data/newHomesPass2";
import { perryOuterCommunities } from "@/lib/data/newHomesPerryOuter";
import { tollPerryCommunities } from "@/lib/data/newHomesTollPerry";

export type NewHomeSource = {
  label: string;
  url: string;
};

export type NewHomeBuilder = {
  name: string;
  detail: string;
  /** Optional in-page anchor, used when one card covers a second section. */
  id?: string;
};

export type NewHomeFaq = {
  question: string;
  answer: string;
};

export type NewHomeCity = {
  slug: string;
  name: string;
  /** Short line under the city name. */
  headline: string;
  summary: string;
  /** Shown when this city has no community cards of its own. */
  emptyCommunityLink?: { href: string; label: string };
  /** Used when the generated city description would land under 150 characters. */
  metaDescription?: string;
};

export type NewHomeCommunity = {
  slug: string;
  /** Canonical city segment. The page lives at /new-homes/{citySlug}/{slug}. */
  citySlug: string;
  /** Other city pages that should link here without duplicating the URL. */
  alsoListedOn?: string[];
  name: string;
  developer: string;
  /** Mailing or sales address published by the community. */
  address: string;
  location: string;
  summary: string;
  priceNote: string;
  homes: string;
  builders: NewHomeBuilder[];
  amenities: string[];
  /** Empty when the official page does not name a district. */
  schoolDistrict: string;
  schools: string;
  sources: NewHomeSource[];
  faqs: NewHomeFaq[];
  /** Exact title, 50 to 60 characters. Passed through with absoluteTitle. */
  seoTitle?: string;
  /** Exact meta description, 140 to 160 characters. */
  metaDescription?: string;
  /** Visible note that needs an internal link, such as a neighboring community. */
  callouts?: { href: string; label: string; text: string }[];
  /** Linked source mention shown under the summary. */
  pressMention?: { label: string; url: string; text: string };
  /** Lead tag sent as the form resource. Defaults to new-homes-{slug}. */
  tourResource?: string;
};

const phone = "(832) 981-5271";

function tourFaqs(name: string): NewHomeFaq[] {
  return [
    {
      question: `How do I tour ${name} with Natalie?`,
      answer: `Bring Natalie on your first visit, or tell the on-site agent that Natalie Pilkinton is your buyer's agent before you sign in. Builders register an agent at the first visit, and that registration can apply to later homes in the same community. Call or text ${phone}, use the tour form on this page, or book a time at https://calendly.com/nataliepilkinton.`,
    },
    {
      question: `Does Natalie charge buyers to represent them at ${name}?`,
      answer: `In most new-home purchases Natalie represents the buyer at no cost to the buyer, because the builder pays the buyer's agent compensation. Ask her to confirm how that builder's registration and compensation work before you visit. Her job is to compare builders, review the contract, and keep incentives and timelines in writing.`,
    },
  ];
}

export const newHomeCities: NewHomeCity[] = [
  {
    slug: "conroe",
    name: "Conroe",
    headline: "SH 242, I-45, and the north side of The Woodlands",
    metaDescription:
      "New construction in Conroe, TX. SH 242, I-45, and the north side of The Woodlands. Tour with Natalie Pilkinton before you register at a builder model.",
    summary:
      "Conroe's largest new-home searches cluster along SH 242 and I-45. This page covers ARTAVIA, Evergreen, Grand Central Park, Harper's Preserve, Stewart's Ranch, Cielo, Madeley Creek Preserve, Hills of Westlake, Silverthorne, Stonebrooke, Pine Rock South, and The Woodlands Hills.",
  },
  {
    slug: "montgomery",
    name: "Montgomery",
    headline: "Lake Conroe, FM 2854, and FM 1488",
    summary:
      "Woodforest and Fairwater sit south of Lake Conroe. Woodforest is the large Johnson Development community. Fairwater is the smaller Forestar community on FM 2854. Two Step Farm is the Oxland Group community north of FM 1488, between I-45 and Highway 249. Briarley is the J. Patrick Homes community in Montgomery, minutes from Lake Conroe, and Perry Homes also publishes homes there. Walden Creek is the Lake Conroe-area community where Perry Homes and David Weekley publish homes.",
  },
  {
    slug: "willis",
    name: "Willis",
    headline: "I-45 north of Conroe, along FM 830",
    summary:
      "Willis is the north end of this new-home corridor, along I-45 and FM 830. Regency at Chambers Creek is a Toll Brothers 55+ community in Willis. The Woodlands Hills is filed under Conroe, and it is zoned to Willis ISD.",
  },
  {
    slug: "spring",
    name: "Spring",
    headline: "Grand Parkway, Rayford, and Natalie's home base",
    summary:
      "Spring is where Natalie is based. Harmony and Woodson's Reserve are the master-planned communities buyers ask about along the Grand Parkway, Rayford Road, and Riley Fuzzel Road. Gardenlight City Place is Brookfield Residential's new district at City Place, formerly Springwoods Village, at I-45 and the Grand Parkway. Those pages say the homes are coming in 2028.",
  },
  {
    slug: "cypress",
    name: "Cypress",
    headline: "Northwest Houston, from FM 529 to Tuckerton",
    summary:
      "Cypress new construction here means Bridgeland, Towne Lake, and Marvida, plus Toll Brothers at Dunham Pointe and the coming-soon Watersong community announced December 10, 2026. Elyson uses a Katy address and has its own page under Katy.",
  },
  {
    slug: "waller",
    name: "Waller",
    headline: "Waller ISD and Waller County, including Hockley and Brookshire",
    summary:
      "The City of Waller is small. Wildrye is a 528-acre community in Waller County, north of Highway 290 off Stokes Road, near Stokesbury. Other new-home searches that use the Waller name usually mean Waller ISD in Hockley, or Waller County communities sold from Brookshire and the west Katy edge. Dellrose, Everly, Jubilee, and The Grand Prairie use Hockley addresses and Waller ISD. Sunterra and Sunterra Lakes are the Waller County communities near Katy.",
  },
  {
    slug: "porter",
    name: "Porter",
    headline: "Grand Parkway and US 59, east Montgomery County",
    summary:
      "Porter's two large published master plans are The Highlands, by Caldwell Communities, and Valley Ranch, by The Signorelli Company. Both talk about New Caney ISD.",
  },
  {
    slug: "splendora",
    name: "Splendora",
    headline: "Highway 242 and east Montgomery County",
    summary:
      "Splendora ISD covers several new-home communities whose street addresses say New Caney or Cleveland. Harrington Trails, The Canopies, and Pinewood Trails are the ones with current builder pages.",
  },
  {
    slug: "new-caney",
    name: "New Caney",
    headline: "US 59 and the Grand Parkway",
    summary:
      "Tavola is the Friendswood Development community with a New Caney address. Valley Ranch, The Highlands, and Harrington Trails are nearby and linked from their own city pages.",
  },
  {
    slug: "tomball",
    name: "Tomball",
    headline: "Grand Parkway and Highway 249",
    summary:
      "Amira and Oakhill Reserve are the Tomball master plans with current builder pages that name prices and Tomball ISD. Confirm the campus for the lot, because Tomball ISD has been opening west-side schools.",
  },
  {
    slug: "katy",
    name: "Katy",
    headline: "FM 529, the Grand Parkway, and Fulshear south of I-10",
    metaDescription:
      "New construction in Katy, TX. FM 529, the Grand Parkway, and Fulshear south of I-10. Tour with Natalie Pilkinton before you register at a builder model.",
    summary:
      "Elyson, Cane Island, Grange, and Legacy Prairie at Katy Court are the Katy-address communities. Sunterra and Sunterra Lakes are linked here and filed under Waller. Cross Creek West, Tamarron, Jordan Ranch, Pecan Ridge, Heritage Bend, and Fulshear Lakes are in Fulshear, south of I-10, and are linked here with their full pages under Fulshear.",
  },
  {
    slug: "magnolia",
    name: "Magnolia",
    headline: "SH 249, FM 1488, and FM 1486",
    summary:
      "Audubon, COLTON, Kresston, Wildtree, Woodhavyn, and Escondido are the Magnolia-area communities with pages here. Audubon uses a Magnolia address at SH 249 and FM 1488. COLTON uses a Todd Mission address at SH 249 and FM 1486 and publishes Magnolia ISD schools. Kresston's welcome center uses a Montgomery address.",
  },
  {
    slug: "humble",
    name: "Humble",
    headline: "West Lake Houston, north of Beltway 8",
    summary:
      "Balmoral is the Humble master plan with a current builder page for prices and Humble ISD. Fall Creek is an established golf community and is not listed here as an active new-home sales community.",
  },
  {
    slug: "crosby",
    name: "Crosby",
    headline: "North of the Crosby Freeway, near Lake Houston",
    summary:
      "Enclave at Newport is the active Davidson Homes section inside Newport. Crosby sits north of I-10. Older Newport builder sections have been reported sold out.",
  },
  {
    slug: "dayton",
    name: "Dayton",
    headline: "Northeast Harris and Liberty County, north of I-10",
    metaDescription:
      "New construction in Dayton, TX. Northeast Harris and Liberty County, north of I-10. Tour with Natalie Pilkinton before you register at a builder model.",
    summary:
      "River Ranch Trails is the Dayton new-home section with a current Coventry Homes page, a starting price, and Dayton ISD.",
  },
  {
    slug: "fulshear",
    name: "Fulshear",
    headline: "FM 359, Jordan Road, and the Katy Freeway",
    summary:
      "Cross Creek West, Tamarron, Jordan Ranch, Pecan Ridge, Heritage Bend, and Fulshear Lakes are Fulshear communities with pages here. Heritage Bend is coming soon. The established pages name Lamar CISD. They are south of I-10 and are also linked from the Katy page.",
  },
  {
    slug: "missouri-city",
    name: "Missouri City",
    headline: "Fort Bend Parkway and Highway 6",
    summary:
      "Sienna is the Johnson Development community in Missouri City with a current builder directory, published prices, and Fort Bend ISD schools inside the community. Regency at Sienna, a Toll Brothers 55+ section, is described on the Sienna page. Riverstone's sales office is in Sugar Land and is linked here.",
  },
  {
    slug: "manvel",
    name: "Manvel",
    headline: "Highway 288, south of Pearland",
    summary:
      "Meridiana and Pomona publish current builder lists, prices, and Alvin ISD schools. Meridiana's information center address is in Iowa Colony. Pomona's contact address is in Manvel. Valencia by Hillwood is also in Manvel, in Alvin ISD. The page uses the full name so it is not confused with Perry's Valencia product in other communities.",
  },
  {
    slug: "sugar-land",
    name: "Sugar Land",
    headline: "University Boulevard, Fort Bend County",
    summary:
      "Riverstone's community site says the last new homes are selling now, from the $340s, in Fort Bend ISD, with an on-site elementary school. The published sales office is in Sugar Land.",
  },
  {
    slug: "richmond",
    name: "Richmond",
    headline: "Fort Bend County, along the Grand Parkway and US 59",
    metaDescription:
      "New construction in Richmond, TX. Fort Bend County, along the Grand Parkway and US 59. Tour with Natalie Pilkinton before you register at a builder model.",
    summary:
      "Harvest Green, Veranda, and Briscoe Falls have official pages that name a builder, a from-price, and a school district. Candela, Candela South, Austin Point, The George, Blue Creek Trails, Evergrove, Revera, and StoneCreek Estates are also in Richmond. Harvest Green names Fort Bend ISD. Veranda, Briscoe Falls, Candela, Candela South, Austin Point, The George, and Blue Creek Trails name Lamar CISD. Evergrove, Revera, and StoneCreek Estates include Toll Brothers, and Perry Homes builds at Revera and StoneCreek Estates.",
  },
  {
    slug: "pearland",
    name: "Pearland",
    headline: "Alvin ISD, along Highway 288",
    summary:
      "Massey Oaks is a Meritage community in Pearland, zoned to Alvin ISD. Canterra Creek is an LGI community whose sales address is in Arcola and whose page markets it near Pearland, also in Alvin ISD.",
  },
  {
    slug: "league-city",
    name: "League City",
    headline: "I-45, between Houston and Galveston",
    summary:
      "Westland Ranch is a Forestar community in League City with new homes from the $270,000s. The community site says it is in Clear Creek ISD and Santa Fe ISD. Legacy by Hillwood is a separate League City community at League City Parkway and Legacy Drive, with Clear Creek ISD schools.",
  },
  {
    slug: "texas-city",
    name: "Texas City",
    headline: "I-45, on the southwest shore of Galveston Bay",
    metaDescription:
      "New construction in Texas City, TX. I-45, on the southwest shore of Galveston Bay. Tour with Natalie Pilkinton before you register at a builder model.",
    summary:
      "Lago Mar is the Texas City master plan with a current developer brochure that names builders, a price range, and Dickinson ISD schools. The full page is here and is also linked from Dickinson.",
  },
  {
    slug: "dickinson",
    name: "Dickinson",
    headline: "Dickinson ISD, next to Texas City",
    summary:
      "Lago Mar's information center is in Texas City, and the community site says students attend Dickinson ISD. The full page is filed under Texas City and linked here.",
  },
  {
    slug: "mont-belvieu",
    name: "Mont Belvieu",
    headline: "Barbers Hill ISD, near the Grand Parkway",
    summary:
      "Grand Oaks by Century Communities and Riceland by Autograph Homes both publish a from-price and Barbers Hill ISD. Perry Homes also publishes homes at Riceland.",
  },
  {
    slug: "huntsville",
    name: "Huntsville",
    headline: "Lennar community in Huntsville",
    summary:
      "The Reserve at Huntsville is a Lennar community. Lennar lists homes from $186,990. The Lennar page does not name a school district.",
  },
  {
    slug: "huffman",
    name: "Huffman",
    headline: "Lennar community in Huffman",
    summary:
      "Sila is a Lennar community in Huffman. Lennar lists homes from $132,990. The Lennar page does not name a school district.",
  },
  {
    slug: "rosenberg",
    name: "Rosenberg",
    headline: "US 59 and Finney Valley Road, Fort Bend County",
    summary:
      "Brookewater is the community on file. It is in Lamar CISD. The information center address is in Rosenberg 77471.",
  },
  {
    slug: "webster",
    name: "Webster",
    headline: "I-45 South and Bay Area Boulevard, Harris County",
    summary:
      "Midline is the community on file. Brookfield Residential and CDC Houston are the developers. It is in Clear Creek ISD, near Baybrook Mall.",
  },
];

export const newHomeRegions: { name: string; citySlugs: string[] }[] = [
  {
    name: "North Houston",
    citySlugs: ["conroe", "montgomery", "willis", "spring", "huntsville", "porter", "splendora", "new-caney", "humble"],
  },
  {
    name: "Northwest",
    citySlugs: ["tomball", "cypress", "magnolia", "waller"],
  },
  {
    name: "West/Katy",
    citySlugs: ["katy", "fulshear"],
  },
  {
    name: "Southwest/Fort Bend",
    citySlugs: ["sugar-land", "missouri-city", "richmond", "rosenberg"],
  },
  {
    name: "South/Brazoria",
    citySlugs: ["manvel", "pearland"],
  },
  {
    name: "Bay Area/Galveston",
    citySlugs: ["league-city", "texas-city", "dickinson", "webster"],
  },
  {
    name: "East",
    citySlugs: ["crosby", "dayton", "huffman", "mont-belvieu"],
  },
];

const communities: NewHomeCommunity[] = [
  {
    slug: "artavia",
    citySlug: "conroe",
    name: "ARTAVIA",
    developer: "AIRIA Development",
    address: "17590 Artavia Parkway, Conroe, TX 77302",
    location:
      "ARTAVIA is in Conroe and Montgomery County on SH 242, between I-45 North and US 59. The developer describes access to The Woodlands, Houston, I-45, US 59, and the Grand Parkway.",
    summary:
      "ARTAVIA is a 2,842-acre master-planned community that opened in 2019. AIRIA says about 6,500 homes are planned, and a 2026 community article said more than 1,700 homeowners were already there. Ten builders sell homes on 40-foot to 80-foot homesites.",
    priceNote:
      "A community article says home prices range from the mid $300s to $800 and up. The builder directory publishes section prices, including Lennar and David Weekley from the $350s and Jamestown Estate Homes from the $800s on 80-foot homesites. Those figures are the ones on the community site and change.",
    homes:
      "About 6,500 homes at completion. Homesites from 40 to 80 feet. The developer has reserved about 120 acres for commercial, mixed-use, and retail.",
    builders: [
      { name: "Beazer Homes", detail: "65-foot homesites, from the $480s" },
      { name: "Chesmar Homes", detail: "55-foot homesites, from the $370s" },
      { name: "David Weekley Homes", detail: "45-foot from the $350s, 50-foot from the $420s, 65-foot from the $550s" },
      { name: "Highland Homes", detail: "50-foot from the $390s, 60-foot from the $500s" },
      { name: "J. Patrick Homes", detail: "55-foot from the $490s, 70-foot from the $610s" },
      { name: "Jamestown Estate Homes", detail: "80-foot homesites, from the $800s" },
      { name: "Lennar", detail: "55-foot homesites, from the $350s" },
      { name: "Perry Homes", detail: "45-foot from the $400s, 50-foot from the $440s, 55-foot from the $550s" },
      { name: "Ravenna Homes", detail: "70-foot homesites, from the $650s" },
      { name: "Westin Homes", detail: "40-foot from the $460s, 60-foot from the $550s, 65-foot from the $740s" },
    ],
    amenities: [
      "Dapple Park, described as a 13-acre park with a five-acre lake, paddle boats, boardwalk, playground, splash pad, event lawn, and trails",
      "24/7 FitCenter, Palate Cafe, gathering rooms, and a lifestyle team",
      "Miles of trails and ARTscape installations",
      "Canopy Park, a second park the community said was under construction and planned to open in late fall 2026, with pickleball, a playground, a splash pad, and a pavilion",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "ARTAVIA says students attend Conroe ISD. A community article names San Jacinto Elementary, Grangerland Intermediate, Moorhead Junior High, and Caney Creek High School as nearby zoned schools. Conroe ISD has purchased land near Dapple Park for a future on-site school. Zoning can change. Confirm the address with the district.",
    sources: [
      { label: "ARTAVIA builders", url: "https://artaviatx.com/available-homes/builders/" },
      { label: "ARTAVIA FAQ", url: "https://artaviatx.com/frequently-asked-questions/" },
      { label: "ARTAVIA community comparison", url: "https://artaviatx.com/master-planned-communities-in-conroe-tx/" },
      { label: "ARTAVIA homepage", url: "https://artaviatx.com/" },
    ],
    faqs: [
      {
        question: "Who is building in ARTAVIA?",
        answer:
          "The ARTAVIA builder directory lists Beazer Homes, Chesmar Homes, David Weekley Homes, Highland Homes, J. Patrick Homes, Jamestown Estate Homes, Lennar, Perry Homes, Ravenna Homes, and Westin Homes. Starting prices on that page run from the $350s to the $800s depending on the builder and homesite width.",
      },
      {
        question: "What school district is ARTAVIA in?",
        answer:
          "ARTAVIA says it is served by Conroe ISD. The community has also said Conroe ISD purchased land near Dapple Park for a future on-site school. Named campuses in a community article are San Jacinto Elementary, Grangerland Intermediate, Moorhead Junior High, and Caney Creek High School. Confirm the lot with Conroe ISD.",
      },
      {
        question: "Where is ARTAVIA?",
        answer:
          "The sales address published by ARTAVIA is 17590 Artavia Parkway, Conroe, TX 77302. The community is on SH 242 in Montgomery County, between I-45 North and US 59.",
      },
    ],
  },
  {
    slug: "grand-central-park",
    citySlug: "conroe",
    name: "Grand Central Park",
    developer: "Johnson Development",
    address: "750 Grand Central Parkway, Conroe, TX 77304",
    location:
      "Johnson Development places Grand Central Park in Conroe, about five miles north of The Woodlands. The community describes shopping at 336 Marketplace and City Central, including the Hyatt Regency Hotel and Convention Center, as nearby.",
    summary:
      "Grand Central Park is a Johnson Development community in Conroe. The developer says only about 800 of more than 2,000 acres will be developed, with a large share left as woodland and lakes. A January 2026 Johnson Development note said builders had closed on more than 1,550 homes and that the final homesites had been released.",
    priceNote:
      "Johnson Development's community page says homes are priced from the low $330,000s to more than $1 million. The live builder directory starts higher on several sections, including Highland Homes 40-foot homesites from the $390s and Drees Custom Homes 60-foot homesites from the $530s. Use the builder's current price sheet.",
    homes:
      "Planned for 1,700 luxury homes, townhomes, and patio homes. Drees describes 60-foot villa plans at about 2,400 to 3,700 square feet. Johnson Development said the final 159 homesites, 45 to 60 feet wide, went to builders and that the last new homes were expected in the third or fourth quarter of 2027.",
    builders: [
      { name: "Highland Homes", detail: "40-foot from the $390s, 55-foot from the $480s" },
      { name: "Perry Homes", detail: "45-foot from the $440s, 50-foot from the $470s" },
      { name: "Westin Homes", detail: "45-foot from the $470s" },
      { name: "David Weekley Homes", detail: "55-foot from the $480s" },
      { name: "Drees Custom Homes", detail: "60-foot from the $530s, about 2,400 to 3,700 square feet" },
      { name: "Jamestown Estate Homes", detail: "Listed on the current builder directory" },
    ],
    amenities: [
      "The Lake House, a 13-acre amenity complex with an event lawn, resort-style pool, dog park, playground, pavilion, grand room, fitness center, and lake views",
      "Six lakes and miles of trails, with the developer describing more than 1,000 acres of woods",
      "336 Marketplace, which the developer says includes more than 250,000 square feet of retail, including Kroger, Dick's Sporting Goods, and Ulta",
    ],
    schoolDistrict: "Confirm with the district for the homesite",
    schools:
      "Grand Central Park's developer pages reviewed for this guide do not name a school district or campus list. The community is in Conroe. Ask the builder for the attendance zone and confirm it with the district before you rely on a school.",
    sources: [
      { label: "Grand Central Park builders", url: "https://www.grandcentralparktx.com/home-builders" },
      { label: "Drees at Grand Central Park", url: "https://www.grandcentralparktx.com/home-builders/432/drees-custom-homes" },
      { label: "Johnson Development community page", url: "https://www.johnsondevelopment.com/conroe-tx/mpc_grand_central_park" },
      {
        label: "Final homesites announcement",
        url: "https://www.johnsondevelopment.com/news/10349/grand-central-park-builders-receive-final-homesites",
      },
    ],
    faqs: [
      {
        question: "Is Grand Central Park still selling new homes?",
        answer:
          "Johnson Development said in January 2026 that the final homesites had been released to David Weekley Homes, Drees Custom Homes, Highland Homes, Perry Homes, and Westin Homes, and that the last new homes were expected in the third or fourth quarter of 2027. Inventory is the remaining homes, not a brand-new section.",
      },
      {
        question: "What is the price range at Grand Central Park?",
        answer:
          "Johnson Development has published a range from the low $330,000s to more than $1 million. The builder directory's section prices start around the $390s for Highland Homes and go to the $530s for Drees 60-foot homes. Prices change. Get the current sheet from each model.",
      },
      {
        question: "What amenities are open at Grand Central Park?",
        answer:
          "Johnson Development describes The Lake House as a 13-acre complex with a resort-style pool, fitness center, playground, dog park, event lawn, pavilion, and lake views, plus six lakes, trails, and 336 Marketplace retail.",
      },
    ],
  },
  {
    slug: "harpers-preserve",
    citySlug: "conroe",
    name: "Harper's Preserve",
    developer: "Sam Yager Incorporated",
    address: "About 1 mile east of I-45 on TX 242, Conroe, TX",
    location:
      "Sam Yager Incorporated places Harper's Preserve one mile east of I-45 on Texas 242 in the Conroe and Montgomery County area, north of The Woodlands.",
    summary:
      "Harper's Preserve is a gated master-planned community built around a 160-acre forested preserve. The developer describes about 2,100 single-family homes, two amenity centers, trails, Suchma Elementary inside the community, and a retail area called Harper's Downtown anchored by an H-E-B.",
    priceNote:
      "The developer project page says homes range from the low $300s to over $1.2 million. A third-party builder index has marked the master plan sold out, so treat new-home inventory as limited and ask which builders, if any, still have homes to sell.",
    homes:
      "About 2,100 single-family homes. A 2022 community contact sheet lists 40-foot through 80-foot homesites. The same developer page also mentions two multifamily communities.",
    builders: [
      { name: "Chesmar Homes", detail: "40-foot and 50-foot homesites on the 2022 community sheet" },
      { name: "Meritage Homes", detail: "40-foot, 50-foot, and 60-foot homesites on the 2022 community sheet" },
      { name: "M/I Homes", detail: "40-foot, 50-foot, and 80-foot homesites on the 2022 community sheet" },
      { name: "HistoryMaker Homes", detail: "50-foot homesites on the 2022 community sheet" },
      { name: "Empire Communities", detail: "60-foot homesites on the 2022 community sheet" },
      { name: "Shea Homes", detail: "60-foot homesites on the 2022 community sheet" },
      { name: "Drees Custom Homes", detail: "70-foot and 80-foot homesites on the 2022 community sheet" },
    ],
    amenities: [
      "160-acre forested preservation area",
      "Two amenity centers, which the developer calls the Pool Barn and Club Palmetto",
      "Trail system",
      "Harper's Downtown retail, described as anchored by an H-E-B",
    ],
    schoolDistrict: "Suchma Elementary is in the community. Confirm the full zone.",
    schools:
      "The developer says Harper's Preserve has its own public elementary school, Suchma Elementary. The project page does not publish the junior high and high school. Confirm the full attendance zone for the address.",
    sources: [
      { label: "Harper's Preserve association", url: "https://harperspreserve.com/" },
      { label: "Sam Yager project page", url: "https://syi.net/syi-projects/harpers-preserve/" },
      {
        label: "2022 builder contact sheet",
        url: "https://harperspreserve.com/sites/default/files/pdf/2023_Community_Contact_Information_(REV_12.21.2022).pdf",
      },
    ],
    faqs: [
      {
        question: "Is Harper's Preserve gated?",
        answer:
          "Yes. The property owners association and the developer both describe Harper's Preserve as a gated community surrounding a 160-acre forested preserve in the Conroe area.",
      },
      {
        question: "Who built homes in Harper's Preserve?",
        answer:
          "A community contact sheet revised in December 2022 lists Chesmar Homes, Meritage Homes, M/I Homes, HistoryMaker Homes, Empire Communities, Shea Homes, and Drees Custom Homes across 40-foot to 80-foot homesites. Ask whether any of those builders still have inventory.",
      },
      {
        question: "What school is inside Harper's Preserve?",
        answer:
          "Sam Yager Incorporated says the community has its own public elementary school, Suchma Elementary. Confirm junior high and high school zoning for the specific address.",
      },
    ],
  },
  {
    slug: "evergreen",
    citySlug: "conroe",
    name: "Evergreen",
    developer: "Shea Homes",
    address: "Northwest corner of FM 242 and FM 1314, Conroe, TX",
    location:
      "The Evergreen homepage says the community is a 740-acre Shea Homes community at the northwest corner of FM 242 and FM 1314 in Conroe. From I-45, the connect page says to take FM 242 east and proceed 5 miles. Evergreen is on the left. Shea lists The Arbor amenity village at 16305 Gulf Coast Road, Conroe, TX 77302, and a Trilogy model gallery at 16135 Reunion Rd., Conroe, TX 77302.",
    summary:
      "Evergreen is Shea Homes' 740-acre master-planned community in Conroe, at FM 242 and FM 1314. The community map says about 2,000 homes at completion, on homesites from 40 feet to 70 feet, with Shea Homes, Perry Homes, Highland Homes, and Chesmar Homes. Toll Brothers lists a coming-soon section here, anticipated in the mid $500s. Trilogy Evergreen is the 55+ section Shea calls Converde on the builders page.",
    priceNote:
      "Trilogy Evergreen is priced from $334,950. Shea Homes lists the 40-foot collection from $334,990, the 45-foot from $361,990, the 50-foot from $386,990, the 55-foot from $439,990, the 60-foot from $505,990, and the 70-foot from $605,990. Highland Homes lists the Portofino plan starting at $346,990. Chesmar lists the 40-foot collection from $350,000 and the 60-foot collection from $490,000. Perry Homes lists the 50-foot section from the $440s and the 70-foot section from the $670s. Prices change.",
    homes:
      "740 acres and about 2,000 homes at completion. First-phase homesites are 40, 45, 50, 55, 60, and 70 feet. The community map says more than 100 acres are devoted to parks, green space, and amenities. The builders page says model homes are open daily.",
    builders: [
      {
        name: "Chesmar Homes",
        detail:
          "40-foot collection from $350,000, about 1,683 to 2,630 square feet. 60-foot collection from $490,000, about 2,637 to 3,636 square feet. The 60-foot page says final opportunities. Model address 16339 Sheridan River Trail, Conroe, TX 77302. Chesmar says Conroe ISD.",
      },
      {
        name: "Highland Homes",
        detail:
          "Model at 12990 Soaring Forest Dr, Conroe, TX 77302. The Portofino plan is listed starting at $346,990. The Evergreen page shows a banner that says Up to $50K in Savings and does not print the terms.",
      },
      {
        name: "Perry Homes",
        detail:
          "50-foot section from the $440s, about 2,100 to 3,100 square feet. 70-foot section from the $670s, about 2,800 to 5,300 square feet.",
      },
      {
        name: "Shea Homes",
        detail:
          "40-foot from $334,990, about 1,529 to 2,588 square feet. 45-foot from $361,990, about 1,741 to 2,978 square feet. 50-foot from $386,990, about 1,802 to 3,023 square feet. 55-foot from $439,990, about 2,110 to 3,576 square feet. 60-foot from $505,990, about 2,671 to 4,136 square feet. 70-foot from $605,990, about 3,086 to 4,838 square feet. The Evergreen incentives page said no current incentives were available. Ask Natalie about current incentives.",
      },
      {
        name: "Trilogy Evergreen",
        detail:
          "Shea's 55+ section, also called Converde on the Evergreen builders page. Priced from $334,950, about 1,514 to 2,524 square feet, single story. Model gallery at 16135 Reunion Rd., Conroe, TX 77302. The collection pages print Founders Circle credits of $20,000, $25,000, and $35,000.",
      },
      {
        name: "Toll Brothers",
        detail:
          "Coming soon, checked December 10, 2026. Anticipated in the mid $500s, about 3,078 to 3,634 square feet. Sales address 12433 Everleaf Ln, Conroe, TX 77302. Conroe ISD, with Mittie J. Campbell Elementary on site and The Arbor amenity complex. No Year-End Savings Event was listed. Ask Natalie about current incentives.",
      },
    ],
    amenities: [
      "The Arbor amenity village at 16305 Gulf Coast Road, with a clubhouse, playground, pickleball courts, and event space",
      "Resort-style pool and splash pad",
      "Curiosity Park",
      "The Sandlot whiffleball field",
      "Bark Avenue Dog Park, named on the amenities page",
      "Trails, and more than 100 acres of parks, green space, and amenities",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "The Evergreen education page says Mittie J. Campbell Elementary is now open on site. It also lists Grangerland Intermediate, Moorhead Junior High, and Caney Creek High. The page says enrollment and boundaries are subject to change.",
    sources: [
      { label: "Evergreen homepage", url: "https://evergreen-texas.com/" },
      { label: "Evergreen builders", url: "https://evergreen-texas.com/our-builders/" },
      { label: "Evergreen community map", url: "https://evergreen-texas.com/community-map/" },
      { label: "Evergreen amenities", url: "https://evergreen-texas.com/amenities/" },
      { label: "Evergreen schools", url: "https://evergreen-texas.com/education/" },
      { label: "Evergreen directions", url: "https://evergreen-texas.com/connect/" },
      { label: "Evergreen builder incentives", url: "https://evergreen-texas.com/builder-incentives/" },
      { label: "Shea Homes at Evergreen", url: "https://www.sheahomes.com/new-homes/texas/houston-area/conroe/evergreen" },
      { label: "Trilogy Evergreen", url: "https://www.sheahomes.com/new-homes/texas/houston-area/conroe/trilogy-evergreen" },
      { label: "Perry Homes at Evergreen", url: "https://www.perryhomes.com/new-homes/texas/houston/evergreen" },
      { label: "Highland Homes at Evergreen", url: "https://www.highlandhomes.com/houston/conroe/evergreen" },
      { label: "Chesmar Homes Evergreen 40s", url: "https://www.chesmar.com/texas/houston-new-homes/conroe/evergreen-40s/" },
      { label: "Chesmar Homes Evergreen 60s", url: "https://www.chesmar.com/texas/houston-new-homes/conroe/evergreen-60s/" },
      { label: "Chesmar Homes incentives", url: "https://www.chesmar.com/incentives/" },
      { label: "Toll Brothers at Evergreen", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Evergreen" },
    ],
    faqs: [
      {
        question: "Where is Evergreen?",
        answer:
          "Evergreen publishes its location as the northwest corner of FM 242 and FM 1314 in Conroe. From I-45, take FM 242 east about 5 miles. The community is on the left.",
      },
      {
        question: "What do new homes in Evergreen cost?",
        answer:
          "Shea Homes lists collections from $334,990, and Trilogy Evergreen from $334,950. Highland, Chesmar, and Perry publish their own starting prices on their Evergreen pages. Toll Brothers lists a coming-soon section anticipated in the mid $500s. Confirm the homesite.",
      },
      {
        question: "What schools does Evergreen name?",
        answer:
          "Conroe ISD. The education page says Mittie J. Campbell Elementary is open on site, and it lists Grangerland Intermediate, Moorhead Junior High, and Caney Creek High. Boundaries can change.",
      },
    ],
  },
  {
    slug: "stewarts-ranch",
    citySlug: "conroe",
    name: "Stewart's Ranch",
    developer: "Meritage Homes",
    address: "1514 Hughes Ranch Ct, Conroe, TX 77301",
    location:
      "Meritage Homes says Stewart's Ranch is off SH 336 in Conroe, with access to I-45. The sales office is 1514 Hughes Ranch Ct, Conroe, TX 77301. Sunday hours are 12:00 PM to 6:00 PM. Monday through Saturday hours are 10:00 AM to 6:00 PM.",
    summary:
      "Stewart's Ranch is a Meritage Homes community in Conroe. The builder page says homes are priced from $319,540, and from the low $300s. It describes a future playground and pavilion, and it points buyers to the nearby 201-acre Carl Barton Jr. park.",
    priceNote:
      "Meritage Homes says new homes in Conroe at Stewart's Ranch are priced from $319,540, and from the low $300s. Prices change.",
    homes:
      "Meritage lists floor plans from The Greenville at 1,654 square feet, with 3 bedrooms and 2 bathrooms, through larger plans including The Cedar at 3,176 square feet. The page does not name a separate developer.",
    builders: [
      {
        name: "Meritage Homes",
        detail:
          "Priced from $319,540. Plans on the page include The Greenville at 1,654 square feet and The Cedar at 3,176 square feet. Sales office at 1514 Hughes Ranch Ct, Conroe, TX 77301.",
      },
    ],
    amenities: [
      "Future playground and pavilion, as the Meritage page describes them",
      "The page points to the nearby 201-acre Carl Barton Jr. park",
      "The page map lists Bozman Intermediate School. It does not name a school district.",
    ],
    schoolDistrict: "",
    schools:
      "The Meritage page does not name a school district. Its map lists Bozman Intermediate School. Confirm the address with the district.",
    sources: [
      { label: "Stewart's Ranch, Meritage Homes", url: "https://www.meritagehomes.com/state/tx/houston/stewarts-ranch" },
      {
        label: "Meritage Homes Houston sales-event disclaimer",
        url: "https://www.meritagehomes.com/company/legal/national-sales-event-disclaimers",
      },
    ],
    faqs: [
      {
        question: "Where is Stewart's Ranch?",
        answer:
          "The Meritage sales office is 1514 Hughes Ranch Ct, Conroe, TX 77301. The page says the community is off SH 336, with access to I-45.",
      },
      {
        question: "What do homes at Stewart's Ranch cost?",
        answer:
          "Meritage says the community is priced from $319,540, and from the low $300s. That is the builder's advertised price. Confirm the homesite.",
      },
      {
        question: "Does Meritage name the schools?",
        answer:
          "The Stewart's Ranch page does not name a school district. The map on that page lists Bozman Intermediate School. Confirm the lot with the district before you rely on a campus.",
      },
    ],
  },
  {
    slug: "cielo",
    citySlug: "conroe",
    name: "Cielo",
    developer: "The Signorelli Co.",
    address: "Off Airport Road, Conroe, TX 77303",
    location:
      "Cielo is just off Airport Road in Conroe, with access to I-45 and Loop 336. First America Homes gives these directions: I-45 North to Exit 90 (League Line Road), right on League Line for 2.5 miles, left on FM 1484 for about 1.5 miles, then right on Airport Boulevard. Cielo is on the left.",
    summary:
      "Cielo is a Signorelli Company community just off Airport Road in Conroe. The community site says it covers more than 256 acres, with 837 single-family homes planned. CastleRock Communities, Brohn Homes, DRB Homes, and First America Homes sell homes. The Village at Cielo by Invitation Homes is a build-to-rent section. CastleRock's page calls the amenity center future. The Cielo gallery already shows The Landing, so this page follows the community's own amenity list. The July 2026 community information sheet lists a $650 annual HOA assessment managed by Inframark, a $650 HOA cap fee, and a $275 transfer fee. That sheet also lists a 2026 estimated total tax rate of 2.929900, including Airport Road MUD at 1.3500, and says the tax rates are estimates. Confirm the rate for the homesite.",
    priceNote:
      "Builder pages checked December 9, 2026 list homes from $221,990 (CastleRock), from $232,990 (DRB), from the $240s (Brohn), and from $249,427 (First America). Prices change.",
    homes:
      "More than 256 acres, with 837 single-family homes planned. The for-sale models on the community site are on Flight Deck Court. The Village at Cielo by Invitation Homes is lease only, at 11005 Inflow Drive.",
    builders: [
      {
        name: "CastleRock Communities",
        detail:
          "Model at 10610 Flight Deck Ct. The builder page says homes start at $221,990, and the embedded listing data on that page runs from $221,990 to $355,502. No current promotion text was retrieved from the CastleRock site. Ask Natalie about current incentives.",
      },
      {
        name: "Brohn Homes",
        detail:
          "Traditions collection on 40-foot homesites. Model at 10602 Flight Deck Ct. Starting in the $240s. Plans run from the Cielo 1657 at $244,990 (1,657 square feet) to the Cielo 3007 at $324,990. The page lists five quick move-ins from $269,990 to $329,990, marked December 2026.",
      },
      {
        name: "DRB Homes",
        detail:
          "Model at 10606 Flight Deck Ct. Homes from $232,990 on 50-foot homesites, about 1,550 to 2,740 square feet, with 3 to 5 bedrooms. Quick move-ins on the page: 11721 Airspeed Dr at $249,990, 11819 Stratosphere St at $254,990, and 11834 Stratosphere St at $264,990.",
      },
      {
        name: "First America Homes",
        detail:
          "Model at 10607 Flight Deck Ct. Homes from $249,427. Six floor plans, about 1,556 to 2,416 square feet, with 3 to 6 bedrooms. Available homes on Avian Avenue are listed from $249,427 to $352,317.",
      },
      {
        name: "Invitation Homes",
        detail:
          "The Village at Cielo is build-to-rent and lease only, at 11005 Inflow Dr. Listed from $1,899 a month all-in, with 3 to 5 bedrooms. These homes are for lease, not for sale. Ask Natalie about current incentives.",
      },
    ],
    amenities: [
      "Walking paths, about 10 miles as the community site lists them",
      "Green spaces and lakes",
      "On-site elementary school",
      "The Landing amenity park, with a playground, covered pavilion, dog park, pickleball courts, and an activity lawn",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "The community information sheet, as of July 2026, lists Bartlett Elementary (Pre-K through 4th, on site), Anderson Elementary (Pre-K through 4th), Bozman Intermediate (5th through 6th), Stockton Junior High (7th through 8th), and Conroe High School (9th through 12th). Confirm the lot with Conroe ISD.",
    sources: [
      { label: "Cielo community site", url: "https://www.cieloconroe.com/" },
      {
        label: "Cielo community information sheet, July 2026",
        url: "https://www.cieloconroe.com/uploads/Cielo_CommunityInformation_06172026_Proof1.pdf",
      },
      { label: "CastleRock at Cielo", url: "https://www.c-rock.com/community/texas/houston/cielo" },
      { label: "Brohn Homes at Cielo", url: "https://brohnhomes.com/communities/texas/houston/conroe/cielo/" },
      {
        label: "DRB Homes at Cielo",
        url: "https://www.drbhomes.com/drbhomes/find-your-home/communities/texas/houston/cielo/overview",
      },
      { label: "First America Homes at Cielo", url: "https://www.firstamericahomes.com/new-homes/tx/conroe/cielo/" },
      { label: "Invitation Homes at Cielo", url: "https://www.invitationhomes.com/communities/houston/cielo/" },
    ],
    faqs: [
      {
        question: "Who builds in Cielo?",
        answer:
          "CastleRock Communities, Brohn Homes, DRB Homes, and First America Homes build homes for sale. The Village at Cielo by Invitation Homes is a build-to-rent section.",
      },
      {
        question: "What do homes in Cielo start at?",
        answer:
          "Builder pages checked December 9, 2026 list homes from $221,990 (CastleRock), from $232,990 (DRB), from the $240s (Brohn), and from $249,427 (First America). Prices change.",
      },
      {
        question: "What schools serve Cielo?",
        answer:
          "Conroe ISD. The community information sheet lists Bartlett Elementary (on site), Anderson Elementary, Bozman Intermediate, Stockton Junior High, and Conroe High School. Confirm the lot with the district.",
      },
      {
        question: "What amenities does Cielo have?",
        answer:
          "The community site lists miles of walking paths, green spaces, lakes, an on-site elementary school, and The Landing amenity park with a playground, covered pavilion, dog park, pickleball courts, and an activity lawn.",
      },
      {
        question: "What are the HOA fees in Cielo?",
        answer:
          "The community information sheet lists a $650 annual HOA assessment managed by Inframark, a $650 HOA cap fee, and a $275 transfer fee. The same sheet lists a 2026 estimated total tax rate of 2.929900, including Airport Road MUD at 1.3500, and says tax rates are estimates. Confirm the homesite.",
      },
    ],
  },
  {
    slug: "madeley-creek-preserve",
    citySlug: "conroe",
    name: "Madeley Creek Preserve",
    developer: "Beazer Homes and D.R. Horton",
    address: "2112 Madeley Creek Drive, Conroe, TX 77304",
    location:
      "Beazer Homes publishes 2112 Madeley Creek Drive, Conroe, TX 77304. D.R. Horton publishes 7235 Rolling Valley Lane, Conroe, TX 77304. D.R. Horton's community URL spells the name Madely Creek.",
    summary:
      "Madeley Creek Preserve is in Conroe, with homes from Beazer Homes and D.R. Horton. D.R. Horton labels its section Coming Soon. The builder pages do not name a separate developer. A November 2026 Montgomery County MUD 138 financial statement, which is not a builder page, names Beazer Homes Texas, L.P. Ask Natalie to confirm the developer. Beazer's HOA information lists a $1,000 annual fee managed by Goodwin & Co. and a tax rate of 2.87%. Confirm both before you rely on them.",
    priceNote:
      "D.R. Horton lists homes from $274,990. Beazer Homes lists homes from $289,990. Those figures were on the builder pages checked December 9, 2026. Prices change.",
    homes:
      "Builder pages do not publish acreage or a lot count. A November 2026 MUD 138 financial statement describes 104 single-family lots on about 26 acres. An EHRA engineering description says the site is about 53.4 acres. Those figures are not on the builder pages. Ask Natalie. The homesite width also conflicts: Beazer's HOA document dated November 23, 2026 says 60-foot homesites in the header, and a Beazer feature sheet linked from the page says 45-foot homesites. Confirm the width with Beazer.",
    builders: [
      {
        name: "Beazer Homes",
        detail:
          "Sales address 2112 Madeley Creek Drive, Conroe, TX 77304. Homes from $289,990, with 3 to 4 bedrooms, 2 to 3 bathrooms, and about 1,767 to 2,501 square feet. Plans on the page: Maxwell $289,990, Quintera $295,990, Abilene $315,990, Meridian $322,990, and Alder $328,990. The page says Beazer Homes is now part of Dream Finders Homes. No promotion was published on the Madeley Creek Preserve page. Ask Natalie about current incentives.",
      },
      {
        name: "D.R. Horton",
        detail:
          "7235 Rolling Valley Lane, Conroe, TX 77304. The page is labeled Coming Soon, Express Series, from $274,990, from 1,409 square feet, with 3 to 4 bedrooms and 2 to 3 bathrooms. Homes listed: 7412 Forest Stream Ct at $295,990, 7416 Forest Stream Ct at $274,990, and 7420 Forest Stream Ct at $324,990. Plans run from the Baxter in the $275s (1,409 square feet) to the Pierce in the $326s (2,336 square feet).",
      },
    ],
    amenities: [
      "Walking trails, which Beazer says are coming soon as a scenic network",
      "Community park and HOA landscaping",
      "Playground on the Horton page",
    ],
    schoolDistrict: "Willis ISD",
    schools:
      "The district is Willis ISD on the Beazer and D.R. Horton pages. The campus names do not match. Beazer's HOA document lists Eddie Ruth Lagway Elementary, Calfee Middle School, and Willis High School. The Beazer school block and the D.R. Horton page list Turner Elementary (Pre-K through 5th), Brabham Middle School (6th through 8th), and Willis High School (9th through 12th). Confirm the zoned campuses with Willis ISD.",
    sources: [
      { label: "Beazer Homes, Madeley Creek Preserve", url: "https://www.beazer.com/houston-TX/conroe/madeley-creek" },
      { label: "D.R. Horton, Madeley Creek", url: "https://www.drhorton.com/texas/houston/conroe/madely-creek" },
    ],
    faqs: [
      {
        question: "Who builds in Madeley Creek Preserve?",
        answer: "Beazer Homes and D.R. Horton. D.R. Horton labels its section Coming Soon.",
      },
      {
        question: "What do homes in Madeley Creek Preserve start at?",
        answer:
          "On December 9, 2026, D.R. Horton listed homes from $274,990 and Beazer listed homes from $289,990. Prices change.",
      },
      {
        question: "What school district is Madeley Creek Preserve in?",
        answer:
          "Willis ISD. Builder documents list different elementary and middle school names, so confirm the zoned campuses with Willis ISD.",
      },
      {
        question: "What are the HOA dues in Madeley Creek Preserve?",
        answer:
          "Beazer's HOA information lists a $1,000 annual fee managed by Goodwin & Co., covering the community park, landscaped walking trails, and landscaping. The same information lists a tax rate of 2.87%. Confirm both.",
      },
      {
        question: "How wide are the homesites in Madeley Creek Preserve?",
        answer:
          "The documents do not agree. Beazer's HOA document header says 60-foot homesites. A Beazer feature sheet linked from the page says 45-foot homesites. Confirm the homesite with Beazer.",
      },
    ],
  },
  {
    slug: "hills-of-westlake",
    citySlug: "conroe",
    name: "Hills of Westlake",
    developer: "D.R. Horton",
    address: "602 Paisley Harbor Court, Conroe, TX 77304",
    location:
      "602 Paisley Harbor Court, Conroe, TX 77304. D.R. Horton says Hills of Westlake is off Highway 105, minutes from Lake Conroe, with access to Interstate 45. The page does not name a developer separate from D.R. Horton.",
    summary:
      "Hills of Westlake is in Final Opportunities. D.R. Horton's page shows 0 homes for sale and two homes under contract. Ask Natalie about current availability before you plan a visit. It is a Tradition Series community off Highway 105 in Conroe, minutes from Lake Conroe. The description says the community will include a large pool, playground, and walking trails. D.R. Horton does not publish HOA dues or a tax rate. Ask Natalie.",
    priceNote:
      "D.R. Horton lists homes from $323,990. The page says Final Opportunities, with 0 homes for sale and two homes under contract. Ask Natalie about current availability. Prices were checked December 9, 2026 and they change.",
    homes:
      "Floor plans from about 1,612 to 2,766 square feet, one and two stories, with 3 to 5 bedrooms. The page says 0 homes for sale. Two homes are shown under contract, at 437 Summerset Landing Ct and 611 Paisley Harbor Ct. Lot width is not stated in the page text. Ask Natalie.",
    builders: [
      {
        name: "D.R. Horton",
        detail:
          "Tradition Series. Homes from $323,990, with 3 to 5 bedrooms, 2 to 3 bathrooms, a 2-car garage, and plans from 1,612 square feet. The description says floor plans run about 1,620 to 2,733 square feet. Plans on the page include Opal in the $324s (1,612), Pearl in the $334s (1,859), Onyx in the $349s (2,060), Garnet in the $356s (2,243), Amethyst in the $360s (2,258), Emerald in the $360s (2,255), Tourmaline in the $386s (2,596), and Sapphire in the $400s (2,766). The page says 0 homes for sale.",
      },
    ],
    amenities: [
      "Park",
      "Pool",
      "Cabana",
      "Playground",
      "Sidewalks",
      "Community pier",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "D.R. Horton says students attend Conroe ISD schools, all less than 4 miles away. The page lists Gordon Reed Elementary (Pre-K through 6th, 3.4 miles), Peet Junior High (7th through 8th, 2.6 miles), and Conroe High School (9th through 12th, 3.8 miles). Confirm the lot with Conroe ISD.",
    sources: [
      { label: "D.R. Horton, Hills of Westlake", url: "https://www.drhorton.com/texas/houston/conroe/hills-of-westlake" },
    ],
    faqs: [
      {
        question: "Who builds in Hills of Westlake?",
        answer: "D.R. Horton, in the Tradition Series. The page does not name a separate developer.",
      },
      {
        question: "Is Hills of Westlake still for sale?",
        answer:
          "D.R. Horton labels the community Final Opportunities. On December 9, 2026 the page showed 0 homes for sale and two homes under contract, at 437 Summerset Landing Ct and 611 Paisley Harbor Ct. Ask Natalie about current availability.",
      },
      {
        question: "What do homes in Hills of Westlake start at?",
        answer:
          "D.R. Horton lists homes from $323,990, with floor plans from about 1,612 to 2,766 square feet. That was the published range on December 9, 2026. Prices change, and inventory may already be under contract.",
      },
      {
        question: "Where is Hills of Westlake?",
        answer:
          "602 Paisley Harbor Court, Conroe, TX 77304, off Highway 105, minutes from Lake Conroe, with access to I-45.",
      },
      {
        question: "What schools serve Hills of Westlake?",
        answer:
          "Conroe ISD. D.R. Horton lists Gordon Reed Elementary, Peet Junior High, and Conroe High School. Confirm the lot with the district.",
      },
      {
        question: "What amenities are in Hills of Westlake?",
        answer:
          "D.R. Horton lists an HOA, park, pool, cabana, playground, sidewalks, and a community pier. HOA dues and the tax rate are not published. Ask Natalie.",
      },
    ],
  },
  {
    slug: "silverthorne",
    citySlug: "conroe",
    name: "Silverthorne",
    developer: "D.R. Horton",
    address: "4212 Marigold Meadows Ct., Conroe, TX 77303",
    location:
      "4212 Marigold Meadows Ct., Conroe, TX 77303. D.R. Horton says Silverthorne is at FM 1484 and E. Wally Wilkerson Parkway, about 3 miles east of I-45. The page does not name a developer separate from D.R. Horton.",
    summary:
      "Silverthorne is now selling. D.R. Horton calls it a Tradition Series community and its newest flagship in Conroe, at FM 1484 and E. Wally Wilkerson Parkway, about 3 miles east of I-45. Acreage, a planned home count, HOA dues, and the tax rate are not on the official pages. Ask Natalie. A third-party home count is not used on this page.",
    priceNote:
      "D.R. Horton lists homes from $244,990, and says floor plans range in price from the $230s to $500s. A landing page says new homes from the $300s. Checked December 9, 2026. Prices change.",
    homes:
      "The page said 29 homes for sale, with some marked under contract. Plans start at 1,156 square feet, with 3 to 6 bedrooms, 2 to 3.5 bathrooms, and 2 to 4 car garages, in one and two stories. The page says homesite lots of all sizes. D.R. Horton's photo folders use 50-foot and 60-foot names. Confirm the section. Plans on the page run from the Atlanta in the $245s to the Diamond in the $500s.",
    builders: [
      {
        name: "D.R. Horton",
        detail:
          "Tradition Series, now selling, at 4212 Marigold Meadows Ct., Conroe, TX 77303. Homes from $244,990. The description says floor plans range from the $230s to $500s. HOA dues and the tax rate are not published. Ask Natalie.",
      },
    ],
    amenities: [
      "Resort-style pool and an amenity center",
      "Playgrounds and pickleball courts",
      "Community fire pit, outdoor fitness equipment, ponds, and nature walking trails",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "D.R. Horton lists Bartlett Elementary (kindergarten through 4th), Bozman Intermediate (5th through 6th), Stockton Junior High (7th through 8th), and Conroe High School (9th through 12th). A landing page says Bartlett Elementary opened for the 2024-2025 school year. Confirm the lot with Conroe ISD.",
    sources: [
      { label: "D.R. Horton, Silverthorne", url: "https://www.drhorton.com/texas/houston/conroe/silverthorne" },
      { label: "D.R. Horton, Silverthorne landing page", url: "https://www.drhorton.com/texas/houston/conroe/silverthornetx" },
    ],
    faqs: [
      {
        question: "Where is Silverthorne?",
        answer:
          "At FM 1484 and E. Wally Wilkerson Parkway in Conroe, about 3 miles east of I-45. The published address is 4212 Marigold Meadows Ct., Conroe, TX 77303.",
      },
      {
        question: "What do homes in Silverthorne start at?",
        answer:
          "D.R. Horton lists homes from $244,990, and says floor plans range in price from the $230s to $500s. A landing page says new homes from the $300s. Prices change.",
      },
      {
        question: "What amenities does Silverthorne have?",
        answer:
          "D.R. Horton lists a resort-style pool, an amenity center, playgrounds, pickleball courts, a community fire pit, outdoor fitness equipment, ponds, and nature walking trails.",
      },
      {
        question: "What schools serve Silverthorne?",
        answer:
          "Conroe ISD. D.R. Horton lists Bartlett Elementary, Bozman Intermediate, Stockton Junior High, and Conroe High School. Confirm the lot with the district.",
      },
      {
        question: "Are HOA dues published for Silverthorne?",
        answer: "No. D.R. Horton does not print HOA dues or a tax rate for Silverthorne. Ask Natalie.",
      },
    ],
  },
  {
    slug: "stonebrooke",
    citySlug: "conroe",
    name: "Stonebrooke",
    developer: "Starlight Homes, an Ashton Woods company",
    address: "9116 Stonebrooke Chase Dr, Conroe, TX 77303",
    location:
      "The sales office is 9116 Stonebrooke Chase Dr, Conroe, TX 77303. Starlight Homes says Stonebrooke is near Highway 59 and Interstate 45. The page does not name a developer separate from Starlight Homes.",
    summary:
      "Stonebrooke is a Starlight Homes community in Conroe. Starlight Homes is an Ashton Woods company. The page is written for move-in ready homes and, on December 9, 2026, listed six homes marked Ready Now. Starlight lists a neighborhood park. The page says Stonebrooke may include a municipal utility district, along with HOA costs that fund the roads and amenities, and it does not print the amounts. Ask Natalie.",
    priceNote:
      "Starlight Homes lists six move-in ready homes from $209,990 to $274,800 (December 2026). The page header shows a monthly payment and does not publish one community starting list price. Prices change.",
    homes:
      "Six homes were marked Ready Now on December 9, 2026. Starlight lists 3 to 4 bedroom plans from 1,412 to 2,258 square feet, one and two stories, with 2 to 3 bathrooms and a 2-car garage. Plan names on the page: Odyssey (1,412), Athena (1,499), Voyager (1,826), Discovery (2,121), and Magellan (2,258).",
    builders: [
      {
        name: "Starlight Homes",
        detail:
          "An Ashton Woods company. Sales office at 9116 Stonebrooke Chase Dr, Conroe, TX 77303. The header shows a payment starting at $1,564 a month and does not publish one starting list price. Ready Now homes on December 9, 2026: 9510 Travertine Ct reduced from $262,790 to $209,990; 9350 Boulder Blvd reduced from $313,500 to $224,990; 9108 Stonebrooke Chase Dr reduced from $265,800 to $234,990; 9120 Stonebrooke Chase Dr reduced from $272,000 to $239,990; 9112 Stonebrooke Chase Dr reduced from $289,500 to $259,990; and 9380 Boulder Blvd at $274,800. The FAQ mentions $0 down payment options for eligible buyers and does not print the terms. Ask Natalie.",
      },
    ],
    amenities: ["A neighborhood park, which is the amenity Starlight Homes lists"],
    schoolDistrict: "Confirm zoning with Conroe ISD",
    schools:
      "Starlight's Explore Your Area list names nearby schools with distances. It does not call them the zoned schools, and it does not name a district. The nearby names are Bartlett Elementary (3.1 miles), Stockton Junior High (3.9 miles), Bozman Intermediate (4.1 miles), Conroe High School 9th Grade Campus (7.7 miles), and Conroe High School (10.1 miles). Confirm zoning with Conroe ISD. This page does not rate schools.",
    sources: [
      { label: "Starlight Homes, Stonebrooke", url: "https://www.starlighthomes.com/houston/stonebrooke" },
    ],
    faqs: [
      {
        question: "Who builds in Stonebrooke?",
        answer: "Starlight Homes, an Ashton Woods company. The page does not name a separate developer.",
      },
      {
        question: "Are there move-in ready homes in Stonebrooke?",
        answer:
          "Yes. On December 9, 2026 Starlight Homes listed six homes marked Ready Now, priced from $209,990 to $274,800. Inventory changes.",
      },
      {
        question: "What sizes are Stonebrooke homes?",
        answer: "Starlight lists three to four bedroom homes from 1,412 to 2,258 square feet.",
      },
      {
        question: "What amenities does Stonebrooke have?",
        answer: "Starlight lists a neighborhood park.",
      },
      {
        question: "What schools serve Stonebrooke?",
        answer:
          "Starlight lists nearby schools with distances and does not label them as the zoned schools. Confirm zoning with Conroe ISD. The nearby names on the page are Bartlett Elementary, Stockton Junior High, Bozman Intermediate, the Conroe High School 9th Grade Campus, and Conroe High School.",
      },
      {
        question: "What are the HOA dues in Stonebrooke?",
        answer:
          "Starlight says Stonebrooke may include a municipal utility district, along with HOA costs that fund the roads and amenities. The page does not print the amounts. Ask Natalie.",
      },
    ],
  },
  {
    slug: "pine-rock-south",
    citySlug: "conroe",
    name: "Pine Rock South",
    developer: "K. Hovnanian Homes",
    address: "Crockett Martin Road, Conroe, TX 77306",
    location:
      "K. Hovnanian's page data lists the street address as Crockett Martin Road, Conroe, TX 77306. The community is offered by K. Hovnanian of Houston II, L.L.C. It is not Steward Estates, which is a different K. Hovnanian community in Conroe.",
    summary:
      "Pine Rock South is coming soon. K. Hovnanian says it is a community of new-construction homes coming soon to Conroe, on Crockett Martin Road, with an interest list. Homes are listed from the low $500s on homesites up to 1 acre. The page says low taxes and no MUD tax, and it does not print a tax rate or HOA dues. Ask Natalie. The builder page did not publish a usable photograph of this community. Images there are labeled as other communities or as stock, so this page does not use them.",
    priceNote:
      "K. Hovnanian lists single-family homes from the low $500s. The community is coming soon. That wording was on the page checked December 9, 2026. Prices change.",
    homes:
      "Coming soon. Single-family homes from the low $500s. The page says homesites up to 1 acre, and also says oversized homesites just under 1 acre. It lists 4 floor plans of up to 2 stories, 5 bedrooms, 4.5 bathrooms, and 3-car or 4-car garages. Select plans feature an extra suite. Interior looks named on the page are Loft, Farmhouse, and Classic.",
    builders: [
      {
        name: "K. Hovnanian Homes",
        detail:
          "Coming soon on Crockett Martin Road, offered by K. Hovnanian of Houston II, L.L.C. Single-family homes from the low $500s. The page says low taxes and no MUD tax and does not print a figure. HOA dues are not published. Ask Natalie. No community-specific promotion was published. Ask Natalie about current incentives.",
      },
    ],
    amenities: [
      "Ask Natalie what is planned. The coming-soon page does not publish an amenity list.",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "K. Hovnanian says Pine Rock South is zoned to Conroe ISD and lists Creighton Elementary, Veterans Memorial Intermediate, Moorhead Junior High, and Caney Creek High School. Confirm the lot with Conroe ISD. This page does not publish school ratings.",
    sources: [
      {
        label: "K. Hovnanian, Pine Rock South",
        url: "https://www.khov.com/new-construction-homes/texas/conroe/pine-rock-south/",
      },
    ],
    faqs: [
      {
        question: "What is Pine Rock South?",
        answer:
          "A K. Hovnanian Homes community coming soon on Crockett Martin Road in Conroe, with homes on homesites up to 1 acre. The page says the homesites are also just under 1 acre. Join the builder's interest list, or ask Natalie to watch it with you.",
      },
      {
        question: "What do homes in Pine Rock South start at?",
        answer: "K. Hovnanian lists single-family homes from the low $500s. The community is coming soon, so that figure can change.",
      },
      {
        question: "What schools serve Pine Rock South?",
        answer:
          "Conroe ISD. K. Hovnanian lists Creighton Elementary, Veterans Memorial Intermediate, Moorhead Junior High, and Caney Creek High School. Confirm the lot with the district.",
      },
      {
        question: "Is there a MUD tax in Pine Rock South?",
        answer:
          "K. Hovnanian says the community has low taxes and no MUD tax. The page does not print a tax rate, and it does not publish HOA dues. Ask Natalie.",
      },
    ],
  },
  {
    slug: "woodforest",
    citySlug: "montgomery",
    name: "Woodforest",
    developer: "Johnson Development",
    address: "251 Central Pine Street, Montgomery, TX 77316",
    location:
      "Woodforest is in Montgomery, about six miles south of Lake Conroe and about five miles north of The Woodlands, according to Johnson Development.",
    summary:
      "Woodforest is a Johnson Development master-planned community on about 3,000 acres. The developer says it is planned for 5,500 homes, with prices from the low $300,000s, and that it includes the Bonterra 55+ section by Taylor Morrison and frontage on the Woodforest Golf Club.",
    priceNote:
      "Johnson Development says homes are priced from the low $300,000s. The current Woodforest builder page shows Highland Homes townhomes around 1,761 to 2,297 square feet, Highland 60-foot plans around 2,667 to 3,919 square feet, Chesmar villas around 1,700 to 1,900 square feet, and Tipler Luxury Homes from $1.4 million. Prices change.",
    homes:
      "Planned for 5,500 single-family homes, townhomes, patio homes, and custom homes. Bonterra at Woodforest is described as a 700-plus home Taylor Morrison community for ages 55 and better, with a 10,000-square-foot clubhouse. Pine Island is a gated custom section on homesites up to 1.5 acres.",
    builders: [
      { name: "Chesmar Homes", detail: "Villas at Stewart Heights, about 1,700 to 1,900 square feet" },
      { name: "Highland Homes", detail: "Townhomes about 1,761 to 2,297 square feet, and 60-foot plans about 2,667 to 3,919 square feet" },
      { name: "Jeff Paul Custom Homes", detail: "Custom homes near the golf course, listed on the builder page" },
      { name: "Tipler Luxury Homes", detail: "From $1.4 million, listed with Jeff Paul near Woodforest Golf Club" },
      { name: "Taylor Morrison", detail: "Bonterra at Woodforest, the 55+ section named by Johnson Development" },
    ],
    amenities: [
      "Forest Island recreation center with a freeform pool, water slides, tennis, and basketball",
      "Lily Pad Splash Park, a fitness pool, and Stampede Sportsplex",
      "16 parks and more than 15 miles of trails. The community site also describes more than 700 acres of parks",
      "Woodforest Golf Club, a 27-hole course the developer credits to Steve Elkington",
      "Pine Market shopping and dining, Fire Station 34, and on-site preschools",
    ],
    schoolDistrict: "Conroe ISD and Montgomery ISD",
    schools:
      "Woodforest publishes two zones. Conroe ISD: Stewart Elementary on site at 680 Fish Creek Thoroughfare, Peet Junior High, and Conroe High School. Montgomery ISD: Lone Star Elementary, Oak Hills Junior High, and Lake Creek High School. Confirm which side of the line a homesite is on.",
    sources: [
      { label: "Woodforest builders", url: "https://www.woodforesttx.com/home-builders" },
      { label: "Woodforest schools", url: "https://www.woodforesttx.com/schools" },
      { label: "Woodforest amenities overview", url: "https://www.woodforesttx.com/keys-to-happiness" },
      { label: "Johnson Development community page", url: "https://www.johnsondevelopment.com/montgomery-tx/mpc_woodforest" },
    ],
    faqs: [
      {
        question: "Which school district is Woodforest in?",
        answer:
          "Woodforest says it is zoned to both Conroe ISD and Montgomery ISD. The community's school page lists Stewart Elementary, Peet Junior High, and Conroe High School on the Conroe ISD side, and Lone Star Elementary, Oak Hills Junior High, and Lake Creek High School on the Montgomery ISD side.",
      },
      {
        question: "What is there to do in Woodforest?",
        answer:
          "The community describes Forest Island, Lily Pad Splash Park, 16 parks, more than 15 miles of trails, a sportsplex, Pine Market, and the 27-hole Woodforest Golf Club. Bonterra is the 55+ section with its own clubhouse.",
      },
      {
        question: "Who is selling new homes in Woodforest right now?",
        answer:
          "The current builder page lists Chesmar villas, Highland Homes townhomes and 60-foot homes, Jeff Paul Custom Homes, and Tipler Luxury Homes. Johnson Development also names Taylor Morrison at Bonterra. Older sections were built by other builders, so a resale may not match today's model lineup.",
      },
    ],
  },
  {
    slug: "fairwater",
    citySlug: "montgomery",
    name: "Fairwater",
    developer: "Forestar",
    address: "FM 2854 and Fairwater Parkway, Magnolia, TX 77316",
    location:
      "Forestar's community page uses a Magnolia address at FM 2854 and Fairwater Parkway, 77316. Builder listings have used Montgomery, TX 77316 for the same community. It is south of Lake Conroe, off FM 2854 near TX 105.",
    summary:
      "Fairwater is a Forestar master-planned community near Lake Conroe. The developer describes it as an amenity community for families who want nearby schools and outdoor recreation. It is smaller than Woodforest and is a fit when you want Montgomery-area new construction without the largest master plan.",
    priceNote:
      "Forestar's current community page does not publish a community-wide price. Older sales material and builder listings have quoted starting prices. Ask the builder who is still selling, because sections marketed by D.R. Horton and CastleRock Communities have been reported sold out by listing sites.",
    homes: "Forestar describes Fairwater as a master-planned community with room for families to grow. The current page does not publish a home or lot count.",
    builders: [
      { name: "Forestar Communities", detail: "Named on the Forestar community page" },
      {
        name: "D.R. Horton and CastleRock Communities",
        detail: "Both have marketed Montgomery addresses in Fairwater. Confirm whether either section still has new homes.",
      },
    ],
    amenities: ["Splash pad", "Firepit", "Pavilion", "Playground", "Pickleball"],
    schoolDistrict: "Montgomery ISD was named in a 2020 opening notice. Confirm the current zone.",
    schools:
      "A 2020 Fairwater opening notice said the community was zoned to Montgomery ISD, including Lake Creek High School. Forestar's current page says families value nearby schools and does not list campuses. Confirm the address with Montgomery ISD.",
    sources: [
      { label: "Forestar: Fairwater", url: "https://www.forestar.com/community/fairwater/" },
      { label: "2020 opening notice", url: "https://houstoneflyer.com/Archives5/19243-FORESTAR/" },
    ],
    faqs: [
      {
        question: "Is Fairwater in Montgomery or Magnolia?",
        answer:
          "Forestar publishes the address as FM 2854 and Fairwater Parkway, Magnolia, TX 77316. Builder listings have used Montgomery, TX 77316. Use the homesite address, not the marketing city, when you check taxes and schools.",
      },
      {
        question: "What amenities does Fairwater publish?",
        answer: "Forestar lists a splash pad, firepit, pavilion, playground, and pickleball.",
      },
      {
        question: "Can I still buy new construction in Fairwater?",
        answer:
          "Maybe. The developer page is still up, and D.R. Horton and CastleRock have both sold homes here. Listing sites have marked some of those sections sold out. Natalie can check which models are actually open before you drive out.",
      },
    ],
  },
  {
    slug: "two-step-farm",
    citySlug: "montgomery",
    name: "Two Step Farm",
    developer: "Oxland Group",
    address: "11725 Howdy Drive, Montgomery, TX 77316",
    location:
      "Two Step Farm publishes 11725 Howdy Drive, Montgomery, TX 77316. The homepage says it is just north of The Woodlands, off Fish Creek Thoroughfare and FM 1488. A July 20, 2026 Oxland release says it sits north of FM 1488, between I-45 and Highway 249. Several builder pages say the main entrance is not finished and give 3319 Wilderness Way, Montgomery, TX 77316, as a temporary GPS address.",
    summary:
      "Two Step Farm is an Oxland Group master-planned community in Montgomery. The homepage says more than 4,000 homes, with nine builders and prices from the $300s to over $1 million. A July 20, 2026 Oxland release calls the community 1,800 acres and says phase 2 homesites start going to builders in December 2026.",
    priceNote:
      "David Weekley Homes lists the Ashby plan from $287,990. The same page says pricing runs from the $300s to the high $400s. Autograph Homes lists the Brazos plan from $330,990. Other builder pages on the Two Step Farm site list Coventry from the mid $300s, DSLD from the mid $300s, Pulte from the $300s, Highland from the mid $400s, Perry from the $440s and the $570s, Drees from the $600s, and Partners in Building from the $900s. Prices change.",
    homes:
      "The homepage says more than 4,000 homes, with floor plans from around 1,400 to 6,000 square feet, and names Autograph Homes, Coventry Homes, David Weekley Homes, Drees Custom Homes, DSLD Homes, Highland Homes, Partners in Building, Perry Homes, and Pulte Homes. The July 20, 2026 release says phase 2 is 156 acres, with homes anticipated from the mid-$300,000s to more than $1 million, and adds McKinley Homes, Trilogy by Shea Homes, and William David Homes. It says homesites go to builders beginning in December 2026.",
    builders: [
      {
        name: "Autograph Homes",
        detail:
          "Trio and Symphony collections, about 1,700 to 2,600 square feet, starting in the low $300s. The Brazos plan is listed from $330,990. Models at 8117, 8113, and 8109 Yall Street. Ask Natalie about current incentives.",
      },
      {
        name: "Coventry Homes",
        detail:
          "About 1,400 to 3,200 square feet, prices starting in the mid $300s. The Wildorado plan is listed from $354,990. Ask Natalie about current incentives.",
      },
      {
        name: "David Weekley Homes",
        detail:
          "Floor plans about 1,374 to 3,370 square feet. The page says pricing from the $300s to the high $400s, and lists the Ashby plan from $287,990. Patio homes are described as coming in 2027. Models at 8133, 8129, and 8138 Yall Street. Ask Natalie about current incentives.",
      },
      {
        name: "Drees Custom Homes",
        detail:
          "The Two Step Farm page says homes start in the $600s. The Brenner plan is listed from $588,900. Detached townhomes are described as coming in 2027. Ask Natalie about current incentives.",
      },
      {
        name: "DSLD Homes",
        detail:
          "About 1,500 to 3,600 square feet, prices starting in the mid $300s. The Ironstone II plan is listed from $348,990. Ask Natalie about current incentives.",
      },
      {
        name: "Highland Homes",
        detail:
          "Artisan and Classic collections, about 2,100 to 4,000 square feet, starting in the mid $400s. The Dorchester plan is listed from $449,000. Models at 8215 and 8219 Folks Street. Ask Natalie about current incentives.",
      },
      {
        name: "Partners in Building",
        detail:
          "Custom homes about 3,800 to over 6,000 square feet, pricing from the $900s. Ask Natalie about current incentives.",
      },
      {
        name: "Perry Homes",
        detail:
          "On the Perry site, the 50-foot section is from the $440s, about 2,100 to 3,600 square feet, and the 60-foot section is from the $570s, about 2,700 to 4,100 square feet. Models at 8211 and 8207 Folks Street.",
      },
      {
        name: "Pulte Homes",
        detail:
          "About 1,600 to 3,300 square feet, starting in the $300s. The Kerrville plan is listed from $341,990. Models at 8110, 8106, and 8102 Yall Street. Ask Natalie about current incentives.",
      },
    ],
    amenities: [
      "Two Step Hall, the dance hall named on the homepage",
      "The Grazery",
      "Beer garden",
      "Goat barn",
      "Farm Shop, shown in a photo on the community site",
      "Green spaces and trails in preserved forest",
    ],
    schoolDistrict: "Montgomery ISD",
    schools:
      "The Two Step Farm homepage says the community has Montgomery ISD schools and does not name the campuses. A Perry Homes plan page for Two Step Farm lists Keenan Elementary, Oak Hills Junior High, and Lake Creek High School. Confirm the lot with Montgomery ISD.",
    sources: [
      { label: "Two Step Farm homepage", url: "https://twostepfarm.com/" },
      { label: "Autograph Homes at Two Step Farm", url: "https://twostepfarm.com/autograph-homes" },
      { label: "Coventry Homes at Two Step Farm", url: "https://twostepfarm.com/coventry-homes" },
      { label: "David Weekley Homes at Two Step Farm", url: "https://twostepfarm.com/david-weekley-homes" },
      { label: "Drees Custom Homes at Two Step Farm", url: "https://twostepfarm.com/drees-custom-homes" },
      { label: "DSLD Homes at Two Step Farm", url: "https://twostepfarm.com/dsld-homes" },
      { label: "Highland Homes at Two Step Farm", url: "https://twostepfarm.com/highland-homes" },
      { label: "Partners in Building at Two Step Farm", url: "https://twostepfarm.com/partners-in-building" },
      { label: "Pulte Homes at Two Step Farm", url: "https://twostepfarm.com/pulte-homes" },
      { label: "Perry Homes at Two Step Farm", url: "https://www.perryhomes.com/new-homes/texas/houston/two-step-farm" },
      {
        label: "Perry Homes schools note",
        url: "https://www.perryhomes.com/new-homes/texas/houston/two-step-farm/two-step-farm-60/2769w",
      },
      {
        label: "Oxland phase 2 release, July 20, 2026",
        url: "https://cms.twostepfarm.com/wp-content/uploads/2026/07/Oxland-Phase-2-Builders-Press-Release_072026.pdf",
      },
    ],
    faqs: [
      {
        question: "Where is Two Step Farm?",
        answer:
          "The published address is 11725 Howdy Drive, Montgomery, TX 77316, north of FM 1488 and just north of The Woodlands. Some builder pages say the main entrance is not finished and list 3319 Wilderness Way as a temporary GPS point.",
      },
      {
        question: "What do new homes at Two Step Farm cost?",
        answer:
          "The homepage says prices run from the $300s to over $1 million. Builder pages list plan prices from David Weekley's Ashby at $287,990 through Partners in Building from the $900s. Confirm the homesite.",
      },
      {
        question: "What schools does Two Step Farm name?",
        answer:
          "The homepage says Montgomery ISD and does not list campuses. A Perry Homes plan page lists Keenan Elementary, Oak Hills Junior High, and Lake Creek High School. Confirm the lot with the district.",
      },
    ],
  },
  {
    slug: "briarley",
    citySlug: "montgomery",
    name: "Briarley",
    developer: "J. Patrick Homes",
    address: "126 Plott Hound Drive, Montgomery, TX 77316",
    location:
      "J. Patrick Homes says Briarley is a planned community in Montgomery, just minutes from Lake Conroe. The model is 126 Plott Hound Drive, Montgomery, TX 77316. Directions on the page: take TX-249 North to FM 149 North, continue to Plott Hound Drive, and follow signs to the model home park.",
    summary:
      "Briarley is a J. Patrick Homes community in Montgomery, just minutes from Lake Conroe. The model is at 126 Plott Hound Drive. Homes are listed from the $680s, at about 3,488 to 5,580 square feet. The page lists nature trails, a future pool, a future amenity center, a future fitness center, and a location near Lake Conroe. HOA dues are $1,200 a year through Sterling Association Services. The tax rate is not published. Ask Natalie.",
    priceNote:
      "J. Patrick Homes lists single-family homes from the $680s. Plans on the same page include the McKenzie II at $674,990. Checked December 9, 2026. Prices change.",
    homes:
      "From the $680s, about 3,488 to 5,580 square feet, with 3 to 6 bedrooms, 2.5 to 6 bathrooms, 3-car or 4-car garages, one and two stories, and 14 floor plans. Plans shown on December 9, 2026 include the McKenzie II at $674,990 (3,578 square feet), the Oxford at $682,990 (3,600 square feet), the Madison at $683,990 (3,488 square feet), and the Raleigh at $688,990 (3,530 square feet).",
    builders: [
      {
        name: "J. Patrick Homes",
        detail:
          "Model at 126 Plott Hound Drive, Montgomery, TX 77316. Single-family homes from the $680s, about 3,488 to 5,580 square feet. HOA dues are $1,200 a year through Sterling Association Services. The tax rate is not published. Ask Natalie. No promotion with terms was printed on the Briarley page. Ask Natalie about current J. Patrick incentives.",
      },
      {
        name: "Perry Homes",
        detail:
          "Checked December 10, 2026. Now open. 60-foot homesites from the $530s and 70-foot homesites from the $600s. Ask Natalie for the Perry model address.",
      },
    ],
    amenities: [
      "Nature trails",
      "Future pool",
      "Future amenity center",
      "Future fitness center",
      "Near Lake Conroe",
    ],
    schoolDistrict: "Montgomery ISD",
    schools:
      "J. Patrick Homes lists Montgomery Elementary, Montgomery Junior High, and Montgomery High School. Confirm the lot with Montgomery ISD. This page does not publish school ratings.",
    sources: [
      { label: "J. Patrick Homes, Briarley", url: "https://www.jpatrickhomes.com/communities/briarley/" },
      { label: "Perry Homes at Briarley", url: "https://www.perryhomes.com/new-homes/texas/houston/briarley" },
    ],
    faqs: [
      {
        question: "Who builds in Briarley?",
        answer:
          "J. Patrick Homes lists the model at 126 Plott Hound Drive. Perry Homes also publishes homes here, checked December 10, 2026: 60-foot homesites from the $530s and 70-foot homesites from the $600s, marked Now Open. Ask Natalie which model to see first.",
      },
      {
        question: "What do homes in Briarley start at?",
        answer:
          "J. Patrick Homes says single-family homes start from the $680s, at about 3,488 to 5,580 square feet, with 3 to 6 bedrooms. The plans shown on December 9, 2026 include the McKenzie II at $674,990. Prices change.",
      },
      {
        question: "Where is Briarley?",
        answer:
          "126 Plott Hound Drive, Montgomery, TX 77316, minutes from Lake Conroe. From TX-249 North, take FM 149 North to Plott Hound Drive.",
      },
      {
        question: "What schools serve Briarley?",
        answer:
          "Montgomery ISD. J. Patrick Homes lists Montgomery Elementary, Montgomery Junior High, and Montgomery High School. Confirm the lot with the district.",
      },
      {
        question: "What are the HOA dues in Briarley?",
        answer:
          "J. Patrick Homes lists Sterling Association Services and dues of $1,200 a year. The tax rate is not published. Ask Natalie.",
      },
      {
        question: "What amenities does Briarley list?",
        answer:
          "Nature trails, a future pool, a future amenity center, a future fitness center, and a location near Lake Conroe.",
      },
    ],
  },
  {
    slug: "the-woodlands-hills",
    citySlug: "conroe",
    name: "The Woodlands Hills",
    developer: "Howard Hughes",
    address: "Model park on Adoration Woods Court, Willis, TX 77318",
    location:
      "The community is about 2,000 acres on FM 830, west of I-45, with land running north toward FM 1097 and south toward League Line Road. Neighborhoods north of FM 830 use Willis addresses. Neighborhoods south of FM 830 use Conroe addresses. It is about 13 miles north of The Woodlands.",
    summary:
      "The Woodlands Hills is a Howard Hughes community in Conroe, and a sister community to The Woodlands and Bridgeland. The community site lists nine builders and a 17-acre Founders Park. This page is filed under Conroe. The model park and the published school zone use Willis addresses. Neighborhoods south of FM 830 use Conroe addresses.",
    priceNote:
      "The builder directory does not publish one community-wide starting price. It does publish size ranges for some collections, including Chesmar's Chateau Collection at about 1,628 to 1,901 square feet, J. Patrick Homes at about 2,802 to 4,600 square feet, and Ravenna Homes at about 2,688 to 3,799 square feet.",
    homes:
      "About 2,000 acres. Nine builders are named on the community news page: Century Communities, Chesmar Homes, David Weekley Homes, DRB Homes, Highland Homes, J. Patrick Homes, Perry Homes, Ravenna Homes, and Westin Homes.",
    builders: [
      { name: "Century Communities", detail: "Model at 119 Adoration Court, Willis, TX 77318" },
      { name: "Chesmar Homes", detail: "Chateau Collection about 1,628 to 1,901 square feet, plus a model on Adoration Woods Court" },
      { name: "David Weekley Homes", detail: "Models on Adoration and Painters Ridge Court in Willis" },
      { name: "DRB Homes", detail: "Model at 206 Painters Ridge Court, Willis" },
      { name: "Highland Homes", detail: "Model at 102 Adoration Woods Court, Willis" },
      { name: "J. Patrick Homes", detail: "About 2,802 to 4,600 square feet" },
      { name: "Perry Homes", detail: "Models on Painters Ridge Court and Adoration Woods Court" },
      { name: "Ravenna Homes", detail: "About 2,688 to 3,799 square feet. One model uses a Conroe 77318 address" },
      { name: "Westin Homes", detail: "55-foot and 65-foot models on Adoration Woods Court" },
    ],
    amenities: [
      "Founders Park, a 17-acre park with an activity center, fitness center, and events lawn",
      "Leisure and fitness pools, a lazy river, a playground, a dog park, and tennis courts",
      "Forested trails with bike lanes on major connectors",
      "A plan for 20 neighborhood parks",
    ],
    schoolDistrict: "Willis ISD",
    schools:
      "The February 2026 community resource guide lists Willis ISD for the initial phase: William Lloyd Meador Elementary (Pre-K through 5), Robert P. Brabham Middle School (grades 6 through 8), and Willis High School (grades 9 through 12). The community says Meador and Brabham are adjacent, with a connector path. Confirm the address, especially if the homesite is south of FM 830.",
    sources: [
      { label: "Home builders", url: "https://thewoodlandshills.com/homes/home-builders/" },
      { label: "Community amenities and schools", url: "https://thewoodlandshills.com/community/" },
      {
        label: "February 2026 resource guide",
        url: "https://thewoodlandshills.com/wp-content/uploads/2026/03/TWH-Resource-Guide_V1_020326.pdf",
      },
      {
        label: "Community information sheet",
        url: "https://www.ravennahomes.com/wp-content/uploads/2026/02/TWH-CommInfo-1.1.25.pdf",
      },
    ],
    faqs: [
      {
        question: "Is The Woodlands Hills in Willis or Conroe?",
        answer:
          "Conroe. This page files The Woodlands Hills under Conroe. The resource guide says neighborhoods north of FM 830 use Willis addresses and neighborhoods south of FM 830 use Conroe addresses. The model park addresses on the builder page are mostly Willis, TX 77318.",
      },
      {
        question: "What schools does The Woodlands Hills name?",
        answer:
          "The community resource guide names Willis ISD campuses: Meador Elementary, Brabham Middle School, and Willis High School. Meador and Brabham sit next to the community. Confirm the homesite, because a Conroe mailing address does not by itself change the published Willis ISD zone.",
      },
      {
        question: "What is Founders Park?",
        answer:
          "The community describes Founders Park as a 17-acre amenity with an activity center, fitness center, events lawn, leisure and fitness pools, a lazy river, a playground, a dog park, and tennis courts.",
      },
    ],
  },
  {
    slug: "harmony",
    citySlug: "spring",
    name: "Harmony",
    developer: "Land Tejas, co-managed with Johnson Development",
    address: "Rayford Road and Riley Fuzzel Road, Spring, TX",
    location:
      "Land Tejas places Harmony about five miles east of I-45, near the Spring Creek Greenway and the ExxonMobil campus, with access toward historic Spring, The Woodlands, and Lake Conroe. Johnson Development's 2012 announcement located it at Rayford Road and Riley Fuzzel Road.",
    summary:
      "Harmony is a 1,000-acre master-planned community in Spring. Land Tejas now lists it as a historical community, co-managed by Johnson Development. New-home inventory may be limited. The page is here because buyers still compare Harmony with newer communities on the Grand Parkway.",
    priceNote:
      "Do not use the 2012 announcement prices, which were from the $150s to the $400s. Land Tejas does not publish a current starting price on the historical community page. Ask for today's resale or remaining-spec prices.",
    homes:
      "1,000 acres near the Spring Creek Greenway. Johnson Development said in 2012 that the community would hold about 2,600 homes when complete. That announcement is old. It is useful for size, not for today's lot map.",
    builders: [
      {
        name: "Earlier announced builders",
        detail:
          "The 2012 Johnson Development announcement named Ashton Woods, Darling Homes, Highland Homes, Perry Homes, Village Builders, and Westin Homes. Later resale listings name additional builders. Confirm who, if anyone, still has a model open.",
      },
    ],
    amenities: [
      "The Thicket recreation complex, with a beach-entry pool, lap lanes, a splash pad, a playground, an event lawn, an exercise room, and a clubhouse",
      "Access to the Spring Creek Greenway, which Land Tejas describes as a large forested preserve",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "Land Tejas says children attend Conroe ISD. The 2012 announcement named Broadway Elementary, Cox Intermediate, York Junior High, and Oak Ridge High School. Zones in this part of Spring have changed since then, including the opening of Grand Oaks High School. Confirm the current campus for the address with Conroe ISD.",
    sources: [
      { label: "Land Tejas: Harmony", url: "https://landtejas.com/historical/harmony/" },
      {
        label: "2012 Johnson Development announcement",
        url: "https://www.johnsondevelopment.com/news/1081/johnson-development-named-developer-of-harmony-newly-named-north-houston-community",
      },
    ],
    faqs: [
      {
        question: "Is Harmony still a new-construction community?",
        answer:
          "Land Tejas lists Harmony as a historical community. Some homes may still be available from a builder or as resale. Natalie can check current inventory before you plan a tour.",
      },
      {
        question: "What school district is Harmony in?",
        answer:
          "Land Tejas says Harmony is served by Conroe ISD. Campus names from the 2012 launch are not a safe zone list for 2026. Confirm the address on the Conroe ISD map.",
      },
      {
        question: "Where is The Thicket?",
        answer:
          "The Thicket is Harmony's recreation complex. Land Tejas describes a beach-entry pool, lap lanes, a splash pad, a playground, an event lawn, an exercise room, and a clubhouse.",
      },
    ],
  },
  {
    slug: "woodsons-reserve",
    citySlug: "spring",
    name: "Woodson's Reserve",
    developer: "Published by the community and by Toll Brothers and Tri Pointe Homes",
    address: "4679 Bridgewood Drive, Spring, TX 77386",
    location:
      "Woodson's Reserve is on the Grand Parkway in Spring, in southern Montgomery County. Toll Brothers says it is minutes from the ExxonMobil campus and The Woodlands, with access toward I-45, the Hardy Toll Road, and US 59.",
    summary:
      "Woodson's Reserve is a 692-acre community in Spring with two builders still publishing new homes: Toll Brothers and Tri Pointe Homes. The community site says Grand Oaks High School and Clark Intermediate School are on site.",
    priceNote:
      "Checked December 10, 2026, Toll Brothers lists homes from $404,995, with five collections. The community builder page had said Toll starts in the mid $400s and Tri Pointe Homes starts in the low $400s. Tri Pointe's own page says plans run about 2,128 to 5,316 square feet, with 3 to 5 bedrooms. Prices change.",
    homes:
      "692 acres, with Toll Brothers describing 4.7 acres of amenities and more than 115 acres of preserved nature. Tri Pointe says it sells 45-foot, 50-foot, 60-foot, 70-foot, and 80-foot home collections.",
    builders: [
      {
        name: "Toll Brothers",
        detail:
          "Checked December 10, 2026. From $404,995, with five collections. The community builder page had listed Toll from the mid $400s.",
      },
      {
        name: "Tri Pointe Homes",
        detail: "From the low $400s. About 2,128 to 5,316 square feet, 3 to 5 bedrooms, 2 to 5 baths",
      },
    ],
    amenities: [
      "Woodson's Club, a 9,000-square-foot amenity center with a 24-hour fitness center and a children's room",
      "Resort-style pool and lazy river, plus a lap pool",
      "Children's play garden, event lawns, and catch-and-release lakes",
      "Trails and, on the Toll Brothers page, a one-acre dog park",
    ],
    schoolDistrict: "Conroe ISD",
    schools:
      "The community says two schools are on site: Grand Oaks High School and Clark Intermediate School, and that the district is Conroe ISD. Toll Brothers also lists Hines Elementary nearby. Nearby is not the same as zoned. Confirm the elementary campus for the homesite.",
    sources: [
      { label: "Woodson's Reserve builders", url: "https://woodsonsreserve.com/builders/" },
      { label: "Woodson's Reserve community", url: "https://woodsonsreserve.com/community/" },
      { label: "Woodson's Reserve amenities", url: "https://woodsonsreserve.com/amenities/" },
      { label: "Tri Pointe Homes", url: "https://www.tripointehomes.com/tx/houston/woodsons-reserve" },
      { label: "Toll Brothers", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Woodson's-Reserve" },
    ],
    faqs: [
      {
        question: "Who is building in Woodson's Reserve?",
        answer:
          "Checked December 10, 2026, Toll Brothers lists five collections from $404,995. Tri Pointe Homes is listed from the low $400s, with plans of about 2,128 to 5,316 square feet on 45-foot to 80-foot collections.",
      },
      {
        question: "Which schools are inside Woodson's Reserve?",
        answer:
          "The community site names Grand Oaks High School and Clark Intermediate School as the two on-site schools and places the community in Conroe ISD. Confirm the elementary zone for the address.",
      },
      {
        question: "How big is Woodson's Reserve?",
        answer:
          "Toll Brothers describes a 692-acre community in Spring with more than 115 acres of preserved nature and 4.7 acres of amenities, including the 9,000-square-foot Woodson's Club.",
      },
    ],
  },
  {
    slug: "gardenlight-city-place",
    citySlug: "spring",
    name: "Gardenlight City Place",
    developer: "Brookfield Residential",
    address: "I-45, Grand Parkway, and Hardy Toll Road, Spring, TX",
    location:
      "Checked December 2026. Brookfield's Gardenlight site places City Place just north of central Houston and just south of The Woodlands, at I-45, the Grand Parkway, and the Hardy Toll Road. City Place's FAQ says the community was formerly called Springwoods Village. A City Place news page still on the site describes Springwoods Village as a 2,000-acre master-planned community in Spring, TX. City Place's partners page names property owner CDC Houston, Inc., a subsidiary of Coventry Development Corporation, and says Brookfield Residential is developing the Gardenlight District. No Gardenlight sales-office street address is published. Ask Natalie where to meet.",
    summary:
      "Gardenlight City Place is Brookfield Residential's new residential district inside City Place in Spring. City Place is the master-planned community that used to be called Springwoods Village. Brookfield's site says the homes are coming in 2028. HomeRock Realty is the listing team, and Natalie is the contact.",
    priceNote:
      "Ask Natalie. Checked December 2026. The Gardenlight site and the City Place site do not publish a starting price or an HOA fee. Both say the homes are coming in 2028.",
    homes:
      "Checked December 2026. City Place's homepage describes a vision to build 3,000 uniquely designed homes in the Gardenlight District, with new amenities, expanded trails, and more usable green space, coming in 2028. The Gardenlight site does not publish floor plans, lot sizes, or its own home count. The Houston Business Journal article reports a 476-acre purchase. Ask Natalie which plan applies to a homesite.",
    builders: [
      {
        name: "Brookfield Residential",
        detail:
          "Checked December 2026. The Gardenlight site says these are new homes by Brookfield Residential, coming in 2028. It describes a grassy park in every neighborhood and a signature amenity in the woods. It does not publish floor plans, prices, or other builders. Ask Natalie.",
      },
    ],
    amenities: [
      "Planned at Gardenlight, per its own site: a grassy park in every neighborhood and a signature amenity in the woods. The site says the homes are coming in 2028.",
      "City Place's partners page says Brookfield Residential is bringing neighborhood parks and amenities to the Gardenlight District beginning in 2028.",
      "City Place parks page: more than 290 acres of parks and natural corridors, a dog park, a nature preserve, and trails. It lists nine mapped routes, from just over a half mile to 5.37 miles.",
      "City Place homepage: bike trails that link to the 46-mile Spring Creek Greenway.",
      "City Place Plaza: more than 300 public events a year, a waterfront park, Star Cinema Grill, and a 38,000-square-foot 24 Hour Fitness. The plaza page names Common Bond Bistro & Bakery, Island Grill, and Sushi Rebel.",
      "The Market, at the southeast corner of Holzwarth Road and the Grand Parkway, anchored by a 100,000-square-foot Kroger.",
    ],
    schoolDistrict: "",
    schools:
      "Ask Natalie. Checked December 2026. The Gardenlight site and the City Place pages used for this guide do not name a school district or a campus.",
    sources: [
      {
        label: "Houston Business Journal, November 10, 2026",
        url: "https://www.bizjournals.com/houston/news/2026/11/10/brookfield-residential-gardenlight-city-place-cdc.html",
      },
      { label: "Brookfield Residential: Gardenlight City Place", url: "https://www.gardenlightcityplace.com/" },
      { label: "City Place", url: "https://cityplacenow.com/" },
      { label: "City Place partners (CDC Houston and Brookfield Residential)", url: "https://cityplacenow.com/partners/" },
      { label: "City Place FAQ", url: "https://cityplacenow.com/faq/" },
      { label: "City Place parks and trails", url: "https://cityplacenow.com/whats-here/parks-trails/" },
      { label: "City Place Plaza", url: "https://cityplacenow.com/whats-here/city-place-plaza/" },
      { label: "The Market at City Place", url: "https://cityplacenow.com/whats-here/the-market/" },
      {
        label: "City Place leasing overview (CDC Houston)",
        url: "https://cityplacenow.com/leasing-overview/",
      },
      {
        label: "City Place news: Springwoods Village in Spring, TX",
        url: "https://cityplacenow.com/city-place-news/adam-meech-joins-springwoods-village-development-team-as-project-manager/",
      },
    ],
    seoTitle: "Gardenlight City Place New Homes | Natalie Pilkinton",
    metaDescription:
      "Gardenlight City Place new homes by Brookfield Residential in Spring, TX. Coming in 2028. HomeRock Realty is the listing team. Ask Natalie. She is a REALTOR.",
    pressMention: {
      label: "Featured in the Houston Business Journal",
      url: "https://www.bizjournals.com/houston/news/2026/11/10/brookfield-residential-gardenlight-city-place-cdc.html",
      text: " on November 10, 2026. That report says Brookfield Residential bought 476 acres for another residential development at City Place, near ExxonMobil and HPE headquarters. It describes City Place as a 2,000-acre master-planned community at Interstate 45 and the Grand Parkway, formerly Springwoods Village.",
    },
    tourResource: "gardenlight-city-place",
    faqs: [
      {
        question: "When will Gardenlight City Place homes be available?",
        answer:
          "Checked December 2026. Brookfield's Gardenlight site and City Place both say the homes are coming in 2028. City Place's partners page says Brookfield Residential is bringing new homes, neighborhood parks, and amenities beginning in 2028. A model home may not be open yet. Ask Natalie before you plan a visit.",
      },
      {
        question: "Who is the listing contact for Gardenlight City Place?",
        answer:
          "HomeRock Realty is the listing team. Natalie Pilkinton is the contact. Call or text (832) 981-5271. She is a REALTOR with HomeRock Realty, not a lender, and she works with whatever lender the buyer chooses.",
      },
      {
        question: "What do Gardenlight homes cost, and what is the HOA?",
        answer:
          "Ask Natalie. Checked December 2026, the Gardenlight site and the City Place site do not publish a price or an HOA fee. This page does not estimate either one.",
      },
      {
        question: "What home styles is Brookfield building at Gardenlight?",
        answer:
          "Ask Natalie. Checked December 2026, the Gardenlight site says the homes are by Brookfield Residential and describes neighborhoods with parks. It does not publish floor plans, bedroom counts, or a list of other builders.",
      },
      {
        question: "Where is Gardenlight City Place?",
        answer:
          "It is inside City Place in Spring, at I-45, the Grand Parkway, and the Hardy Toll Road, just south of The Woodlands. City Place's FAQ says the community was formerly Springwoods Village. A City Place news page describes it as a 2,000-acre community in Spring, TX. No sales-office street address is published. Ask Natalie where to meet.",
      },
    ],
  },
  {
    slug: "bridgeland",
    citySlug: "cypress",
    name: "Bridgeland",
    developer: "Howard Hughes Communities",
    address: "Model homes use Cypress, TX 77433 addresses",
    location:
      "Bridgeland is in Cypress, in northwest Houston. Howard Hughes describes it as one of the largest communities in that corridor. Model homes on the builder page use Cypress addresses along streets such as Skylark Forest Drive, Medina River Drive, and Linnaeus Lane.",
    summary:
      "Bridgeland is an 11,500-acre Howard Hughes community in Cypress. The homepage cites 250 miles of trails, more than 75 parks, about 90,000 square feet of retail and restaurants, and 70,000 residents at buildout. Villages include Prairieland, Parkland, Creekland, and Bridgeland Central.",
    priceNote:
      "Bridgeland does not publish one price for every village. Century Communities lists Creekland Village homes from $329,990. Other builders on the model list publish their own prices. Expect a wide range, including a Del Webb active-adult section.",
    homes:
      "11,500 acres planned through several villages. The model-home directory lists David Weekley, DRB, Highland, Perry, Beazer, Century Communities, Chesmar, Coventry, Lennar, Ravenna, Westin, Del Webb, Newmark, Village Builders, Tri Pointe, Partners in Building, and Fedrick Harris Estate Homes.",
    builders: [
      { name: "David Weekley Homes", detail: "Several models, including 40-foot and 60-foot labels on the directory" },
      { name: "DRB Homes", detail: "Models on Skylark Forest Drive" },
      { name: "Highland Homes", detail: "Models in more than one village" },
      { name: "Perry Homes", detail: "Models including 45-foot and 55-foot labels" },
      { name: "Beazer Homes", detail: "Includes a duet collection on Zebra Swallowtail Drive" },
      { name: "Century Communities", detail: "Creekland Village. The builder page shows homes from $329,990" },
      { name: "Chesmar Homes", detail: "Includes a courtyard collection" },
      { name: "Coventry Homes", detail: "Listed on the model directory" },
      { name: "Lennar", detail: "Listed on the model directory" },
      { name: "Ravenna Homes", detail: "Listed on the model directory" },
      { name: "Westin Homes", detail: "Listed on the model directory" },
      { name: "Newmark Homes", detail: "45-foot, 50-foot, and 70-foot labels" },
      { name: "Village Builders", detail: "50-foot and 65-foot labels" },
      { name: "Tri Pointe Homes", detail: "70-foot and 80-foot labels" },
      { name: "Del Webb", detail: "Del Webb Bridgeland on Denton Creek Drive" },
      { name: "Partners in Building", detail: "Model on Openwood Lands Lane" },
      { name: "Fedrick Harris Estate Homes", detail: "Model on Openwood Lands Lane" },
    ],
    amenities: [
      "More than 75 parks and 250 miles of trails, as published on the Bridgeland homepage",
      "About 90,000 square feet of retail and restaurants",
      "Village amenity programs that differ by neighborhood. Ask which park and pool a homesite can use",
    ],
    schoolDistrict: "More than one district. Confirm the village.",
    schools:
      "Bridgeland's homepage says the community is home to top-ranked schools and does not assign one district to every village. Creekland Village has been marketed with Waller ISD in builder materials, while other villages are commonly checked against Cypress-Fairbanks ISD. Confirm the homesite with the district before you compare schools.",
    sources: [
      { label: "Bridgeland homepage", url: "https://www.bridgeland.com/" },
      { label: "Builders and model homes", url: "https://www.bridgeland.com/homes/builders-model-homes/" },
      {
        label: "Century Communities, Creekland Village",
        url: "https://www.centurycommunities.com/find-your-new-home/texas/houston-metro/cypress/bridgeland/",
      },
    ],
    faqs: [
      {
        question: "How big is Bridgeland?",
        answer:
          "Howard Hughes says Bridgeland is 11,500 acres, with 250 miles of trails, more than 75 parks, and 70,000 residents at buildout. It is one of the largest new-home communities in northwest Houston.",
      },
      {
        question: "Which builders have models in Bridgeland?",
        answer:
          "The model directory includes David Weekley, DRB, Highland, Perry, Beazer, Century Communities, Chesmar, Coventry, Lennar, Ravenna, Westin, Del Webb, Newmark, Village Builders, Tri Pointe, Partners in Building, and Fedrick Harris Estate Homes. The right builder depends on the village and the homesite width.",
      },
      {
        question: "Are all Bridgeland homes in the same school district?",
        answer:
          "No. The community covers more than one attendance zone. Confirm the district and campus for the lot. Do not assume a Cypress mailing address means Cypress-Fairbanks ISD.",
      },
    ],
  },
  {
    slug: "towne-lake",
    citySlug: "cypress",
    name: "Towne Lake",
    developer: "Caldwell Companies",
    address: "10855 Towne Lake Parkway, Cypress, TX 77433",
    location:
      "Caldwell Companies places Towne Lake in the Cypress-Fairbanks area of northwest Houston. The published address is 10855 Towne Lake Parkway, Cypress, TX 77433.",
    summary:
      "Towne Lake is a Caldwell Companies community built around a private lake. The developer says the plan covers about 2,450 acres and 3,000 homes, with a 300-acre recreational lake, a boardwalk, a marina, and commercial space that includes a Kroger.",
    priceNote:
      "The current builder page prices custom builders from the $900s and Partners in Building from the $1.2 millions. Caldwell Homes is listed without a starting price on that page. This is a higher price band than Marvida.",
    homes:
      "About 2,450 acres and 3,000 homes at completion. Caldwell says development began in 2006. About 300 acres are described as commercial, including the boardwalk and marina.",
    builders: [
      { name: "Caldwell Homes", detail: "Listed for the main community and for an active-adult 55+ section" },
      { name: "Partners in Building", detail: "From the $1.2 millions" },
      { name: "Bavaria Builders", detail: "Custom, from the $900s" },
      { name: "Braziel Building Group", detail: "Custom, from the $900s" },
      { name: "Brickland Custom Homes", detail: "Custom, from the $900s" },
      { name: "Jamestown Estate Homes", detail: "Custom, from the $900s" },
      { name: "William David Homes", detail: "Custom, from the $900s" },
    ],
    amenities: [
      "300-acre recreational lake",
      "Boardwalk and marina",
      "Park and trail system",
      "Commercial area the developer says includes a Kroger and medical services",
    ],
    schoolDistrict: "Cypress-Fairbanks area. Confirm the campus.",
    schools:
      "Caldwell describes Towne Lake as part of the Cypress-Fairbanks area, and a resident quote on the builder page mentions Cy-Fair schools. The pages reviewed here do not publish a campus list. Confirm the address with Cypress-Fairbanks ISD.",
    sources: [
      { label: "Caldwell Companies: Towne Lake", url: "https://caldwellcos.com/development/communities/towne-lake" },
      { label: "Towne Lake builders", url: "https://townelaketexas.com/builders" },
    ],
    faqs: [
      {
        question: "What is the lake at Towne Lake?",
        answer:
          "Caldwell Companies describes a 300-acre recreational lake as the center of the community, with a boardwalk and marina. The community plan is about 2,450 acres and 3,000 homes.",
      },
      {
        question: "What do new homes cost in Towne Lake?",
        answer:
          "The builder page lists custom builders from the $900s and Partners in Building from the $1.2 millions. Caldwell Homes is also building. Get a current price for the section you like, because custom pricing moves with the lot and the plan.",
      },
      {
        question: "Is Towne Lake in Cy-Fair ISD?",
        answer:
          "The developer places it in the Cypress-Fairbanks area. Confirm the campus for the homesite with Cypress-Fairbanks ISD. A community marketing line is not the attendance zone.",
      },
    ],
  },
  {
    slug: "marvida",
    citySlug: "cypress",
    name: "Marvida",
    developer: "Starwood Land",
    address: "North of FM 529, between Fry Road and the Grand Parkway, Cypress, TX",
    location:
      "Marvida's master-plan page places the community on 856 acres north of FM 529, west of Fry Road and east of the Grand Parkway, in Cypress.",
    summary:
      "Marvida is an 856-acre Starwood Land community planned for about 2,500 homes. The amenity is The Island Amenity Village, with a lazy river. Residents also get access to amenities at sister communities Miramesa, Bridge Creek, and Canyon Lakes West. A 2025 brochure says Cypress-Fairbanks ISD serves the community.",
    priceNote:
      "The 2025 brochure map does not print one community-wide price. A 2022 Perry Homes post on the Marvida site quoted 45-foot homes from the $390s and 55-foot homes from the $520s. Those Perry figures are old. Use each builder's current price sheet.",
    homes:
      "About 2,500 homes on 856 acres. The August 2025 brochure map names sections for M/I Homes, Smith Douglas, Tricoast, CastleRock, Chesmar, Hamilton Thomas, Long Lake, KB Home, K. Hovnanian, Perry Homes, Centex, and Brightland, plus Willow at Marvida as homes for rent.",
    builders: [
      { name: "CastleRock Communities", detail: "Named on the community site and on the 2025 brochure map. Model at 8502 Trident Point Drive" },
      { name: "Perry Homes", detail: "45-foot and 55-foot models on Fairway Palms Drive" },
      { name: "Chesmar Homes", detail: "Named on the 2025 brochure map" },
      { name: "M/I Homes", detail: "Named on the 2025 brochure map" },
      { name: "KB Home", detail: "Named on the 2025 brochure map" },
      { name: "K. Hovnanian Homes", detail: "Named on the 2025 brochure map" },
      { name: "Centex", detail: "Named on the 2025 brochure map" },
      { name: "Smith Douglas Homes", detail: "Named on the 2025 brochure map" },
      { name: "Tricoast Homes", detail: "Named on the 2025 brochure map" },
      { name: "Hamilton Thomas Homes", detail: "Named on the 2025 brochure map" },
      { name: "Long Lake", detail: "Named on the 2025 brochure map" },
      { name: "Brightland Homes", detail: "Named on the 2025 brochure map" },
      { name: "Willow at Marvida", detail: "Listed as homes for rent, not a for-sale builder" },
    ],
    amenities: [
      "The Island Amenity Village: lazy river, lap pool, splash pad, water playground, clubhouse, event lawn, shaded pavilion, dog park, sport courts, sand volleyball, exercise stations, playgrounds, and pickleball",
      "Access to parks, pools, and clubhouses at Miramesa, Bridge Creek, and Canyon Lakes West",
    ],
    schoolDistrict: "Cypress-Fairbanks ISD",
    schools:
      "Marvida's school page lists Cypress-Fairbanks ISD and names Walker Elementary or Andre Elementary, Rowe Middle School, and Cypress Park High School. The page says zones can change and tells buyers to confirm with the district. Rowe Middle and Cypress Park High sit on Westgreen Boulevard.",
    sources: [
      { label: "Marvida master plan", url: "https://marvidahouston.com/community/master-plan/" },
      { label: "Marvida amenities", url: "https://marvidahouston.com/amenities/" },
      { label: "Marvida schools", url: "https://marvidahouston.com/schools/" },
      {
        label: "August 2025 brochure",
        url: "https://marvidahouston.com/wp-content/uploads/2025/08/MV-25013-Brochure-Developer-Story-Revision-v2-WEB37.pdf",
      },
      { label: "Perry Homes at Marvida", url: "https://marvidahouston.com/homebuilders/perry-homes/" },
      { label: "CastleRock at Marvida", url: "https://marvidahouston.com/homebuilders/castlerock-communities/" },
    ],
    faqs: [
      {
        question: "What is The Island at Marvida?",
        answer:
          "The Island Amenity Village is Marvida's main park. The community lists a lazy river, lap pool, splash pad, playgrounds, a dog park, sport courts, a clubhouse, an event lawn, and a shaded pavilion. Residents can also use selected amenities at Miramesa, Bridge Creek, and Canyon Lakes West.",
      },
      {
        question: "What schools does Marvida list?",
        answer:
          "The community school page lists Cypress-Fairbanks ISD campuses: Walker Elementary, Andre Elementary, Rowe Middle School, and Cypress Park High School. It also says to confirm the current zone with the district.",
      },
      {
        question: "Who develops Marvida?",
        answer:
          "Starwood Land is the developer. The community is 856 acres in Cypress, north of FM 529 between Fry Road and the Grand Parkway, planned for about 2,500 homes.",
      },
    ],
  },
  {
    slug: "dellrose",
    citySlug: "waller",
    name: "Dellrose",
    developer: "Published at Dellrose Living",
    address: "17312 Springfield Meadow Drive, Hockley, TX 77447",
    location:
      "Dellrose's sales address is in Hockley, TX 77447, minutes from Cypress and Bridgeland. It is on this Waller page because the community says students attend Waller ISD, including an on-site elementary school. It is not inside the City of Waller limits.",
    summary:
      "Dellrose is a 600-acre community in Hockley that says it is in the final phase, with fewer than 100 homesites left. The community is selling homes from the high $200s to the $500s and highlights Waller ISD, including Bryan Lowe Elementary on site.",
    priceNote:
      "The homepage says homes run from the high $200s to the $500s. The builder page lists Empire Homes from the low $300s at about 1,527 to 2,649 square feet, and Ashton Woods from the $300s at about 1,747 to 2,896 square feet.",
    homes:
      "600 acres. The community says the final section is selling and fewer than 100 homesites remain. Floor plans are described as three, four, and five bedrooms.",
    builders: [
      { name: "Empire Homes", detail: "From the low $300s, about 1,527 to 2,649 square feet. Highlighted on the current builder page" },
      { name: "Ashton Woods", detail: "From the $300s, about 1,747 to 2,896 square feet. Model area at 17312 Springfield Meadow Drive" },
      {
        name: "Chesmar Homes, Coventry Homes, and Lennar",
        detail: "Named with Empire and Ashton Woods in a Dellrose builder article. Confirm who still has homesites.",
      },
    ],
    amenities: [
      "The community describes contemporary amenities and space to run, relax, play, and gather",
      "On-site Bryan Lowe Elementary, which residents can walk or bike to",
    ],
    schoolDistrict: "Waller ISD",
    schools:
      "Dellrose says students attend Waller ISD. Bryan Lowe Elementary, at 31502 Conifer Farm Drive, Hockley, TX 77447, is the on-site K-5 campus the community said opened for the 2024-2025 school year. The schools page also lists Roberts Road Elementary, Waller Junior High, and Waller High School. Confirm the current secondary campus for the address.",
    sources: [
      { label: "Dellrose homepage", url: "https://dellroseliving.com/" },
      { label: "Dellrose builders", url: "https://dellroseliving.com/builders/" },
      { label: "Dellrose schools", url: "https://dellroseliving.com/community/schools/" },
      { label: "Lowe Elementary opening note", url: "https://dellroseliving.com/new-lowe-elementary-gears-up-for-the-school-year/" },
    ],
    faqs: [
      {
        question: "Is Dellrose in Waller or Hockley?",
        answer:
          "The published address is Hockley, TX 77447. The community says it is zoned to Waller ISD and sits minutes from Cypress and Bridgeland. Use Hockley for the mailing address and Waller ISD for the school check.",
      },
      {
        question: "What does Dellrose cost?",
        answer:
          "Dellrose says homes run from the high $200s to the $500s, and that fewer than 100 homesites remain in the final section. Empire Homes lists plans from the low $300s and Ashton Woods from the $300s.",
      },
      {
        question: "What school is inside Dellrose?",
        answer:
          "Bryan Lowe Elementary is the on-site Waller ISD K-5 school at 31502 Conifer Farm Drive. The community said it opened for the 2024-2025 year. The schools page also names Roberts Road Elementary, Waller Junior High, and Waller High School.",
      },
    ],
  },
  {
    slug: "everly",
    citySlug: "waller",
    name: "Everly",
    developer: "Johnson Land Ventures, a Johnson Development Corp. affiliate",
    address: "21821 Everly Fields Blvd, Hockley, TX 77447",
    location:
      "Everly publishes 21821 Everly Fields Blvd, Hockley, TX 77447. The FAQ calls it a Hockley master-planned community and says the builders are near Cypress and Hockley. Johnson Development says it is in Hockley, right off the Grand Parkway. The FAQ lists Harris County tax entities, including Harris County MUD 535. It is on this Waller page because the community says students attend Waller ISD. The mailing city is Hockley.",
    summary:
      "Everly is a Johnson Land Ventures community of about 351 acres in Hockley, planned for 1,059 homes. The builders page says homesites run from 45 feet to 60 feet, with prices from the $400s, from Perry Homes, Drees Homes, and Westin Homes. The FAQ lists annual HOA dues of $1,100.",
    priceNote:
      "Perry Homes lists the 45-foot section from the $340s, the 50-foot section from the $420s, and the 60-foot section from the $570s. Westin Homes lists the 50-foot section from $489,892. The Everly builders page says prices from the $400s across the builders. The Drees Everly 45 page did not print a starting price. Prices change.",
    homes:
      "About 351 acres and 1,059 homes. Homesites from 45 feet to 60 feet. The FAQ says the current annual HOA assessment is $1,100, managed by Sterling Association Services. It also prints 2025 tax rates, including Harris County MUD 535 at $1.50 and Waller ISD at $1.06 per $100, and says to verify them at hctax.net.",
    builders: [
      {
        name: "Drees Homes",
        detail:
          "Named on the Everly builders page, with model addresses at 18811 Peony Manor Lane and 18827 Peony Manor Lane, Hockley, TX 77447. The Drees Everly 45 page did not print a starting price. Drees does publish a USDA financing page for Everly.",
      },
      {
        name: "Perry Homes",
        detail:
          "45-foot section from the $340s, about 1,600 to 2,700 square feet. 50-foot section from the $420s, about 2,200 to 3,400 square feet. 60-foot section from the $570s, about 2,700 to 4,100 square feet. Model addresses on Peony Manor Lane.",
      },
      {
        name: "Westin Homes",
        detail:
          "50-foot section from $489,892, about 3,040 to 3,400 square feet. Model at 18823 Peony Manor Lane, Hockley, TX 77447. The Westin Everly page did not print a current incentive. Ask Natalie about current incentives.",
      },
    ],
    amenities: [
      "Resort-style pool",
      "Amenity center",
      "Fitness center",
      "Pickleball courts",
      "Playground",
      "Walking trails",
    ],
    schoolDistrict: "Waller ISD",
    schools:
      "Everly says students are zoned to Waller ISD. The FAQ lists Bryan Lowe Elementary (Pre-K to 5th), W.C. Schultz Junior High (6th to 8th), and Waller High School (9th to 12th). The education page lists Lowe at 31502 Conifer Farm Drive, Hockley, TX 77447, Schultz at 20950 Field Store Rd, Waller, TX 77484, and Waller High at 31213 Waller Spring Creek Rd, Waller, TX 77484. The FAQ says boundaries can change.",
    sources: [
      { label: "Everly FAQ", url: "https://www.everlytx.com/faq/" },
      { label: "Everly builders", url: "https://www.everlytx.com/builders/" },
      { label: "Everly community", url: "https://www.everlytx.com/community/" },
      { label: "Everly schools", url: "https://www.everlytx.com/education/" },
      { label: "Johnson Development, Everly", url: "https://www.johnsondevelopment.com/hockley-tx/mpc_everly" },
      { label: "Perry Homes at Everly", url: "https://www.perryhomes.com/new-homes/texas/houston/everly" },
      { label: "Westin Homes at Everly", url: "https://www.westin-homes.com/communities/houston/everly" },
      { label: "Drees Homes Everly 45", url: "https://www.dreeshomes.com/new-homes-houston/hockley/comm-everly/everly-45/" },
      { label: "Drees Homes, Everly USDA financing", url: "https://www.dreeshomes.com/new-homes-houston/promotions/everly-usda/" },
      { label: "Perry Homes Year End Sales Event 2026", url: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston" },
    ],
    metaDescription:
      "Everly new homes in Waller, TX. A Johnson Land Ventures community in Hockley, and a Johnson Development Corp. affiliate. Call Natalie at (832) 981-5271.",
    faqs: [
      {
        question: "Is Everly in Cypress, Katy, or Hockley?",
        answer:
          "The published address is 21821 Everly Fields Blvd, Hockley, TX 77447. The community markets itself as near Cypress and Hockley, and Johnson Development says it is off the Grand Parkway. The FAQ lists Harris County tax entities and Waller ISD schools.",
      },
      {
        question: "What do new homes in Everly cost?",
        answer:
          "The builders page says prices from the $400s. Perry Homes lists sections from the $340s, the $420s, and the $570s. Westin Homes lists its 50-foot section from $489,892. The Drees page did not print a starting price.",
      },
      {
        question: "What schools does Everly name?",
        answer:
          "Waller ISD. The FAQ lists Bryan Lowe Elementary, W.C. Schultz Junior High, and Waller High School, and says to verify enrollment with the district.",
      },
      {
        question: "What are the HOA dues?",
        answer:
          "The FAQ says the current annual HOA assessment is $1,100, managed by Sterling Association Services.",
      },
    ],
  },
  {
    slug: "sunterra",
    citySlug: "waller",
    alsoListedOn: ["katy"],
    name: "Sunterra",
    developer: "Starwood Land",
    address: "North of I-10 and west of the Grand Parkway. Many sales addresses use Katy, TX",
    location:
      "Starwood Land places Sunterra just north of Interstate 10 and west of the Grand Parkway. Marketing often says Katy. Royal ISD campuses on the school page use Brookshire and Pattison addresses, which is why it is grouped with the Waller County new-home search. Confirm the city and county on the survey for the lot you like.",
    summary:
      "Sunterra is a Starwood Land community with two amenity villages, The Sol Club and The Retreat. The developer's 2025-2026 brochure says Sunterra was the top-selling community in Texas for a third straight year. Homes are served by Katy ISD and Royal ISD, depending on the section.",
    priceNote:
      "The builder page says new homes are priced from the high $200s to the $800s. That range covers very different sections. Get the price for the district and homesite width you actually want.",
    homes:
      "The brochure describes lake-view homes, a gated section, on-site school sites, and the Shops at Sunterra. It does not replace a lot-level survey for county, MUD, or school zone.",
    builders: [
      {
        name: "Builder directory",
        detail:
          "The Sunterra builder page names Brohn Homes, CastleRock Communities, Chesmar, and D.R. Horton, and says additional builders are selling. Prices on that page run from the high $200s to the $800s. Confirm the builder for the section.",
      },
    ],
    amenities: [
      "The Sol Club, with a Crystal Lagoon, white-sand beach, kayaking, and paddleboarding",
      "The Retreat, with a resort pool, lazy river, clubhouse, fitness lawn, splash pad, and dog park",
      "GreenBolt Trail, described as a 12-foot-wide path through the community",
      "A lifestyle calendar and the Shops at Sunterra",
    ],
    schoolDistrict: "Katy ISD and Royal ISD",
    schools:
      "Sunterra says sections are zoned to Katy ISD or Royal ISD. The school page lists Katy ISD campuses including Cross Elementary, Robertson Elementary, McElwain Elementary, Haskett Junior High, Nelson Junior High, Katy High School, and Paetow High School, plus a future Katy ISD elementary. Royal ISD names include Royal Early Childhood Center, Royal Elementary, Royal Prairie Elementary, and Royal STEM Academy. The brochure says zones can change. Confirm the lot.",
    sources: [
      { label: "Sunterra builders", url: "https://sunterratx.com/homebuilders/" },
      { label: "Sunterra schools", url: "https://sunterratx.com/schools/" },
      {
        label: "2025-2026 brochure",
        url: "https://sunterratx.com/wp-content/uploads/2026/03/SUN-25046-Brochure-Update-2025-2026-1_v6_web.pdf",
      },
    ],
    faqs: [
      {
        question: "Why is Sunterra on the Waller page?",
        answer:
          "Sunterra is marketed with Katy addresses and is also served in part by Royal ISD, whose campuses are in Brookshire and Pattison in Waller County. The Katy ISD sections are a different zone. Ask Natalie to sort the section before you compare taxes or schools.",
      },
      {
        question: "What are the two amenity villages?",
        answer:
          "The Sol Club is built around a Crystal Lagoon with a beach, kayaking, and paddleboarding. The Retreat is built around a pool and lazy river, with a clubhouse, splash pad, and dog park. A 12-foot GreenBolt Trail connects the community.",
      },
      {
        question: "What is the published price range?",
        answer:
          "Sunterra's builder page says new homes run from the high $200s to the $800s. The range mixes Katy ISD and Royal ISD sections, so compare the specific builder and lot.",
      },
    ],
  },
  {
    slug: "sunterra-lakes",
    citySlug: "waller",
    alsoListedOn: ["katy"],
    name: "Sunterra Lakes",
    developer: "Starwood Land",
    address: "Brookshire, in Waller County, north of I-10 and west of the Grand Parkway",
    location:
      "Sunterra Lakes is the Starwood Land community next to Sunterra. The community site says it is just outside Katy. Century Communities places it in Brookshire, in Waller County, about 30 miles from downtown Houston, north of I-10 and west of the Grand Parkway.",
    summary:
      "Sunterra Lakes is a 1,463-acre community on the Waller County side of the Katy and Brookshire line. Starwood Land says residents can use Sunterra's Sol Club while the Sunterra Lakes amenity is built, and that students attend Royal ISD. A future on-site elementary is shown on the plan.",
    priceNote:
      "The Sunterra Lakes overview does not publish a single starting price. Century Communities is one builder with a Brookshire page for the community. Ask each builder for the current sheet.",
    homes: "1,463 acres. The developer describes a range of home choices and a lifestyle director. A home count is not printed on the overview page reviewed here.",
    builders: [
      {
        name: "Century Communities",
        detail: "Publishes a Sunterra Lakes community page for Brookshire in Waller County",
      },
      {
        name: "Additional builders",
        detail: "The developer describes diverse home choices and does not limit the community to one builder on the overview. Confirm who is open.",
      },
    ],
    amenities: [
      "Immediate access to Sunterra's Sol Club lagoon, beach, clubhouse, pickleball, and playgrounds while the local amenity is under construction",
      "Planned Sunterra Lakes amenities described by Century Communities: walking paths, a quarter-mile track, playground, splash pad, volleyball, basketball, shaded pickleball, a fitness course, a pavilion, and an event lawn",
    ],
    schoolDistrict: "Royal ISD",
    schools:
      "Sunterra Lakes says children attend Royal ISD. The brochure names Royal Early Childhood Center, Royal Elementary, Royal STEM Academy, Royal Junior High, and Royal High School. The plan includes a proposed on-site elementary. Confirm the campus for the lot.",
    sources: [
      { label: "Sunterra Lakes homepage", url: "https://sunterralakestx.com/" },
      {
        label: "Sunterra Lakes brochure",
        url: "https://sunterralakestx.com/wp-content/uploads/2026/02/SL-25013-11x17-Brochure-v12-WEB.pdf",
      },
      {
        label: "Century Communities",
        url: "https://www.centurycommunities.com/find-your-new-home/texas/houston-metro/brookshire/sunterra-lakes/",
      },
    ],
    faqs: [
      {
        question: "Is Sunterra Lakes the same as Sunterra?",
        answer:
          "No. Sunterra Lakes is the 1,463-acre Starwood community next door. Residents are told they can use Sunterra's Sol Club while the Sunterra Lakes amenity is built. Schools published for Sunterra Lakes are Royal ISD.",
      },
      {
        question: "What county is Sunterra Lakes in?",
        answer:
          "Century Communities places Sunterra Lakes in Brookshire, in Waller County, north of I-10 and west of the Grand Parkway. Confirm the lot survey. Marketing also says the community is just outside Katy.",
      },
      {
        question: "Will there be a school on site?",
        answer:
          "The community says a future on-site elementary is proposed, and that students attend Royal ISD campuses including Royal Elementary, Royal STEM Academy, Royal Junior High, and Royal High School.",
      },
    ],
  },
  {
    slug: "wildrye",
    citySlug: "waller",
    name: "Wildrye",
    developer: "Developed by a Starwood Land affiliate",
    address: "22407 Sawyer Mountain Dr, Waller, TX 77484",
    location:
      "Wildrye is a 528-acre community in Waller County, north of Highway 290 off Stokes Road, near Stokesbury. The community publishes the information center at 22407 Sawyer Mountain Dr, Waller, TX 77484. Directions on the community site use Stokes Road.",
    summary:
      "Wildrye is a 528-acre master-planned community in Waller, TX, developed by a Starwood Land affiliate. The official site lists new homes from the high $200s to the $600s and names seven builders. HOA dues, the tax rate, and school ratings were not verified for this page. Ask Natalie.",
    priceNote:
      "The official Wildrye site says new homes run from the high $200s to the $600s. Last checked December 16, 2026. Prices change.",
    homes:
      "528 acres in Waller County. HOA dues and the tax rate were not verified. Ask Natalie.",
    builders: [
      {
        name: "Ashton Woods",
        detail: "Listed on livewildrye.com as of December 16, 2026. Ask Natalie about current incentives.",
      },
      {
        name: "Castlerock Communities",
        detail: "Listed on livewildrye.com as of December 16, 2026. Ask Natalie about current incentives.",
      },
      {
        name: "Chesmar Homes",
        detail: "Listed on livewildrye.com as of December 16, 2026. Ask Natalie about current incentives.",
      },
      {
        name: "DRB Homes",
        detail: "Listed on livewildrye.com as of December 16, 2026. Ask Natalie about current incentives.",
      },
      {
        name: "Drees Custom Homes",
        detail: "Listed on livewildrye.com as of December 16, 2026. Ask Natalie about current incentives.",
      },
      {
        name: "Highland Homes",
        detail: "Listed on livewildrye.com as of December 16, 2026. Ask Natalie about current incentives.",
      },
      {
        name: "David Weekley Homes",
        detail: "Listed on livewildrye.com as of December 16, 2026. Ask Natalie about current incentives.",
      },
    ],
    amenities: [
      "Resort-style pool",
      "Fitness center",
      "Playground",
      "Clubhouse",
      "Scenic trails",
      "Amenity Village plan: swimming pool, splash pad, playground, pickleball courts, amenity building with fitness and meeting room, and dog park. The community labels that map an artist rendering and says features can change.",
    ],
    schoolDistrict: "Waller ISD",
    schools:
      "The Wildrye schools page names Waller ISD and lists Cure Elementary School, W.C. Shultz Junior High, and Waller High School. School ratings were not verified. Ask Natalie. Confirm the campus for the lot.",
    sources: [
      { label: "Wildrye homepage", url: "https://livewildrye.com/" },
      { label: "Wildrye master plan", url: "https://livewildrye.com/masterplan/" },
      { label: "Wildrye location", url: "https://livewildrye.com/location/" },
      { label: "Wildrye amenities", url: "https://livewildrye.com/amenities/" },
      { label: "Wildrye schools", url: "https://livewildrye.com/schools/" },
      { label: "Wildrye information center", url: "https://livewildrye.com/information-center/" },
      { label: "Wildrye developer", url: "https://livewildrye.com/developer/" },
    ],
    seoTitle: "Wildrye New Homes in Waller, TX | Natalie Pilkinton",
    metaDescription:
      "Wildrye new homes in Waller, TX, from the high $200s to the $600s. Developed by a Starwood Land affiliate off Stokes Road. Call Natalie at (832) 981-5271.",
    faqs: [
      {
        question: "Where is Wildrye?",
        answer:
          "Wildrye is in Waller, TX, in Waller County, north of Highway 290 off Stokes Road, near Stokesbury. The information center address on the community site is 22407 Sawyer Mountain Dr, Waller, TX 77484.",
      },
      {
        question: "What do new homes in Wildrye cost?",
        answer:
          "The official Wildrye site says new homes run from the high $200s to the $600s. That range was last checked December 16, 2026. Ask Natalie for the plan and homesite you want.",
      },
      {
        question: "Who builds at Wildrye?",
        answer:
          "As of December 16, 2026, livewildrye.com lists Ashton Woods, Castlerock Communities, Chesmar Homes, DRB Homes, Drees Custom Homes, Highland Homes, and David Weekley Homes. Ask Natalie about current incentives.",
      },
      {
        question: "What are the HOA dues and the tax rate at Wildrye?",
        answer: "HOA dues and the tax rate were not verified for this page. Ask Natalie.",
      },
      {
        question: "What schools does Wildrye name?",
        answer:
          "The community schools page names Waller ISD and lists Cure Elementary School, W.C. Shultz Junior High, and Waller High School. School ratings were not verified. Ask Natalie.",
      },
      {
        question: "Who develops Wildrye?",
        answer: "The official site says Wildrye is developed by a Starwood Land affiliate. The master plan page describes a 528-acre community in Waller County.",
      },
    ],
  },
  {
    slug: "the-highlands",
    citySlug: "porter",
    name: "The Highlands",
    developer: "Caldwell Communities",
    address: "21875 Zion Drive, Porter, TX 77365",
    location:
      "The Highlands is in Porter, in Montgomery County, just off the Grand Parkway (Texas 99). Caldwell describes it as north of Houston and a short drive east of The Woodlands and Conroe.",
    summary:
      "The Highlands is a 2,300-acre Caldwell Communities master plan in Porter, planned for about 4,000 homes. The community says it won the Greater Houston Builders Association 2024 Master Planned Community of the Year. Thirteen builders are listed, including a 55+ section called Fairway Pines.",
    priceNote:
      "The FAQ says new homes start from the $350s to $1 million and up. The builder directory is more specific, from Beazer in the mid $300s and Lennar from the $350s to Drees from the mid $600s and Partners in Building from the $650s.",
    homes:
      "About 2,300 acres and 4,000 homes at completion. Fairway Pines is the 55+ section, with Caldwell Homes from the $460s and Encore by David Weekley Homes.",
    builders: [
      { name: "Beazer Homes", detail: "From the mid $300s" },
      { name: "Chesmar Homes", detail: "From the $400s" },
      { name: "Coventry Homes", detail: "From the $370s" },
      { name: "David Weekley Homes", detail: "From the $340s, plus Encore in the 55+ section" },
      { name: "Drees Homes", detail: "From the mid $600s" },
      { name: "Highland Homes", detail: "From the $380s" },
      { name: "Lennar", detail: "From the $350s" },
      { name: "Newmark Homes", detail: "From the $440s" },
      { name: "Partners in Building", detail: "From the $650s" },
      { name: "Perry Homes", detail: "From the $370s" },
      { name: "Ravenna Homes", detail: "From the $400s" },
      { name: "Village Builders", detail: "From the $450s" },
      { name: "Caldwell Homes", detail: "55+ homes at Fairway Pines, from the $460s" },
    ],
    amenities: [
      "18-hole golf course, driving range, and clubhouse",
      "Discovery Cove amenity complex with a resort pool, waterpark, lazy river, and fitness center",
      "More than 30 miles of trails, lakes, a 200-acre natural preserve, event lawn, playgrounds, tennis, and pickleball",
      "On-site lifestyle staff. The community publishes an annual CAI fee of about $1,584, which it says includes a social golf membership",
    ],
    schoolDistrict: "New Caney ISD",
    schools:
      "The Highlands says students are zoned to New Caney ISD. Highlands Elementary is on site and opened for the 2025-2026 school year. The community says Highlands Middle is planned to open in fall 2027. The FAQ also names White Oak Middle School, Pine Valley Middle School, and Porter High School. Confirm the current secondary zone.",
    sources: [
      { label: "The Highlands homepage", url: "https://thehighlands.com/" },
      { label: "The Highlands builders", url: "https://thehighlands.com/builders/" },
      { label: "The Highlands FAQ", url: "https://thehighlands.com/community/frequently-asked-questions/" },
      { label: "The Highlands schools", url: "https://thehighlands.com/gallery/schools/" },
      {
        label: "FAQ PDF",
        url: "https://thehighlands.com/wp-content/uploads/2026/04/Highlands_FAQ_v8-1.31.26-1.pdf",
      },
    ],
    faqs: [
      {
        question: "What do homes cost in The Highlands?",
        answer:
          "The community FAQ says new homes run from the $350s to $1 million and up. Builder starting prices on the directory include David Weekley from the $340s, Beazer from the mid $300s, and Partners in Building from the $650s.",
      },
      {
        question: "What school is inside The Highlands?",
        answer:
          "Highlands Elementary, a New Caney ISD campus, opened on site for the 2025-2026 school year. The community says Highlands Middle is planned for fall 2027. The FAQ also names White Oak Middle, Pine Valley Middle, and Porter High School.",
      },
      {
        question: "Is there golf in The Highlands?",
        answer:
          "Yes. The community publishes an 18-hole golf course, a driving range, and a clubhouse, and says the annual CAI fee of about $1,584 includes a social membership. Confirm the current fee and what the membership includes.",
      },
    ],
  },
  {
    slug: "valley-ranch",
    citySlug: "porter",
    alsoListedOn: ["new-caney"],
    name: "Valley Ranch",
    developer: "The Signorelli Company",
    address: "US 59 and the Grand Parkway, Porter, TX",
    location:
      "Valley Ranch is a Signorelli Company community at US 59/69 and the Grand Parkway. The developer markets it as Porter and says downtown Houston is about 25 minutes away. The Kingwood and Humble area and The Woodlands are the nearby job and shopping centers it names.",
    summary:
      "Valley Ranch is a 1,400-acre master-planned community planned for 1,500 single-family homes and more than 1,000 multifamily residences. The about page lists New Caney ISD schools inside the community and a planned 240-acre town center.",
    priceNote:
      "The about page says new homes by First America Homes, Legend Homes, D.R. Horton, and CastleRock Communities are priced from the $200,000s to the $400,000s. A new-homes page on the same site says prices range from the $180s to the $400s. Use the builder's current price.",
    homes:
      "1,400 acres, with 1,500 single-family homes and more than 1,000 multifamily homes in the plan. The new-homes page also names Signorelli Homes among the model builders.",
    builders: [
      { name: "First America Homes", detail: "Named on the Valley Ranch about page and the new-homes page" },
      { name: "Legend Homes", detail: "Named on both Valley Ranch pages" },
      { name: "D.R. Horton", detail: "Named on the about page" },
      { name: "CastleRock Communities", detail: "Named on the about page" },
      { name: "Signorelli Homes", detail: "Named on the new-homes page as a current model builder" },
    ],
    amenities: [
      "Valley Ranch Recreation Center",
      "150 acres of parks and green space",
      "The Grove, a planned 135-acre nature preserve with seven lakes and forested trails",
      "A planned 240-acre Valley Ranch Town Center, described as more than 1.5 million square feet of shopping, dining, and entertainment",
    ],
    schoolDistrict: "New Caney ISD",
    schools:
      "Both Valley Ranch pages say children can attend New Caney ISD, and the new-homes page says schools are located within the community. The pages reviewed here do not name the campuses. Confirm the address with New Caney ISD.",
    sources: [
      { label: "About Valley Ranch", url: "https://www.valley-ranch.com/valley-ranch-residential" },
      { label: "New homes in Porter", url: "https://www.valley-ranch.com/new-homes-porter" },
    ],
    faqs: [
      {
        question: "Is Valley Ranch in Porter or New Caney?",
        answer:
          "The Signorelli Company markets Valley Ranch as a Porter community at US 59 and the Grand Parkway, and says students attend New Caney ISD. New Caney is the neighboring city and the school district. Use the homesite address when you check taxes.",
      },
      {
        question: "Who is building in Valley Ranch?",
        answer:
          "The about page lists First America Homes, Legend Homes, D.R. Horton, and CastleRock Communities, from the $200,000s to the $400,000s. The new-homes page also lists Signorelli Homes and a range from the $180s to the $400s.",
      },
      {
        question: "What is The Grove?",
        answer:
          "The developer describes The Grove as a 135-acre nature preserve and park next to the planned town center, with seven lakes and forested trails. The town center itself is described as 240 acres and still planned.",
      },
    ],
  },
  {
    slug: "harrington-trails",
    citySlug: "splendora",
    alsoListedOn: ["new-caney"],
    name: "Harrington Trails",
    developer: "Forestar, with homes by D.R. Horton",
    address: "20715 Central Concave Drive, New Caney, TX 77372",
    location:
      "D.R. Horton places Harrington Trails at The Canopies on Highway 242 in New Caney, about four miles from US 59/69 and about 20 minutes from I-45. Forestar announced it as a northeast Houston community served by Splendora ISD. It is filed under Splendora because of that school zone.",
    summary:
      "Harrington Trails is a Forestar community sold by D.R. Horton's Express series. The current builder page says homes start at $249,990 and at about 1,412 square feet, with an on-site elementary school, a pool, a splash pad, trails, and a playground.",
    priceNote:
      "D.R. Horton lists homes from $249,990. The 2020 opening announcement said homes started in the $180s. Use the current builder price, not the opening price.",
    homes:
      "Express series homes with 3 to 5 bedrooms, 2 to 3 baths, 1 or 2 stories, from about 1,412 square feet. The 2020 announcement described eight floor plans of about 1,412 to 2,482 square feet.",
    builders: [
      {
        name: "D.R. Horton",
        detail: "Express series from $249,990, from about 1,412 square feet, at 20715 Central Concave Drive, New Caney, TX 77372",
      },
    ],
    amenities: [
      "Swimming pool and splash pad",
      "Walking and running trails",
      "Playground with a covered picnic area",
      "On-site elementary school",
    ],
    schoolDistrict: "Splendora ISD",
    schools:
      "D.R. Horton lists Timber Lakes Elementary (Pre-K through 6) about 0.2 miles away, Splendora Junior High (grades 7 and 8), and Splendora High School (grades 9 through 12). Forestar said Timber Lakes opened on site in August 2020. Confirm the current zone.",
    sources: [
      {
        label: "D.R. Horton: Harrington Trails at The Canopies",
        url: "https://www.drhorton.com/texas/houston/new-caney/harrington-trails-at-the-canopies",
      },
      {
        label: "Forestar opening announcement",
        url: "https://harringtontrails.com/news/forestar-group-inc-proudly-announces-opening-harrington-trails-community",
      },
    ],
    faqs: [
      {
        question: "Is Harrington Trails in Splendora or New Caney?",
        answer:
          "The model address D.R. Horton publishes is 20715 Central Concave Drive, New Caney, TX 77372, on Highway 242. The schools it lists are Splendora ISD, including on-site Timber Lakes Elementary. Both labels show up in listings.",
      },
      {
        question: "What is the starting price?",
        answer:
          "D.R. Horton's community page lists Harrington Trails at The Canopies from $249,990, with plans from about 1,412 square feet and 3 to 5 bedrooms. Incentives change that number.",
      },
      {
        question: "What amenities are published?",
        answer:
          "D.R. Horton lists a pool, a splash pad, walking trails, a playground, and an on-site elementary school.",
      },
    ],
  },
  {
    slug: "the-canopies",
    citySlug: "splendora",
    name: "The Canopies",
    developer: "Sold by D.R. Horton. School sites involve Splendora ISD.",
    address: "Splendora, TX 77372",
    location:
      "D.R. Horton lists The Canopies in Splendora, TX 77372, as a nearby community on the Harrington Trails page. Splendora ISD has described The Canopies as the site of a junior high and as the alternate site for a replacement elementary school.",
    summary:
      "The Canopies is a D.R. Horton community in Splendora. The Harrington Trails page lists it with homes from the $200s and plans from about 1,156 square feet. It is also a school site for Splendora ISD, separate from the homes themselves.",
    priceNote:
      "The nearby-community card says homes from the $200s, 3 to 6 bedrooms, 2 to 3 baths, and from 1,156 square feet. That card is a snapshot. Open the current D.R. Horton price list before you compare it with Harrington Trails.",
    homes: "D.R. Horton describes 1 and 2 story plans with 3 to 6 bedrooms, from about 1,156 square feet.",
    builders: [
      {
        name: "D.R. Horton",
        detail: "Listed from the $200s, from about 1,156 square feet, in Splendora, TX 77372",
      },
    ],
    amenities: [
      "Amenity details beyond the home card were not on the page reviewed here. Ask the sales office what is open before you count on a pool or park.",
    ],
    schoolDistrict: "Splendora ISD",
    schools:
      "In a May 9, 2024 letter, Splendora ISD said it moved a planned Greenleaf Elementary replacement to The Canopies, next to a junior high site the district said was slated to open in August 2025. Confirm which campus a specific lot is zoned to now.",
    sources: [
      {
        label: "D.R. Horton nearby listing on the Harrington Trails page",
        url: "https://www.drhorton.com/texas/houston/new-caney/harrington-trails-at-the-canopies",
      },
      {
        label: "Splendora ISD letter, May 9, 2024",
        url: "https://www.splendoraisd.org/view-all-news/news-details/~board/district-news/post/greenleaf-elementary-school-replacement-project-update",
      },
    ],
    faqs: [
      {
        question: "How is The Canopies different from Harrington Trails?",
        answer:
          "D.R. Horton lists them as separate communities. Harrington Trails at The Canopies uses a New Caney model address and starts at $249,990 on that page. The Canopies card says Splendora and homes from the $200s. Tour the model that matches the lot, not the similar name.",
      },
      {
        question: "Why do school plans mention The Canopies?",
        answer:
          "Splendora ISD said in May 2024 that a junior high site and a replacement elementary site were at The Canopies. That is a district plan. Confirm today's zone for the address.",
      },
      {
        question: "What home sizes are listed?",
        answer:
          "The D.R. Horton card lists 3 to 6 bedrooms, 2 to 3 baths, one and two story plans, from about 1,156 square feet, priced from the $200s.",
      },
    ],
  },
  {
    slug: "pinewood-trails",
    citySlug: "splendora",
    alsoListedOn: ["new-caney"],
    name: "Pinewood Trails",
    developer: "LGI Homes",
    address: "25507 Greenwood Canyon Drive, Cleveland, TX 77328",
    location:
      "LGI Homes places the information center at 25507 Greenwood Canyon Drive, Cleveland, TX 77328, in east Montgomery County. The builder describes access to I-69, TX 105, and the Grand Parkway, and shopping in Cleveland, Splendora, and at Valley Ranch Town Center. A Splendora ISD letter identifies LGI as the developer of Pinewood Trails.",
    summary:
      "Pinewood Trails is an LGI Homes community in east Montgomery County, filed here because buyers searching Splendora and New Caney are usually looking at this corridor. LGI lists homes from $234,900, with a 4-acre park, splash pad, and trails.",
    priceNote:
      "LGI lists homes from $234,900. The page also shows a monthly figure that depends on the offer. Read the builder's conditions before you treat any monthly number as a payment.",
    homes:
      "LGI describes new 3 and 4 bedroom, one and two story homes. Included features listed by the builder include stainless appliances, fiber access, granite counters, and fenced back yards on the community page.",
    builders: [
      { name: "LGI Homes", detail: "From $234,900. Information center at 25507 Greenwood Canyon Drive, Cleveland, TX 77328" },
    ],
    amenities: [
      "4-acre community park with playgrounds, a splash pad, picnic areas, and a covered pavilion",
      "Walking trails, ponds, green space, grills, and a shade ramada",
      "Fiber access, as listed by LGI",
    ],
    schoolDistrict: "Confirm the zone. A planned campus here was moved.",
    schools:
      "On May 9, 2024, Splendora ISD said a Greenleaf Elementary replacement that had been planned at Pinewood Trails was moved to The Canopies after problems with the Pinewood Trails site. Do not assume an on-site school. Confirm the current district and campus for the lot.",
    sources: [
      { label: "LGI Homes: Pinewood Trails", url: "https://www.lgihomes.com/texas/houston/pinewood-trails" },
      {
        label: "Splendora ISD letter, May 9, 2024",
        url: "https://www.splendoraisd.org/view-all-news/news-details/~board/district-news/post/greenleaf-elementary-school-replacement-project-update",
      },
    ],
    faqs: [
      {
        question: "Is Pinewood Trails in Splendora?",
        answer:
          "The information center address LGI publishes is in Cleveland, TX 77328, in east Montgomery County. The community is a common search for Splendora and New Caney buyers because of the roads and the Splendora ISD conversation around the site. Use the lot address for schools and taxes.",
      },
      {
        question: "What is the starting price at Pinewood Trails?",
        answer: "LGI Homes lists Pinewood Trails from $234,900, with 3 and 4 bedroom plans. Confirm the incentive and the monthly offer on the builder's page.",
      },
      {
        question: "Is there a school inside Pinewood Trails?",
        answer:
          "Not according to the May 9, 2024 Splendora ISD letter. The district said a planned elementary at Pinewood Trails was moved to The Canopies. Confirm the current zone.",
      },
    ],
  },
  {
    slug: "tavola",
    citySlug: "new-caney",
    name: "Tavola",
    developer: "Friendswood Development Company",
    address: "Model addresses on Sentosa Bluff Court, New Caney, TX 77357",
    location:
      "Friendswood Development places Tavola in New Caney, with access to US 59 and the Grand Parkway. The developer says that puts residents toward the Greenspoint business district, downtown Houston, and George Bush Intercontinental Airport.",
    summary:
      "Tavola is a Friendswood Development community in New Caney, set in woods with greenbelt trails and lakes. The developer page lists Lennar, Perry Homes, Westin Homes, and M/I Homes, plus a rec center, pool, clubhouse, and a zip line.",
    priceNote:
      "The Friendswood builder list includes Lennar from the $210s on 40-foot homesites, M/I Homes from the $300s on 50-foot homesites, Perry Homes from the $460s on 55-foot homesites, and Westin Homes from the $490s on 55-foot homesites. Those are the figures printed on the developer page and may not be today's price. Ask the builder.",
    homes:
      "Friendswood lists Lennar on 40-foot, 50-foot, 55-foot, and 65-foot homesites, Perry on 55-foot and 65-foot homesites, Westin on 55-foot homesites, and M/I on 50-foot homesites. An East Montgomery County improvement district table has described Tavola as a large lot plan. Use the developer page, not that table, for who is selling.",
    builders: [
      { name: "Lennar", detail: "From the $210s on 40-foot homesites, with other Lennar collections listed from the $220s, $280s, $320s, and $400s" },
      { name: "M/I Homes", detail: "From the $300s on 50-foot homesites. A model address on the page is 23408 Sentosa Bluff Court" },
      {
        name: "Perry Homes",
        detail:
          "The Friendswood page prints Perry from the $460s on 55-foot homesites and from the $480s on 65-foot homesites. Perry's Tavola sales-center page returned a 404 on December 10, 2026, and Tavola is not on Perry's active Houston community list. Ask Natalie about current availability rather than assuming Perry is selling here.",
      },
      { name: "Westin Homes", detail: "From the $490s on 55-foot homesites" },
    ],
    amenities: [
      "Rec center, pool, and clubhouse",
      "Greenbelt trails, parks, and lakes",
      "A zip line, listed by Friendswood among the amenity highlights",
    ],
    schoolDistrict: "New Caney ISD",
    schools:
      "Friendswood lists Tavola Elementary, Keefer Crossing Middle School, and New Caney High School, and says that list came from New Caney ISD for the 2021-2022 year and can change. Confirm the address with the district. The developer also published a 2022 total tax estimate of 3.43 percent and said to verify it with the taxing units.",
    sources: [
      { label: "Friendswood Development: Tavola", url: "https://friendswooddevelopment.com/communities/master-planned/tavola" },
    ],
    faqs: [
      {
        question: "Who is building in Tavola?",
        answer:
          "The Friendswood Development page lists Lennar, M/I Homes, Perry Homes, and Westin Homes. Perry's Tavola page returned a 404 on December 10, 2026, and Tavola is not on Perry's active Houston list. Ask Natalie about current Perry availability. Confirm which of the other collections are still selling.",
      },
      {
        question: "What schools does Tavola name?",
        answer:
          "Friendswood names Tavola Elementary, Keefer Crossing Middle School, and New Caney High School, based on New Caney ISD information for 2021-2022. The developer says zones can change every year.",
      },
      {
        question: "Where is Tavola?",
        answer:
          "Model addresses on the developer page are on Sentosa Bluff Court and nearby streets in New Caney, TX 77357, with access to US 59 and the Grand Parkway.",
      },
    ],
  },
  {
    slug: "amira",
    citySlug: "tomball",
    name: "Amira",
    developer: "Published by the Amira community site. The site names Beazer Homes and Perry Homes as the builders.",
    address: "20508 Mueschke Road, Tomball, TX 77377",
    location:
      "Amira's site places the community just north of the Grand Parkway in Tomball, with access toward Tomball, Cypress, and The Woodlands.",
    summary:
      "Amira is a 554-acre master-planned community in Tomball. The community site names Beazer Homes and Perry Homes, The Resort at Amira, five lakes, trails, and Tomball ISD.",
    priceNote:
      "The builders page lists Beazer Homes from the $300s to the $660s and Perry Homes from the $300s to the $700s. Beazer's own page also shows a plan from $344,990. Prices change.",
    homes:
      "Beazer lists single-family plans of about 1,460 to 3,966 square feet on 45-foot and 50-foot homesites. Perry lists about 1,600 to 3,800 square feet on 45-foot homesites.",
    builders: [
      { name: "Beazer Homes", detail: "From the $300s to the $660s. About 1,460 to 3,966 square feet. Models on Bronco Ridge Drive." },
      { name: "Perry Homes", detail: "From the $300s to the $700s. About 1,600 to 3,800 square feet. Model on Bronco Ridge Drive." },
    ],
    amenities: [
      "The Resort at Amira, with a resort-style pool, sun decks, and shaded verandas",
      "Dog park, yoga studio, and a fitness center",
      "Event lawn, walking trails, and five lakes",
    ],
    schoolDistrict: "Tomball ISD",
    schools:
      "Amira says children attend Tomball ISD. The education page names West Elementary, which opened for the 2024-2025 school year for pre-kindergarten through fourth grade, at 18444 Cypress Heights Drive. The page does not name the intermediate, junior high, or high school. Confirm the full zone with Tomball ISD.",
    sources: [
      { label: "Amira homepage", url: "https://amiratexas.com/" },
      { label: "Amira builders", url: "https://amiratexas.com/builders/" },
      { label: "Amira schools", url: "https://amiratexas.com/education/" },
    ],
    faqs: [
      {
        question: "Who builds in Amira?",
        answer:
          "The Amira site names two builders: Beazer Homes, from the $300s to the $660s, and Perry Homes, from the $300s to the $700s.",
      },
      {
        question: "What school does Amira name?",
        answer:
          "Amira says the community is in Tomball ISD and names West Elementary, opened for 2024-2025. Confirm the rest of the zone with the district.",
      },
      {
        question: "Where is The Resort at Amira?",
        answer:
          "The community describes The Resort at Amira as the recreation complex, with a resort-style pool, a dog park, a yoga studio, a fitness center, and an event lawn. The published address is 20508 Mueschke Road, Tomball, TX 77377.",
      },
    ],
  },
  {
    slug: "oakhill-reserve",
    citySlug: "tomball",
    name: "Oakhill Reserve",
    developer: "Sold by Tri Pointe Homes and Toll Brothers. A single developer is not named on those pages.",
    address: "22514 Pearl Valley Drive, Tomball, TX 77377",
    location:
      "Tri Pointe places Oakhill Reserve near the Grand Parkway in Tomball. Toll Brothers has also used 22414 Decker Prairie Rosehill Road as a community address.",
    summary:
      "Oakhill Reserve is a new Tomball community with Tri Pointe Homes and Toll Brothers both publishing homes. Both say the community is in Tomball ISD.",
    priceNote:
      "Tri Pointe lists homes from the high $300s, with a 50-foot collection from the mid $400s. Checked December 10, 2026, Toll Brothers lists the Foxtail Collection from $339,995. Longleaf was previously listed from $449,995. Ask Natalie for the current Longleaf price.",
    homes:
      "Tri Pointe: 45-foot plans about 2,128 to 2,931 square feet, and 50-foot plans about 2,391 to 3,289 square feet. Toll Brothers: Foxtail about 1,884 to 3,039 square feet and Longleaf about 2,230 to 3,436 square feet, on 45-foot and 50-foot homesites.",
    builders: [
      { name: "Tri Pointe Homes", detail: "From the high $300s on 45-foot homesites and from the mid $400s on 50-foot homesites. Address 22514 Pearl Valley Drive." },
      {
        name: "Toll Brothers",
        detail:
          "Checked December 10, 2026. Foxtail Collection from $339,995. Longleaf was previously listed from $449,995. Ask Natalie for the current Longleaf price.",
      },
    ],
    amenities: [
      "Toll Brothers' April 2026 opening note describes a resort-style pool, green space, walking and biking trails, pickleball, and a playground",
      "Tri Pointe says the community is planned for recreation and everyday comfort and does not print a separate amenity list",
    ],
    schoolDistrict: "Tomball ISD",
    schools:
      "Tri Pointe and Toll Brothers both say Oakhill Reserve is zoned to Tomball ISD. Neither page names the campus list. Confirm the address with the district.",
    sources: [
      { label: "Tri Pointe Homes", url: "https://www.tripointehomes.com/tx/houston/oakhill-reserve" },
      { label: "Toll Brothers", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Oakhill-Reserve" },
      { label: "Toll Brothers opening note", url: "https://www.tollbrothers.com/blog/toll-brothers-at-oakhill-reserve-tomball-texas-grand-openings" },
    ],
    faqs: [
      {
        question: "Who is selling in Oakhill Reserve?",
        answer:
          "Tri Pointe Homes publishes homes from the high $300s. Checked December 10, 2026, Toll Brothers lists the Foxtail Collection from $339,995. Ask Natalie for the current Longleaf price.",
      },
      {
        question: "What school district is Oakhill Reserve in?",
        answer: "Both builder pages say Tomball ISD. Confirm the campus for the homesite.",
      },
      {
        question: "What amenities does Toll Brothers describe?",
        answer:
          "The April 2026 opening note lists a resort-style pool, green space, walking and biking trails, pickleball courts, and a playground.",
      },
    ],
  },
  {
    slug: "elyson",
    citySlug: "katy",
    name: "Elyson",
    developer: "Brookfield Residential builds in Elyson and the community site is elyson.com.",
    address: "7303 Prairie Lakeshore Lane, Katy, TX 77493",
    location:
      "From the Grand Parkway, exit FM 529 and travel west, then follow Elyson Village Road. FM 529 is north of I-10. The welcome center is 7303 Prairie Lakeshore Lane, Katy, TX 77493.",
    summary:
      "Elyson is a Katy master-planned community north of I-10. The homepage says there are 9 builders and 27 model homes, with new homes from Brookfield Residential and David Weekley starting in the low $300s. Sections west of Peek Road are Katy ISD. Sections east of Peek Road are Cy-Fair ISD.",
    priceNote:
      "The builders page lists Brookfield Residential and Chesmar Homes from the low $300s, Beazer Homes and David Weekley from the mid $300s, and Highland Homes and Toll Brothers from the low to mid $400s. The homepage also says homes from the low $300s.",
    homes:
      "Published size ranges include Brookfield about 1,594 to 3,808 square feet, Chesmar about 1,474 to 4,011 square feet, and Highland collections up to about 4,994 square feet. The homepage describes paired homes, single-family homes, luxury homes, and single-story plans.",
    builders: [
      { name: "Beazer Homes", detail: "About 1,604 to 2,828 square feet, from the mid $300s" },
      { name: "Brookfield Residential", detail: "About 1,594 to 3,808 square feet, from the low $300s" },
      { name: "Chesmar Homes", detail: "About 1,474 to 4,011 square feet, from the low $300s" },
      { name: "David Weekley Homes", detail: "About 1,639 to 2,795 square feet, from the mid $300s" },
      { name: "Highland Homes", detail: "Collections from the low $400s and the mid $400s, with plans up to about 4,994 square feet" },
      {
        name: "Toll Brothers",
        detail:
          "Checked December 10, 2026. Cypress, Sycamore, and Aspen collections, from $404,995. Earlier Elyson copy listed collections from the mid $400s, about 2,210 to 4,634 square feet and about 2,410 to 3,905 square feet.",
      },
      {
        name: "Perry Homes",
        detail:
          "Checked December 10, 2026. 45-foot homesites from the $440s, 55-foot from the $540s, 65-foot from the $670s, 70-foot from the $730s, and Valencia 65-foot from the $850s.",
      },
    ],
    amenities: [
      "The homepage describes parks and a new neighborhood where Brookfield and David Weekley models start in the low $300s",
      "A full amenity inventory is not printed on the builders or schools pages reviewed here. Ask at the welcome center which parks and pools are open",
    ],
    schoolDistrict: "Katy ISD west of Peek Road. Cy-Fair ISD east of Peek Road.",
    schools:
      "Elyson says students west of Peek Road attend Katy ISD, including Boudny Elementary, McElwain Elementary, Nelson Junior High, and Freeman High School. Students east of Peek Road attend Cy-Fair ISD. Harmony School of Excellence - Katy, a public charter, is on site and the community says it accepts students from either side. Confirm the lot.",
    sources: [
      { label: "Elyson homepage", url: "https://www.elyson.com/" },
      { label: "Elyson builders", url: "https://www.elyson.com/homes/homebuilders/" },
      { label: "Elyson schools", url: "https://www.elyson.com/schools/" },
      { label: "Toll Brothers at Elyson", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Elyson" },
      { label: "Perry Homes at Elyson", url: "https://www.perryhomes.com/new-homes/texas/houston/elyson" },
    ],
    faqs: [
      {
        question: "Is Elyson north of I-10?",
        answer:
          "Yes. The directions on elyson.com start at the Grand Parkway and FM 529, which is north of Interstate 10. The welcome center is in Katy, TX 77493.",
      },
      {
        question: "Who is building in Elyson?",
        answer:
          "The builders page names Beazer Homes, Brookfield Residential, Chesmar Homes, David Weekley Homes, Highland Homes, and Toll Brothers, with starting prices from the low $300s to the mid $400s. Toll Brothers lists Cypress, Sycamore, and Aspen collections from $404,995 as of December 10, 2026. Perry Homes also publishes 45-foot through 70-foot sections, plus a Valencia 65-foot section. The homepage says the community has 9 builders.",
      },
      {
        question: "Which school district is Elyson in?",
        answer:
          "Elyson says west of Peek Road is Katy ISD and east of Peek Road is Cy-Fair ISD. Named Katy ISD campuses include Boudny Elementary, McElwain Elementary, Nelson Junior High, and Freeman High School.",
      },
    ],
  },
  {
    slug: "cane-island",
    citySlug: "katy",
    name: "Cane Island",
    developer: "Published at caneisland.com. The site does not name a separate development company on the pages reviewed here.",
    address: "2100 Cane Island Parkway, Katy, TX 77493",
    location:
      "Cane Island says it is three minutes from I-10 on Cane Island Parkway, just west of the Grand Parkway and north of I-10.",
    summary:
      "Cane Island is a Katy master-planned community north of I-10. The community says the final sections are selling, with six premier builders, 14 models, and an on-site Katy ISD elementary school.",
    priceNote:
      "The community says move-in ready homes run from the $400s to the millions. The builders page names William David Custom Homes from $1.75 million and up. A community news note has also listed David Weekley homes from the mid $300s on 50-foot homesites and from the mid $400s on 60-foot homesites, and Perry Homes from the $370s. Confirm who is still selling before you visit.",
    homes:
      "The hometown page says buyers can choose floor plans from six builders and that homesites include oversized lots. The Estates section has been described as half-acre custom homesites.",
    builders: [
      { name: "Six premier builders", detail: "The current hometown page says six builders and 14 models, with homes from the $400s to the millions. It does not print all six names in the text." },
      { name: "William David Custom Homes", detail: "From $1.75 million and up, listed on the builders page." },
      {
        name: "Perry Homes",
        detail:
          "Checked December 10, 2026. Perry calls this section Lakes of Cane Island and marks it Coming Soon. 45-foot homesites from the $430s, 55-foot from the $570s, 60-foot from the $600s, and 80-foot from the $820s. Ask Natalie whether any homes are open to tour.",
      },
    ],
    amenities: [
      "The hometown page lists an on-site Katy ISD elementary, a yoga studio, and an on-site restaurant",
      "The builders page points visitors to resort-style amenities at Cane Quarter",
    ],
    schoolDistrict: "Katy ISD",
    schools:
      "Cane Island says it is zoned to Katy ISD. Robertson Elementary is on site at 7400 Innovation Drive, northwest of Cane Island Parkway. The schools page does not name the junior high or high school. Confirm those with Katy ISD.",
    sources: [
      { label: "Cane Island hometown", url: "https://caneisland.com/hometown" },
      { label: "Cane Island builders", url: "https://caneisland.com/homes/builders" },
      { label: "Cane Island schools", url: "https://caneisland.com/schools" },
      { label: "Perry Homes at Lakes of Cane Island", url: "https://www.perryhomes.com/new-homes/texas/houston/cane-island" },
    ],
    faqs: [
      {
        question: "Is Cane Island north of I-10?",
        answer:
          "Yes. The community site says Cane Island is just west of the Grand Parkway and north of I-10, at 2100 Cane Island Parkway, Katy, TX 77493.",
      },
      {
        question: "What does a new home cost in Cane Island?",
        answer:
          "The community says move-in ready homes run from the $400s to the millions. William David Custom Homes is listed from $1.75 million and up.",
      },
      {
        question: "What school is inside Cane Island?",
        answer:
          "Robertson Elementary, a Katy ISD campus, is on site at 7400 Innovation Drive. Confirm junior high and high school with the district.",
      },
    ],
  },
  {
    slug: "audubon",
    citySlug: "magnolia",
    name: "Audubon",
    developer: "Published at audubonliving.com.",
    address: "40001 Audubon Parkway, Magnolia, TX 77354",
    location:
      "Audubon says it is in the Magnolia extraterritorial jurisdiction in Montgomery County, at SH 249 and FM 1488.",
    summary:
      "Audubon is a Magnolia master-planned community with several districts, homes the FAQ lists from the $270s to $1 million, and Magnolia ISD schools including an on-site elementary.",
    priceNote:
      "The FAQ says new homes run from the $270s to $1 million. The districts page lists Creekside from the high $200s to $1 million and Audubon Park from the high $400s to the $800s and up.",
    homes:
      "Creekside North is described with 40-foot and 50-foot homesites. Audubon Park is described with 60-foot and 70-foot homesites. Creekside South is described with 45-foot, 60-foot patio, and 80-foot homesites.",
    builders: [
      { name: "Creekside North", detail: "The FAQ names Anglia Homes and Smith Douglas Homes on 40-foot and 50-foot homesites. The districts page also names Century Communities, David Weekley, Drees, Newmark, Perry, and Sitterle in the Creekside districts." },
      { name: "Audubon Park", detail: "The FAQ names Drees Custom Homes, Empire, Perry Homes, and Ravenna Homes on 60-foot and 70-foot homesites." },
      { name: "Creekside South", detail: "The FAQ names David Weekley Homes, Drees Custom Homes, Newmark Homes, Perry Homes, and Sitterle Homes." },
      {
        name: "Perry Homes",
        detail:
          "Checked December 10, 2026. Perry Homes lists the Park section at 45-foot homesites from the $390s, 60-foot homesites from the $500s, and 70-foot homesites from the $580s. The district cards above also name Perry in Creekside and Audubon Park.",
      },
      {
        name: "Toll Brothers",
        detail:
          "Checked December 10, 2026. 80-foot lots from $719,995. Toll's Audubon community page lists about 3,623 to over 6,145 square feet. The Houston list card shows 4,033 to 5,989 square feet. Ask Natalie which range matches the plan. Sales address 38549 Dancing Pair Way, Magnolia, TX 77354. Magnolia ISD.",
      },
    ],
    amenities: [
      "Screech Park in Heron Heights, with a play structure, swings, lawns, and trails",
      "Legacy Park, with oak trees, a play area, picnic spots, and trails",
      "Audubon Park trail and a pond viewing area",
      "Future amenities named on the FAQ include a club amenity center, a resort-style pool, and a kids' pool",
    ],
    schoolDistrict: "Magnolia ISD",
    schools:
      "Audubon says students attend Magnolia ISD. The FAQ lists Audubon Elementary (fall 2024), Magnolia Parkway Elementary, Bear Branch Intermediate, Bear Branch Junior High, and Magnolia High School. Confirm the lot, because the FAQ says the first neighborhoods use that list.",
    sources: [
      { label: "Audubon FAQ", url: "https://audubonliving.com/faq/" },
      { label: "Audubon districts", url: "https://audubonliving.com/districts/" },
      { label: "Toll Brothers at Audubon", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Audubon" },
      { label: "Perry Homes at Audubon", url: "https://www.perryhomes.com/new-homes/texas/houston/audubon" },
      { label: "Toll Brothers Year-End Savings", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
    faqs: [
      {
        question: "Where is Audubon?",
        answer:
          "Audubon publishes 40001 Audubon Parkway, Magnolia, TX 77354, at SH 249 and FM 1488 in Montgomery County.",
      },
      {
        question: "What is the price range?",
        answer:
          "The FAQ says homes run from the $270s to $1 million. District pages break that into a Creekside range from the high $200s and an Audubon Park range from the high $400s.",
      },
      {
        question: "What schools does Audubon name?",
        answer:
          "Magnolia ISD, including Audubon Elementary, Magnolia Parkway Elementary, Bear Branch Intermediate, Bear Branch Junior High, and Magnolia High School.",
      },
    ],
  },
  {
    slug: "colton",
    citySlug: "magnolia",
    name: "COLTON",
    developer: "AIRIA Development",
    address: "42030 Texoma Way, Todd Mission, TX 77316",
    location:
      "The sales address is 42030 Texoma Way, Todd Mission, TX 77316. COLTON says the community spans three counties, with most of it in Montgomery County and smaller portions in Waller and Grimes Counties. Phase 1 is in Montgomery County, inside the extraterritorial jurisdiction of Todd Mission, at SH 249 (Aggie Expressway) and FM 1486. The community facts page says that is about 45 miles from College Station and about 45 miles from downtown Houston. From SH 249 north, exit FM 1486 and go south 0.2 miles. The entrance is on the right.",
    summary:
      "COLTON is a 5,700-acre AIRIA Development community in the Todd Mission area of Montgomery County. The developer says about 11,000 single-family homes are planned at build-out. Phase 1 has about 685 lots and 11 builders. Builder pages start in the $300s. Arroyos Park is set to open in 2026.",
    priceNote:
      "Village Builders lists homes from the $300s. Other builder pages list David Weekley Homes from the $340s and the $550s, Westin Homes from the $390s and the $520s, Beazer Homes from the $420s, Highland Homes from the $420s and the $510s, Perry Homes from the $440s, Coventry Homes from the $510s, Drees Homes from the $590s, J. Patrick Homes from the $770s, Fedrick Harris Estate Homes from the high $870s, and Partners in Building from the $970s. Prices change.",
    homes:
      "About 5,700 acres, with approximately 11,000 single-family homes at build-out. Phase 1 is about 685 lots, 45 to 80 feet wide, with minimum depths starting at 125 feet, and 11 builders. The community page lists 2026 HOA dues of $1,440 per year, managed by Crest Management. It also prints a 2025 combined tax rate of $3.0808 per $100 of valuation and says those rates are estimates to verify.",
    builders: [
      {
        name: "Beazer Homes",
        detail: "55-foot lots, 1,800 to 3,200 square feet, from the $420s. Model home open.",
      },
      {
        name: "Coventry Homes",
        detail: "65-foot lots, 2,600 to 4,100 square feet, from the $510s. Model home open.",
      },
      {
        name: "David Weekley Homes",
        detail:
          "45-foot lots, 1,500 to 2,700 square feet, from the $340s. 65-foot lots, 2,600 to 4,100 square feet, from the $550s. Model homes open.",
      },
      {
        name: "Drees Homes",
        detail: "70-foot lots, 2,800 to 4,600 square feet, from the $590s. Model home open.",
      },
      {
        name: "Highland Homes",
        detail:
          "50-foot lots, 1,600 to 2,900 square feet, and 60-foot lots, 2,400 to 3,700 square feet, from the $420s and the $510s. Model homes open.",
      },
      {
        name: "J. Patrick Homes",
        detail: "70-foot lots, 2,800 to 4,600 square feet, from the $770s. Model home open.",
      },
      {
        name: "Fedrick Harris Estate Homes",
        detail:
          "80-foot lots, 3,500 to 5,750 square feet, from the high $870s. Model home open. The COLTON incentives page did not list a current offer for this builder. Ask Natalie about current incentives.",
      },
      {
        name: "Partners in Building",
        detail: "80-foot lots, 3,500 to 5,750 square feet, from the $970s. Model home open.",
      },
      {
        name: "Perry Homes",
        detail: "55-foot lots, 1,800 to 3,200 square feet, from the $440s.",
      },
      {
        name: "Village Builders",
        detail: "50-foot lots, 1,600 to 2,900 square feet, from the $300s.",
      },
      {
        name: "Westin Homes",
        detail:
          "45-foot lots, 1,500 to 2,700 square feet, from the $390s. 60-foot lots, 2,400 to 3,700 square feet, from the $520s.",
      },
    ],
    amenities: [
      "Phase 1 green space of over 186 acres, with 10-foot-wide hike and bike trails connected to walking trails",
      "Arroyos Park, about 8 acres, set to open in 2026, with W. Blakley Hall, The Welcome Inn, and The Iron Yard 24/7 gym",
      "Planned splash pad, playgrounds, amphitheater, picnic areas, and a fire pit at Arroyos Park",
      "Micro 9-hole disc golf course at Arroyos Park, plus a championship disc golf course by HouckDesign planned through the green space",
    ],
    schoolDistrict: "Magnolia ISD",
    schools:
      "COLTON says students are zoned to Williams Elementary, Magnolia Parkway Intermediate, Magnolia Parkway Junior High, and Magnolia West High School. A COLTON news post says the Magnolia ISD board approved a land exchange for a future elementary site inside COLTON, about 16 acres, after the 2026 bond. The post says the district will set the timing, so that campus is not open. Confirm the lot with Magnolia ISD.",
    sources: [
      { label: "COLTON community facts", url: "https://coltontx.com/community-facts/" },
      { label: "COLTON location", url: "https://coltontx.com/location/" },
      { label: "COLTON amenities", url: "https://coltontx.com/amenities/" },
      { label: "COLTON schools", url: "https://coltontx.com/schools/" },
      {
        label: "Future elementary site",
        url: "https://coltontx.com/future-elementary-school-site-approved-within-colton/",
      },
      { label: "COLTON community HOA and taxes", url: "https://coltontx.com/community/" },
      { label: "COLTON builder incentives", url: "https://coltontx.com/builder-incentives/" },
      { label: "Beazer Homes at COLTON", url: "https://coltontx.com/builders/beazer-homes/" },
      { label: "Coventry Homes at COLTON", url: "https://coltontx.com/builders/coventry-homes/" },
      { label: "David Weekley Homes at COLTON", url: "https://coltontx.com/builders/david-weekley-homes/" },
      { label: "Drees Homes at COLTON", url: "https://coltontx.com/builders/drees-homes/" },
      { label: "Highland Homes at COLTON", url: "https://coltontx.com/builders/highland-homes/" },
      { label: "J. Patrick Homes at COLTON", url: "https://coltontx.com/builders/j-patrick-homes/" },
      { label: "Fedrick Harris Estate Homes at COLTON", url: "https://coltontx.com/builders/fedrick-harris-estate-homes/" },
      { label: "Partners in Building at COLTON", url: "https://coltontx.com/builders/partners-in-building/" },
      { label: "Perry Homes at COLTON", url: "https://coltontx.com/builders/perry-homes/" },
      { label: "Village Builders at COLTON", url: "https://coltontx.com/builders/village-builders/" },
      { label: "Westin Homes at COLTON", url: "https://coltontx.com/builders/westin-homes/" },
    ],
    faqs: [
      {
        question: "Where is COLTON?",
        answer:
          "The published address is 42030 Texoma Way, Todd Mission, TX 77316, at SH 249 and FM 1486. Phase 1 is in Montgomery County, in the extraterritorial jurisdiction of Todd Mission. COLTON says the full community also includes smaller portions in Waller and Grimes Counties, and that the entrance is about 45 miles from College Station and about 45 miles from downtown Houston.",
      },
      {
        question: "What do new homes in COLTON cost?",
        answer:
          "The builder pages start with Village Builders from the $300s. The same pages list ranges up through Partners in Building from the $970s and Fedrick Harris Estate Homes from the high $870s. Those are advertising prices. Confirm the homesite.",
      },
      {
        question: "Which schools does COLTON name?",
        answer:
          "Magnolia ISD. COLTON says current students are zoned to Williams Elementary, Magnolia Parkway Intermediate, Magnolia Parkway Junior High, and Magnolia West High School. A news post says a future elementary site inside COLTON was approved through a land exchange. That campus is not open, and Magnolia ISD sets the schedule.",
      },
      {
        question: "Is Arroyos Park open?",
        answer:
          "COLTON says Arroyos Park is set to open in 2026. The amenities page describes the hall, gym, splash pad, playgrounds, amphitheater, and disc golf as what the park will include.",
      },
    ],
  },
  {
    slug: "balmoral",
    citySlug: "humble",
    name: "Balmoral",
    developer: "A 2023 community brochure identifies Starwood Land.",
    address: "15815 Invergelder Drive, Humble, TX 77346",
    location:
      "Chesmar's Balmoral page places the community in Humble, north of Beltway 8, in the West Lake Houston area. That is north of I-10.",
    summary:
      "Balmoral is a Humble master-planned community still selling homes. Chesmar calls its section a final opportunity and lists Humble ISD. A 2023 brochure describes a Crystal Lagoon and a wider builder list that may have changed.",
    priceNote:
      "Chesmar publishes Balmoral homes from $302,990, about 1,474 to 2,054 square feet. That is Chesmar's section, not a price for every builder.",
    homes:
      "Chesmar describes a courtyard collection and two-story plans. The 2023 brochure listed Brightland Homes, CastleRock Communities, Chesmar Homes, Colina Homes, New Home Co., Lennar, Long Lake, and WB Homes. Treat that roster as the brochure's list, and confirm who still has homes.",
    builders: [
      { name: "Chesmar Homes", detail: "From $302,990. About 1,474 to 2,054 square feet. Model area at 15815 Invergelder Drive. The builder page says final opportunity." },
      { name: "2023 brochure roster", detail: "Brightland, CastleRock, Colina, New Home Co., Lennar, Long Lake, and WB Homes were named with Chesmar in the October 2023 brochure. Confirm who is still selling." },
    ],
    amenities: [
      "The 2023 brochure describes a Crystal Lagoon, sand beach, a 7,500-square-foot clubhouse, fitness center, splash pad, playground, and an infinity-edge pool",
      "Victory Park is described with sports courts and playgrounds",
    ],
    schoolDistrict: "Humble ISD",
    schools:
      "Chesmar lists Humble ISD and names Centennial Elementary, Autumn Ridge Middle School, and Summer Creek High School. The 2023 brochure also mentions Ridge Creek Elementary and a future school. Confirm the address with Humble ISD.",
    sources: [
      { label: "Chesmar Homes at Balmoral", url: "https://www.chesmar.com/texas/houston-new-homes/humble/balmoral/" },
      { label: "2023 Balmoral brochure", url: "https://balmoralhouston.com/wp-content/uploads/2024/12/BAL-23029-Brochure-Update-October-2023_v6-WEB.pdf" },
    ],
    faqs: [
      {
        question: "Is Balmoral still selling new homes?",
        answer:
          "Chesmar's page calls its Balmoral section a final opportunity and still lists homes from $302,990. Other builders named in the 2023 brochure should be confirmed before a tour.",
      },
      {
        question: "What schools does Chesmar list?",
        answer:
          "Humble ISD: Centennial Elementary, Autumn Ridge Middle School, and Summer Creek High School. Confirm the lot.",
      },
      {
        question: "What is the lagoon?",
        answer:
          "The 2023 brochure describes Balmoral's amenity village around a Crystal Lagoon, with a sand beach, clubhouse, splash pad, and an infinity-edge pool.",
      },
    ],
  },
  {
    slug: "enclave-at-newport",
    citySlug: "crosby",
    name: "Enclave at Newport",
    developer: "Davidson Homes, inside the Newport community.",
    address: "16023 Port O Call Street, Crosby, TX 77532",
    location:
      "Davidson Homes places Enclave at Newport just north of the Crosby Freeway, about 25 miles northeast of downtown Houston. Crosby is north of I-10.",
    summary:
      "Enclave at Newport is Davidson Homes' new-home section in Crosby, with access to Newport's clubhouse, golf, and pool. The page names Crosby ISD campuses and shows homes from about $273,990.",
    priceNote:
      "Davidson lists plans from $273,990 and shows a quick move-in at 15919 Port O Call Street for $316,990. Plan sizes run about 1,300 to 2,500 square feet.",
    homes: "Plans with 3 to 4 bedrooms, 2 to 3 bathrooms, and two-car garages, about 1,300 to 2,500 square feet.",
    builders: [
      { name: "Davidson Homes", detail: "From $273,990. About 1,300 to 2,500 square feet. Sales address 16023 Port O Call Street, Crosby, TX 77532." },
    ],
    amenities: [
      "Davidson says residents get access to a clubhouse and golf course, a community pool, a splash pad, tennis courts, and a playground",
      "The page also points to Lake Houston and the San Jacinto River nearby",
    ],
    schoolDistrict: "Crosby ISD",
    schools:
      "Davidson names Newport Elementary School, Crosby Middle School, and Crosby High School. Confirm the address with Crosby ISD.",
    sources: [
      { label: "Davidson Homes, Enclave at Newport", url: "https://www.davidsonhomes.com/states/texas/houston-market-area/crosby/enclave-at-newport/" },
    ],
    faqs: [
      {
        question: "Is this the same as Newport?",
        answer:
          "Enclave at Newport is the Davidson Homes section inside Newport in Crosby. Older Newport sections by other builders have been reported sold out. This page is the section Davidson is selling now.",
      },
      {
        question: "What is the starting price?",
        answer: "Davidson lists plans from $273,990, with a quick move-in example at $316,990.",
      },
      {
        question: "What schools are named?",
        answer: "Crosby ISD: Newport Elementary, Crosby Middle School, and Crosby High School.",
      },
    ],
  },
  {
    slug: "river-ranch-trails",
    citySlug: "dayton",
    name: "River Ranch Trails",
    developer: "Coventry Homes publishes the section inside River Ranch.",
    address: "209 Estelle Court, Dayton, TX 77535",
    location:
      "Coventry places River Ranch Trails in Dayton, in a gated section of River Ranch. Dayton is northeast of Houston and north of I-10.",
    summary:
      "River Ranch Trails is a Dayton new-home section by Coventry Homes, starting at $249,990, with Dayton ISD and access to River Ranch's Angel Lagoon.",
    priceNote:
      "Coventry lists homes starting at $249,990, with plans about 1,480 to 2,587 square feet. A listed quick move-in, the Young plan, was shown at $343,644.",
    homes: "About 1,480 to 2,587 square feet, with plans described as 3 to 5 bedrooms.",
    builders: [
      { name: "Coventry Homes", detail: "Starting at $249,990. About 1,480 to 2,587 square feet. Address 209 Estelle Court, Dayton, TX 77535." },
    ],
    amenities: [
      "Coventry describes Angel Lagoon as a 40-acre lagoon with white sand beaches",
      "Walking trails, parks, and a recreation center",
    ],
    schoolDistrict: "Dayton ISD",
    schools:
      "Coventry says the community is in Dayton ISD and mentions access to local elementary, middle, and high schools. The page does not name the campuses. Confirm the address with the district.",
    sources: [
      { label: "Coventry Homes, River Ranch Trails", url: "https://www.coventryhomes.com/new-homes/tx/dayton/river-ranch-trails/" },
    ],
    faqs: [
      {
        question: "Who builds in River Ranch Trails?",
        answer: "Coventry Homes publishes this section, with homes starting at $249,990.",
      },
      {
        question: "What is Angel Lagoon?",
        answer: "Coventry describes Angel Lagoon as a 40-acre lagoon with white sand beaches inside River Ranch.",
      },
      {
        question: "What school district is it?",
        answer: "Dayton ISD. The builder page does not name the individual campuses. Confirm the lot.",
      },
    ],
  },
  {
    slug: "cross-creek-west",
    citySlug: "fulshear",
    alsoListedOn: ["katy"],
    name: "Cross Creek West",
    developer: "Johnson Development",
    address: "4803 Garden Crest Lane, Fulshear, TX 77441",
    location:
      "The community news page places Cross Creek West on FM 359 and Jordan Road in Fulshear, a few miles from Cross Creek Ranch and Jordan Ranch. The builder directory lists the information center at 4803 Garden Crest Lane.",
    summary:
      "Cross Creek West is a Johnson Development community in Fulshear planned for more than 3,000 homes on 1,258 acres. The builder page lists homes from the $390s, and the schools page places it in Lamar CISD with Haygood Elementary on site.",
    priceNote:
      "The builder directory prints Perry Homes 45-foot homesites from the $390s, Newmark 50-foot from the $430s, Westin 45-foot from the $450s, Coventry 50-foot from the $450s, Village Builders 60-foot from the $470s, Perry 55-foot from the $490s, Westin 55-foot from the $560s, Highland 60-foot from the $580s, Ravenna 60-foot from the $600s, Toll Brothers 65-foot from the $600s, and Highland 70-foot from the $700s. Toll Brothers is not on Toll's current Houston list, checked December 10, 2026. Ask Natalie before you treat that Toll line as an active sale.",
    homes:
      "Johnson Development says the 1,258-acre plan is for more than 3,000 homes. The north phase adds 65-, 70-, and 80-foot homesites. The south tract is still selling.",
    builders: [
      { name: "Perry Homes", detail: "45-foot from the $390s at 31506 Wild Yukon Ct. 55-foot from the $490s at 31518 Wild Yukon Court." },
      { name: "Newmark Homes", detail: "50-foot from the $430s at 31514 Wild Yukon Court. A 70-foot model is listed at 32007 Monarch Skies Dr without a from-price on that line." },
      { name: "Westin Homes", detail: "45-foot from the $450s at 31510 Wild Yukon Court. 55-foot from the $560s at 31522 Wild Yukon Ct." },
      { name: "Coventry Homes", detail: "50-foot from the $450s at 31507 Wild Yukon Ct. The page says the model is coming soon to the south tract model home park." },
      { name: "Village Builders", detail: "60-foot from the $470s at 31506 Bramble Hollow Ct." },
      { name: "David Weekley Homes", detail: "65-foot model listed at 32015 Monarch Skies Dr. That line does not print a from-price." },
      { name: "Highland Homes", detail: "60-foot from the $580s at 31523 Wild Yukon Court. 70-foot from the $700s at 32003 Monarch Skies Dr." },
      { name: "Ravenna Homes", detail: "60-foot from the $600s at 31511 Wild Yukon Ct. The page says the model is coming soon." },
      {
        name: "Toll Brothers",
        detail:
          "The community directory still prints a 65-foot line from the $600s at 32011 Monarch Skies Dr. Toll Brothers is not on Toll's current Houston-area community list, checked December 10, 2026. Ask Natalie whether that model is still selling before you plan a Toll tour here.",
      },
    ],
    amenities: [
      "Resort-style pool, 3-lane lap pool, kids splash park, tennis or pickleball courts, playground, and fitness center at The Waterhole",
      "Cross Creek Ranch amenities are shared, including the page's count of 35 or more parks, three pools, 60 or more miles of trails, and 400 or more acres of lakes",
      "Coming soon on the amenities page: Zoomies Dog Park, Silly Goose Park, The Links putting green, and Twilight Park",
    ],
    schoolDistrict: "Lamar CISD",
    schools:
      "The schools page lists current campuses as on-site Haygood Elementary, Roberts Middle School, Dean Leaman Junior High, and Fulshear High School. It says a 2026 rezoning note keeps south-tract students at those four schools. Campuses it lists as opening in 2027 are Cantu Elementary, Dresner Middle School, on-site Debbie Urbanski Junior High, and on-site Troy Williams High School. Confirm the lot.",
    sources: [
      { label: "Cross Creek West builders", url: "https://www.crosscreekwesttx.com/fulshear-home-builders" },
      { label: "Cross Creek West schools", url: "https://www.crosscreekwesttx.com/fulshear-schools" },
      { label: "Cross Creek West amenities", url: "https://www.crosscreekwesttx.com/amenities" },
      { label: "Cross Creek West north phase", url: "https://www.crosscreekwesttx.com/news/11223/cross-creek-west-begins-north-phase-of-development" },
      { label: "Cross Creek West builder incentives", url: "https://www.crosscreekwesttx.com/builder-incentives" },
    ],
    faqs: [
      {
        question: "Who builds in Cross Creek West?",
        answer:
          "The builder directory lists Perry Homes, Newmark Homes, Westin Homes, Coventry Homes, Village Builders, David Weekley Homes, Highland Homes, Ravenna Homes, and a Toll Brothers line. Toll Brothers is not on Toll's current Houston list, checked December 10, 2026. Ask Natalie before you plan a Toll tour.",
      },
      {
        question: "What school district is Cross Creek West in?",
        answer:
          "Lamar CISD. The schools page lists on-site Haygood Elementary now, plus Roberts Middle, Dean Leaman Junior High, and Fulshear High. It also lists new campuses opening in 2027. Confirm the address.",
      },
      {
        question: "Can Cross Creek West residents use Cross Creek Ranch amenities?",
        answer:
          "The amenities page says Cross Creek West is part of the Cross Creek Ranch Community Association and that residents have access to amenities in both communities.",
      },
    ],
  },
  {
    slug: "tamarron",
    citySlug: "fulshear",
    alsoListedOn: ["katy"],
    name: "Tamarron",
    developer: "D.R. Horton",
    address: "31730 Barrymoor Trace, Fulshear, TX 77441",
    location:
      "D.R. Horton places Tamarron off Jordan Road and Tamarron Parkway in Fulshear, with access to the Katy Freeway and downtown Fulshear.",
    summary:
      "Tamarron is a D.R. Horton community in Fulshear. The builder page lists homes from $280,990 on 45-, 50-, and 60-foot homesites, in Lamar CISD, with Tamarron Elementary and Slawinski Elementary in the community.",
    priceNote:
      "D.R. Horton lists Tamarron from $280,990. Homes range from 1,535 to 3,188 square feet, with 3 to 5 bedrooms. A listed quick move-in on the same page was shown at $304,990.",
    homes: "About 1,535 to 3,188 square feet, on 45-foot, 50-foot, and 60-foot homesites, one and two stories.",
    builders: [
      {
        name: "D.R. Horton",
        detail: "Tradition Series from $280,990. Sales center at 31730 Barrymoor Trace, Fulshear, TX 77441. About 1,535 to 3,188 square feet.",
      },
    ],
    amenities: [
      "Two recreation centers with a resort-style pool, a competition lap pool, a splash pad, water slides, and fitness centers",
      "Soccer fields, lakes, pickleball, tennis, a playground, and walking trails. The amenities list also says 8 miles of walking trails.",
    ],
    schoolDistrict: "Lamar CISD",
    schools:
      "D.R. Horton says Tamarron is zoned to Lamar Consolidated ISD and that Tamarron Elementary and Slawinski Elementary are in the community. The same page lists Dean Leaman Junior High, Roberts Middle School, and Fulshear High School. Confirm the lot, because nearby sections can differ.",
    sources: [
      { label: "D.R. Horton, Tamarron", url: "https://www.drhorton.com/texas/houston/fulshear/tamarron" },
    ],
    faqs: [
      {
        question: "Who builds in Tamarron?",
        answer: "D.R. Horton publishes Tamarron, with homes from $280,990.",
      },
      {
        question: "Where is the Tamarron sales center?",
        answer: "31730 Barrymoor Trace, Fulshear, TX 77441. The page lists Sunday and Monday 12:00 p.m. to 7:00 p.m., and Tuesday through Saturday 10:00 a.m. to 7:00 p.m.",
      },
      {
        question: "What schools does D.R. Horton list?",
        answer:
          "Tamarron Elementary, Slawinski Elementary, Dean Leaman Junior High, Roberts Middle School, and Fulshear High School, in Lamar CISD. Confirm the address with the district.",
      },
    ],
  },
  {
    slug: "sienna",
    citySlug: "missouri-city",
    name: "Sienna",
    developer: "Johnson Development",
    address: "Missouri City, TX",
    location:
      "The Sienna FAQ places the community in Missouri City, about 25 miles southwest of downtown Houston, with access from Fort Bend Parkway, Highway 6, Beltway 8, and Loop 610.",
    summary:
      "Sienna is a 10,800-acre Johnson Development community in Missouri City. The facts page says homes start from the $250s. The FAQ says prices typically run from the $300s to more than $1 million. Fort Bend ISD campuses are inside the community.",
    priceNote:
      "The facts page says homes from the $250s. The FAQ says prices typically range from the $300s to more than $1 million. Checked December 10, 2026, Toll Brothers lists six collections from $383,995. Regency at Sienna, the 55+ section, is listed from $359,995. The builders page also prints Beazer from the $290s and an older Toll ladder from the $380s on 45-foot homesites through from the $850s on 90-foot homesites.",
    homes:
      "The FAQ describes single-family homes, luxury estates, duets, and townhomes. Builder sections on the directory run from about 1,474 square feet in a Chesmar courtyard collection to about 6,092 square feet on Toll Brothers 90-foot homesites.",
    builders: [
      { name: "Beazer Homes", detail: "From the $290s. Signature Collection about 1,610 to 2,572 square feet." },
      { name: "Chesmar Homes", detail: "Courtyard Collection about 1,474 to 2,746 square feet. Chateau Collection about 1,710 to 1,901 square feet. The page also prints from the $330s and from the $400s on the Chesmar block." },
      { name: "David Weekley Homes", detail: "40-foot homesites about 1,592 to 2,502 square feet, with from the $320s printed on that section. 42-foot about 1,544 to 3,073 square feet. 65-foot about 2,564 to 4,537 square feet." },
      {
        id: "regency-at-sienna",
        name: "Toll Brothers",
        detail:
          "Checked December 10, 2026. Six collections in Sienna, from $383,995. The builder directory also prints a ladder from the $380s on 45-foot homesites through from the $850s on 90-foot homesites. Regency at Sienna is the 55+ section: from $359,995, on 50-foot, 60-foot, and 70-foot lots, at 2231 Radiant Shore. The Year-End Savings headline for Regency at Sienna is up to $60,000 to $100,000 plus 2 years of HOA dues.",
      },
      { name: "Newmark Homes", detail: "45-foot about 2,134 to 2,650 square feet. 50-foot about 1,926 to 2,989 square feet, with from the $470s printed beside the 50-foot line." },
      { name: "Westin Homes", detail: "45-foot about 2,599 to 2,800 square feet. 60-foot about 3,429 to 3,800 square feet, with from the $630s printed on the Westin block." },
      { name: "Tri Pointe Homes", detail: "45-foot about 2,125 to 2,688 square feet. 60-foot about 3,039 to 4,091 square feet. 80-foot about 3,799 to 5,344 square feet." },
      { name: "Perry Homes", detail: "50-foot about 2,300 to 3,200 square feet. 55-foot about 2,700 to 3,500 square feet. 60-foot about 2,700 to 3,800 square feet. 65-foot about 3,400 to 4,600 square feet." },
      { name: "Shea Homes", detail: "65-foot about 2,671 to 4,122 square feet. 70-foot about 3,086 to 4,838 square feet." },
      { name: "Highland Homes", detail: "Listed on the builders page, including plans about 3,050 to 3,926 square feet." },
      { name: "J. Patrick Homes", detail: "70-foot homesites about 2,802 to 4,683 square feet, and plans about 3,598 to 5,580 square feet." },
      { name: "Partners in Building", detail: "Named on the Sienna FAQ builder list and on the builders page. The directory block does not print a from-price." },
      { name: "Jamestown Estate Homes", detail: "100-foot homesites on the builders page. The FAQ also names Jamestown Estate Homes." },
    ],
    amenities: [
      "Sawmill Lake Club, Club Sienna, and Camp Sienna, which the FAQ calls a 160-acre sports complex",
      "Pools, fitness centers, tennis, sand volleyball, playgrounds, fishing docks, and trails",
      "Sienna Oaks Amenity Center is described on the FAQ as a future clubhouse, lap pool, playground, and event lawn",
    ],
    schoolDistrict: "Fort Bend ISD",
    schools:
      "The facts page says Sienna is entirely in Fort Bend ISD. Elementary schools it names are Donald Leonetti, Jan Schiff, Sienna Crossing, Scanlan Oaks, and Alyssa Ferguson. Middle schools are Ronald Thornton, Billy Baines, and First Colony. High schools are Almeta Crawford, Hightower, and Ridge Point. Confirm the lot.",
    sources: [
      { label: "Sienna FAQ", url: "https://www.siennatx.com/faq" },
      { label: "Sienna builders", url: "https://www.siennatx.com/builders" },
      { label: "Sienna facts", url: "https://www.siennatx.com/sienna-facts" },
    ],
    faqs: [
      {
        question: "Who builds in Sienna?",
        answer:
          "The Sienna FAQ names Beazer, Chesmar, David Weekley, Highland, J. Patrick, Jamestown Estate Homes, Newmark, Partners in Building, Perry, Shea, Toll Brothers, Tri Pointe, and Westin.",
      },
      {
        question: "What do homes cost in Sienna?",
        answer:
          "The FAQ says prices typically range from the $300s to more than $1 million. The builders page also prints Beazer from the $290s and Toll Brothers from the $380s to from the $850s by homesite width.",
      },
      {
        question: "What school district is Sienna in?",
        answer:
          "Fort Bend ISD. The facts page names Donald Leonetti, Jan Schiff, Sienna Crossing, Scanlan Oaks, and Alyssa Ferguson elementaries, Ronald Thornton, Billy Baines, and First Colony middle schools, and Almeta Crawford, Hightower, and Ridge Point high schools. Confirm the address.",
      },
    ],
  },
  {
    slug: "meridiana",
    citySlug: "manvel",
    name: "Meridiana",
    developer: "Meridiana",
    address: "4003 Meridiana Parkway, Iowa Colony, TX 77583",
    location:
      "The FAQ places Meridiana in Iowa Colony and Manvel, off State Highway 288, about 10 minutes south of Pearland Town Center.",
    summary:
      "Meridiana is a 3,000-acre community in Iowa Colony and Manvel. The FAQ says pricing starts in the $260s and goes past $1 million, with nine builders, Alvin ISD, and on-site Meridiana Elementary, Barbara Bennett Elementary, and Jackie Doucet Caffey Junior High.",
    priceNote:
      "The FAQ form lists Chesmar from the $260s, Imagination Homes from the $300s, Beazer from the $330s, Highland from the $330s, Newmark from the $330s, David Weekley from the $340s, Perry from the $350s, Westin from the $490s, Shea from the $550s, and Drees from the $620s. The same page says pricing starts in the $260s and goes to over $1 million.",
    homes:
      "The FAQ says offerings range from townhomes and 40-foot lots to custom estates on 90-foot lots, with 23 model homes and 9 home builders.",
    builders: [
      { name: "Chesmar Homes", detail: "From the $260s on the FAQ form" },
      { name: "Imagination Homes", detail: "From the $300s on the FAQ form" },
      { name: "Beazer Homes", detail: "From the $330s on the FAQ form" },
      { name: "Highland Homes", detail: "From the $330s on the FAQ form" },
      { name: "Newmark Homes", detail: "From the $330s on the FAQ form" },
      { name: "David Weekley Homes", detail: "From the $340s on the FAQ form" },
      { name: "Perry Homes", detail: "From the $350s on the FAQ form" },
      { name: "Westin Homes", detail: "From the $490s on the FAQ form" },
      { name: "Shea Homes", detail: "From the $550s on the FAQ form" },
      { name: "Drees Custom Homes", detail: "From the $620s on the FAQ form" },
    ],
    amenities: [
      "Oasis Village with a fitness center, family pool, splash pad, lap pool, amphitheater, and conservatory",
      "Adventure Cove with a wave pool, tidal river, island pool, a second fitness center, and a food truck park",
      "The FAQ lists more than 50 miles of trails, Iowa Colony Regional Park, Challenger Park, and two dog parks",
    ],
    schoolDistrict: "Alvin ISD",
    schools:
      "The FAQ says Meridiana is served by Alvin ISD. On-site campuses named there are Meridiana Elementary, Barbara Bennett Elementary, and Jackie Doucet Caffey Junior High. Iowa Colony High School is described as immediately adjacent. Confirm the lot.",
    sources: [
      { label: "Meridiana FAQ", url: "https://meridianatexas.com/frequently-asked-questions/" },
      { label: "Meridiana schools", url: "https://www.meridianatexas.com/schools/" },
    ],
    faqs: [
      {
        question: "Where is the Meridiana information center?",
        answer: "4003 Meridiana Parkway, Iowa Colony, TX 77583. The FAQ lists Monday through Saturday, 10 a.m. to 6 p.m.",
      },
      {
        question: "Who builds in Meridiana?",
        answer:
          "The FAQ names Chesmar, David Weekley, Imagination Homes, Beazer, Drees, Highland, Newmark, Perry, Shea, and Westin, and says buyers can choose among 9 home builders.",
      },
      {
        question: "What school district is Meridiana in?",
        answer:
          "Alvin ISD. The FAQ names Meridiana Elementary, Barbara Bennett Elementary, Jackie Doucet Caffey Junior High, and adjacent Iowa Colony High School.",
      },
    ],
  },
  {
    slug: "pomona",
    citySlug: "manvel",
    name: "Pomona",
    developer: "Hillwood Communities",
    address: "4545 Pomona Parkway, Manvel, TX 77578",
    location:
      "The Pomona FAQ places the community in Manvel, south of Houston off Highway 288, near Pearland Town Center.",
    summary:
      "Pomona is a Hillwood Communities master plan in Manvel. The FAQ names Coventry, David Weekley, Highland, Lennar, and Toll Brothers. The site plan prints section prices from the $240s, and the schools page places the community in Alvin ISD with Pomona Elementary on site.",
    priceNote:
      "The site plan prints Coventry from the $240s to the $310s, Perry and Highland from the $290s to the $360s, Perry and Coventry from the $320s to the $420s, Coventry and Highland from the $380s to the $470s, a gated Toll Brothers section from the $410s to the $500s, Coventry and Toll from the $490s to the $670s, and a Coventry, Highland, and Perry section from the $430s to the $530s.",
    homes: "The site plan groups homes by builder and price band. It does not print a single square-footage range for the whole community.",
    builders: [
      { name: "Coventry Homes", detail: "Named on the FAQ. The site plan shows Coventry in bands from the $240s to the $310s and in higher bands with other builders." },
      { name: "David Weekley Homes", detail: "Named on the Pomona FAQ builder list. The site plan price bands do not print a separate Weekley from-price." },
      { name: "Highland Homes", detail: "Named on the FAQ. The site plan pairs Highland with Perry from the $290s to the $360s and with other builders in higher bands." },
      { name: "Lennar", detail: "Named on the Pomona FAQ builder list." },
      {
        name: "Toll Brothers",
        detail:
          "Toll Brothers says Pomona is sold out, checked December 10, 2026. The older site plan showed a gated Toll section from the $410s to the $500s and a Coventry and Toll band from the $490s to the $670s. Those are not current Toll sales. Ask Natalie before you plan a Toll tour here.",
      },
      {
        name: "Perry Homes",
        detail:
          "Perry's Pomona sales-center page returned a 404 on December 10, 2026, and Pomona is not on Perry's active Houston community list. The older site plan named Perry in published price bands. Ask Natalie about current availability rather than assuming Perry is selling here.",
      },
    ],
    amenities: [
      "The FAQ describes pocket parks, a fitness center, a lake with a Fish Camp and The Dock for electric boats, kayaks, and paddleboards",
      "The site plan describes Camp Pomona with a playground, resort-style pools, cabanas, a catering kitchen, an event lawn, and a fitness center",
      "HOA dues are $1,375 per year on the FAQ, including amenity access",
      "The Grove and The Zone are described as amenities in development. The Dock label on the site plan still says Coming Summer 2021.",
    ],
    schoolDistrict: "Alvin ISD",
    schools:
      "The FAQ says Pomona is zoned to Alvin ISD. Pomona Elementary is within walking distance. Rodeo Palms Junior High and Manvel High School are within seven miles. Confirm the lot.",
    sources: [
      { label: "Pomona FAQ", url: "https://www.pomonabyhillwood.com/news/faq" },
      { label: "Pomona site plan", url: "https://www.pomonabyhillwood.com/location/site-plan" },
      { label: "Pomona schools", url: "https://www.pomonabyhillwood.com/location/schools" },
    ],
    faqs: [
      {
        question: "Who builds in Pomona?",
        answer:
          "The FAQ names Coventry Homes, David Weekley Homes, Highland Homes, Lennar, and Toll Brothers. Toll Brothers says Pomona is sold out. Perry's Pomona page returned a 404 on December 10, 2026. Ask Natalie about current availability for those two builders. The older site plan is not a current sales list.",
      },
      {
        question: "What is the Pomona contact address?",
        answer: "The FAQ lists 4545 Pomona Parkway, Manvel, TX 77578. The site plan header also prints 4714 Orchard Creek Lane, Manvel, TX.",
      },
      {
        question: "What school district is Pomona in?",
        answer: "Alvin ISD. The FAQ names Pomona Elementary, Rodeo Palms Junior High, and Manvel High School.",
      },
    ],
  },
  {
    slug: "riverstone",
    citySlug: "sugar-land",
    alsoListedOn: ["missouri-city"],
    name: "Riverstone",
    developer: "Riverstone",
    address: "18353 University Boulevard, Sugar Land, TX 77479",
    location:
      "The community page describes Riverstone as a Fort Bend County community near Sugar Land. The contact address on the site is 18353 University Boulevard, Sugar Land, TX 77479.",
    summary:
      "Riverstone's site says luxury homes start from the $340s and that the last new homes are now selling. The schools page says residents are served by Fort Bend ISD, including on-site Sullivan Elementary.",
    priceNote:
      "The community page says luxury homes from the $340s. The builders page says Psalms Fine Homes is selling the last newly constructed homes, at 5,200 to 6,200 square feet, and lists 4707 Sunset Circle, Sugar Land, TX 77479. It does not print a dollar price for that home.",
    homes: "Psalms Fine Homes is listed at 5,200 to 6,200 square feet. The virtual tour page, which is still on the site, describes a wider range from the $340,000s to the millions.",
    builders: [
      {
        name: "Psalms Fine Homes",
        detail: "The builders page says these are the last newly constructed homes in Riverstone, 5,200 to 6,200 square feet, at 4707 Sunset Circle, Sugar Land, TX 77479.",
      },
    ],
    amenities: [
      "The virtual tour page lists resort-style pools, neighborhood parks and playgrounds, walking trails, tennis, and catch-and-release fishing",
      "The Club at Riverstone, more than 200 acres of lakes, and another 500 acres of open space and recreation, as printed on that page",
    ],
    schoolDistrict: "Fort Bend ISD",
    schools:
      "The schools page says Riverstone is served by Fort Bend ISD, including Sullivan Elementary on site. The same page discusses Commonwealth Elementary and Fort Settlement Middle School in a 2020 ranking note. Confirm the campus for the lot.",
    sources: [
      { label: "Riverstone community", url: "https://www.riverstone.com/riverstone-community" },
      { label: "Riverstone builders", url: "https://www.riverstone.com/builders" },
      { label: "Riverstone schools", url: "https://www.riverstone.com/schools" },
      { label: "Riverstone virtual tour", url: "https://www.riverstone.com/virtualtour" },
    ],
    faqs: [
      {
        question: "Are new homes still for sale in Riverstone?",
        answer:
          "The builders page says Psalms Fine Homes is now selling the last newly constructed homes in the community, at 5,200 to 6,200 square feet.",
      },
      {
        question: "What school district is Riverstone in?",
        answer: "Fort Bend ISD. The schools page names on-site Sullivan Elementary. Confirm the address with the district.",
      },
      {
        question: "Where is the Riverstone office?",
        answer: "18353 University Boulevard, Sugar Land, TX 77479, as printed on the community site.",
      },
    ],
  },
  ...pass2Communities,
  ...tollPerryCommunities,
  ...perryOuterCommunities,
  ...blueCreekCommunities,
];

export const newHomeCommunities: NewHomeCommunity[] = communities.map((community) => ({
  ...community,
  faqs: [...community.faqs, ...tourFaqs(community.name)],
}));

export function getNewHomeCity(slug: string) {
  return newHomeCities.find((city) => city.slug === slug);
}

export function getNewHomeCommunity(citySlug: string, slug: string) {
  return newHomeCommunities.find((community) => community.citySlug === citySlug && community.slug === slug);
}

export function communitiesForCity(citySlug: string) {
  const primary = newHomeCommunities.filter((community) => community.citySlug === citySlug);
  const linked = newHomeCommunities.filter((community) => community.alsoListedOn?.includes(citySlug));
  return { primary, linked };
}

/** Content date for sitemap lastmod. Not a build clock. */
export const newHomesContentDate = "2026-12-10";

/** Outer-Houston Perry and Toll batch, checked December 10, 2026. */
export const newHomesBatchDate = "2026-12-10";

const newHomesBatchPaths = new Set([
  "/new-homes",
  "/new-homes/richmond",
  "/new-homes/manvel",
  "/new-homes/league-city",
  "/new-homes/rosenberg",
  "/new-homes/webster",
  "/new-homes/richmond/candela",
  "/new-homes/richmond/candela-south",
  "/new-homes/richmond/austin-point",
  "/new-homes/richmond/the-george",
  "/new-homes/rosenberg/brookewater",
  "/new-homes/manvel/valencia",
  "/new-homes/webster/midline",
  "/new-homes/league-city/legacy",
]);

const gardenlightChecked = "2026-12-13";
const wildryeChecked = "2026-12-16";

/** Blue Creek Trails, checked December 16, 2026. */
const blueCreekChecked = "2026-12-16";

export function newHomeLastModified(path: string) {
  if (path === "/new-homes/spring/gardenlight-city-place" || path === "/new-homes/spring") {
    return gardenlightChecked;
  }
  if (path === "/new-homes/waller/wildrye" || path === "/new-homes/waller") {
    return wildryeChecked;
  }
  if (path === "/new-homes/richmond/blue-creek-trails" || path === "/new-homes/richmond") {
    return blueCreekChecked;
  }
  return newHomesBatchPaths.has(path) ? newHomesBatchDate : newHomesContentDate;
}

export function newHomePaths() {
  return [
    "/new-homes",
    "/new-homes/builders",
    "/new-homes/builders/toll-brothers",
    "/new-homes/builders/perry-homes",
    ...newHomeCities.map((city) => `/new-homes/${city.slug}`),
    ...newHomeCommunities.map((community) => `/new-homes/${community.citySlug}/${community.slug}`),
  ];
}
