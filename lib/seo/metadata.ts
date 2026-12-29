import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/navigation";
import { isPlaceholderPath } from "@/lib/seo/placeholders";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Alt text for the Open Graph and Twitter image. */
  imageAlt?: string;
  /** Keep the page out of search results (e.g. a placeholder awaiting real content). */
  noindex?: boolean;
  /**
   * Keep this title when it is already 50 to 60 characters.
   * Titles outside that window are still fitted.
   */
  absoluteTitle?: boolean;
};

const TITLE_MIN = 50;
const TITLE_MAX = 60;
const NAME_SUFFIX = " | Natalie Pilkinton";
const REALTOR_SUFFIX = " | Natalie Pilkinton, REALTOR";

const DESCRIPTION_TAILS = [
  " Call or text Natalie Pilkinton at (832) 981-5271.",
  " Natalie Pilkinton is a Spring, TX REALTOR with HomeRock Realty.",
  " She serves Spring and Greater Houston, north of I-10.",
];

/** Short true closers used only when a description is still under 140 characters. */
const DESCRIPTION_PADS = [
  " Her Texas real estate license is TREC 744998.",
  " She holds Texas license TREC 744998.",
  " She works at HomeRock Realty.",
  " Call or text (832) 981-5271.",
  " She is based in Spring, TX.",
  " Call (832) 981-5271.",
  " She is a REALTOR.",
  " Call Natalie.",
];

function trimWords(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const space = slice.lastIndexOf(" ");
  const cut = space >= 24 ? slice.slice(0, space) : slice;
  return cut.replace(/[\s,;:|–—-]+$/u, "");
}

function stripBrand(title: string): string {
  return title
    .replace(/\s*\|\s*Natalie Pilkinton,\s*REALTOR$/i, "")
    .replace(/\s*\|\s*Natalie Pilkinton\s*[-|]\s*HomeRock Realty$/i, "")
    .replace(/\s*\|\s*HomeRock Realty$/i, "")
    .replace(/\s*\|\s*Natalie Pilkinton$/i, "")
    .replace(/\s*\|\s*Natalie$/i, "")
    .trim();
}

function extendBranded(topic: string): string {
  let next = topic;
  if (!/Spring|Houston/i.test(next)) {
    const withPlace = `${next}, Spring TX`;
    if (withPlace.length <= TITLE_MAX) next = withPlace;
  }
  if (next.length < TITLE_MIN && !/REALTOR/i.test(next)) {
    const withRealtor = `${next}, REALTOR`;
    if (withRealtor.length <= TITLE_MAX) next = withRealtor;
  }
  if (next.length < TITLE_MIN && !/HomeRock/i.test(next)) {
    const withBrokerage = `${next} | HomeRock`;
    if (withBrokerage.length <= TITLE_MAX) next = withBrokerage;
  }
  return next.length <= TITLE_MAX ? next : trimWords(next, TITLE_MAX);
}

/**
 * Fits a page title to about 50-60 characters and keeps Natalie in the title
 * when there is room. Does not invent a new topic.
 */
export function fitTitle(raw: string, absolute = false): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (absolute && clean.length >= TITLE_MIN && clean.length <= TITLE_MAX) return clean;

  const topic = stripBrand(clean);
  if (/Natalie Pilkinton/i.test(topic)) {
    if (topic.length > TITLE_MAX) return trimWords(topic, TITLE_MAX);
    if (topic.length >= TITLE_MIN) return topic;
    return extendBranded(topic);
  }

  if (topic.length >= TITLE_MIN && topic.length <= TITLE_MAX) return topic;

  if (topic.length > TITLE_MAX - NAME_SUFFIX.length) {
    if (topic.length <= TITLE_MAX) return `${topic} | Natalie`.length <= TITLE_MAX ? `${topic} | Natalie` : topic;
    return `${trimWords(topic, TITLE_MAX - NAME_SUFFIX.length)}${NAME_SUFFIX}`;
  }

  const named = `${topic}${NAME_SUFFIX}`;
  if (named.length >= TITLE_MIN && named.length <= TITLE_MAX) return named;
  if (named.length < TITLE_MIN) {
    const longer = `${topic}${REALTOR_SUFFIX}`;
    if (longer.length <= TITLE_MAX) return longer;
    return named;
  }
  return `${trimWords(topic, TITLE_MAX - NAME_SUFFIX.length)}${NAME_SUFFIX}`;
}

function tidyDescription(text: string): string {
  return text
    .replace(/\.{2,}/g, ".")
    .replace(/\s+\./g, ".")
    .replace(/[\s,;:]+$/g, "")
    .trim();
}

function trimDescription(clean: string): string {
  const sentences = clean.split(/(?<=[.!?])\s+/);
  let built = "";
  for (const sentence of sentences) {
    const next = built ? `${built} ${sentence}` : sentence;
    if (next.length > 160) break;
    built = next;
  }
  if (built.length >= 140 && built.length <= 160) return tidyDescription(built);

  const slice = clean.slice(0, 157);
  const breakAt = Math.max(slice.lastIndexOf(", "), slice.lastIndexOf("; "), slice.lastIndexOf(": "));
  const space = slice.lastIndexOf(" ");
  const cutAt = breakAt >= 90 ? breakAt : space >= 80 ? space : slice.length;
  let cut = tidyDescription(slice.slice(0, cutAt));
  if (cut.length >= 25 && !/[.!?]$/.test(cut)) cut = `${cut}.`;
  return cut.length > 160 ? tidyDescription(cut.slice(0, 160)) : cut;
}

function descriptionScore(text: string): number {
  if (text.length > 160 || text.length < 25) return -1;
  if (text.length >= 140) return 1000 + text.length;
  return text.length;
}

/** Keep meta descriptions inside 140 to 160 characters when the words already on the page allow it. */
export function fitMetaDescription(text: string): string {
  const clean = tidyDescription(text.replace(/\s+/g, " ").trim());
  const base = clean.length > 160 ? trimDescription(clean) : clean;
  if (base.length >= 140 && base.length <= 160) return base;

  const hasPhone = base.includes("(832) 981-5271");
  const hasName = /Natalie Pilkinton/i.test(base);
  let best = base;
  for (const tail of DESCRIPTION_TAILS) {
    if (hasPhone && tail.includes("(832)")) continue;
    if (hasName && tail.includes("Natalie Pilkinton")) continue;
    const next = `${best}${tail}`.replace(/\s+/g, " ").trim();
    if (next.length > 160) continue;
    if (descriptionScore(next) > descriptionScore(best)) best = next;
  }
  if (best.length < 140) {
    for (const tail of DESCRIPTION_TAILS) {
      if (best.includes(tail.trim())) continue;
      if (best.includes("(832) 981-5271") && tail.includes("(832)")) continue;
      const next = `${best}${tail}`.replace(/\s+/g, " ").trim();
      if (descriptionScore(next) > descriptionScore(best)) best = next;
    }
  }
  if (best.length < 140) {
    const hasPhone = best.includes("(832) 981-5271");
    let chosen = best;
    let chosenDistance = Math.abs(150 - best.length);
    for (const pad of DESCRIPTION_PADS) {
      if (hasPhone && pad.includes("(832)")) continue;
      if (best.includes("744998") && pad.includes("744998")) continue;
      if (/HomeRock/i.test(best) && /HomeRock/i.test(pad)) continue;
      if (/Spring/i.test(best) && /Spring/i.test(pad)) continue;
      if (/REALTOR/i.test(best) && /REALTOR/i.test(pad)) continue;
      const next = tidyDescription(`${best}${pad}`);
      if (next.length > 160 || next.length < 25) continue;
      const distance = next.length >= 140 ? Math.abs(150 - next.length) : 1000 + (140 - next.length);
      if (distance < chosenDistance) {
        chosen = next;
        chosenDistance = distance;
      }
    }
    best = chosen;
  }
  return best.length > 160 ? trimDescription(best) : tidyDescription(best);
}

/**
 * Hand-written meta descriptions for pages whose generated description came out
 * under 150 characters (Bing flags descriptions under 150). Each is 150 to 160 characters.
 */
const META_DESCRIPTION_OVERRIDES: Record<string, string> = {
  "/terms-of-service":
    "HomeRock Realty terms of service for nataliepilkinton.com. Call or text Natalie Pilkinton at (832) 981-5271. Natalie Pilkinton is a Spring, TX REALTOR.",
  "/about":
    "Natalie Pilkinton is a Spring, TX REALTOR with HomeRock Realty. She serves Greater Houston, especially north of I-10 up to Huntsville. Call (832) 981-5271.",
  "/blog/buying":
    "Home Buying articles from Natalie Pilkinton, a Spring, TX REALTOR with HomeRock Realty serving Greater Houston. Tips for buyers, from first homes to new builds.",
  "/blog/buying/cypress-texas-growth":
    "Houston's western growth corridor. The next hot market for buyers and investors, and what is driving growth in Cypress. Call Natalie at (832) 981-5271.",
  "/blog/buying/pearland-texas-growth":
    "Pearland is America's fastest-growing community. Here's why and what it means for buyers and investors. Call or text Natalie Pilkinton at (832) 981-5271.",
  "/blog/buying/school-districts-home-values":
    "How school quality impacts home values and why it matters for your investment and your next home purchase. Call or text Natalie Pilkinton at (832) 981-5271.",
  "/blog/buying/sugar-land-luxury-real-estate":
    "Houston's most affluent suburb offers luxury living and premium investment potential. Call or text Natalie Pilkinton at (832) 981-5271. Tour with Natalie.",
  "/blog/investing/analyze-investment-properties":
    "Master the key metrics every real estate investor needs to evaluate a property, from cash flow to returns. Call or text Natalie Pilkinton at (832) 981-5271.",
  "/blog/investing/houston-landlord-tenant-laws":
    "Critical laws every Houston landlord must know to operate legally and ethically, from leases to deposits. Call or text Natalie Pilkinton at (832) 981-5271.",
  "/blog/market-news":
    "Market News articles from Natalie Pilkinton, a Spring, TX REALTOR with HomeRock Realty serving Greater Houston. Houston market trends, taxes, and forecasts.",
  "/blog/market-news/houston-market-trends":
    "The Houston real estate market shows resilience with steady appreciation and balanced inventory. See what it means for you. Call Natalie at (832) 981-5271.",
  "/blog/selling":
    "Home Selling articles from Natalie Pilkinton, a Spring, TX REALTOR with HomeRock Realty serving Greater Houston. Tips on pricing, staging, and marketing.",
  "/blog/selling/houston-home-inspection":
    "What to expect during a home inspection and how to prepare, whether you are buying or selling a home in the Houston area. Call Natalie at (832) 981-5271.",
  "/buyers/financing":
    "Compare conventional, FHA, VA and USDA loans in Texas, see how Texas down payment assistance programs work, and learn what you need to get pre-approved.",
  "/buyers/first-time-buyers":
    "A step-by-step guide for first-time home buyers in Texas and Houston: budget and credit, pre-approval, down payment assistance, the Texas contract, and closing.",
  "/buyers/new-construction":
    "What to know before buying a new construction home in Texas, and why buyer representation still matters. Call or text Natalie Pilkinton at (832) 981-5271.",
  "/buyers/relocation/moving-to-montgomery":
    "Moving to Montgomery, TX with Natalie Pilkinton. Lake Conroe notes, districts this site names, and new homes. She is a REALTOR. Call or text (832) 981-5271.",
  "/buyers/relocation/moving-to-tomball":
    "Moving to Tomball, TX with Natalie Pilkinton. Highway 249 and Grand Parkway notes, Tomball ISD, and new homes. She is a REALTOR. Call or text (832) 981-5271.",
  "/contact":
    "Call or text (832) 981-5271, email natalie@nataliepilkinton.com, or book a time. Natalie Pilkinton is based in Spring and serves Greater Houston, north of I-10.",
  "/investors/private-lending":
    "Private lenders and partners who want to fund real estate deals in Houston and Spring, TX. Terms are discussed one on one. Not an offer or a guarantee.",
  "/market-updates":
    "Periodic Texas real estate market updates from Natalie Pilkinton. She serves Spring and Greater Houston, north of I-10. Call or text Natalie at (832) 981-5271.",
  "/market-updates/houston-market-update-august-2026":
    "Inventory tightened, prices held steady, and homes are sitting a little longer than they used to. None of that is an accident. Call or text (832) 981-5271.",
  "/new-homes":
    "New homes across Greater Houston: Conroe, Katy, Fulshear, Missouri City, Manvel, and Sugar Land. Tour with Natalie Pilkinton before the builder registers you.",
  "/new-homes/conroe/pine-rock-south":
    "Pine Rock South new homes in Conroe, TX. K. Hovnanian Homes. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/conroe/stonebrooke":
    "Stonebrooke new homes in Conroe, TX. Starlight Homes, an Ashton Woods company. Call or text Natalie Pilkinton at (832) 981-5271. Schedule a tour with Natalie.",
  "/new-homes/conroe/the-woodlands-hills":
    "The Woodlands Hills new homes in Conroe, TX. Howard Hughes. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/cypress":
    "New construction in Cypress, TX. Northwest Houston, from FM 529 to Tuckerton. Tour with Natalie before you register at a builder model. Call (832) 981-5271.",
  "/new-homes/cypress/dunham-pointe":
    "Dunham Pointe new homes in Cypress, TX. A residential developer was not confirmed on the pages reviewed. Tour the community with Natalie Pilkinton. Ask Natalie.",
  "/new-homes/dickinson":
    "New construction in Dickinson, TX. Dickinson ISD, next to Texas City. Tour with Natalie before you register at a builder model. Call or text (832) 981-5271.",
  "/new-homes/fulshear/heritage-bend":
    "Heritage Bend new homes in Fulshear, TX. Ask Natalie. Trade press has named a developer. That is not confirmed on Toll's page. Call or text (832) 981-5271.",
  "/new-homes/fulshear/jordan-ranch":
    "Jordan Ranch new homes in Fulshear, TX. Johnson Development. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/huffman":
    "New construction in Huffman, TX. Lennar community in Huffman. Tour with Natalie before you register at a builder model. Call or text Natalie at (832) 981-5271.",
  "/new-homes/humble":
    "New construction in Humble, TX. West Lake Houston, north of Beltway 8. Tour with Natalie before you register at a builder model. Call or text (832) 981-5271.",
  "/new-homes/humble/balmoral":
    "Balmoral new homes in Humble, TX. A 2023 community brochure identifies Starwood Land. Call or text Natalie Pilkinton at (832) 981-5271. Tour with Natalie.",
  "/new-homes/huntsville/reserve-at-huntsville":
    "The Reserve at Huntsville new homes in Huntsville, TX. Lennar. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/katy/cane-island":
    "Cane Island new homes in Katy, TX. Published at caneisland.com. The site does not name a separate development company on the pages reviewed here. Ask Natalie.",
  "/new-homes/league-city":
    "New construction in League City, TX. I-45, between Houston and Galveston. Tour with Natalie before you register at a builder model. Call (832) 981-5271.",
  "/new-homes/magnolia/escondido":
    "Escondido new homes in Magnolia, TX. Published at escondidotx.com as Escondido Ranch. Call or text Natalie Pilkinton at (832) 981-5271. Tour with Natalie.",
  "/new-homes/missouri-city/sienna":
    "Sienna new homes in Missouri City, TX. Johnson Development. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/montgomery":
    "New construction in Montgomery, TX. Lake Conroe, FM 2854, and FM 1488. Tour with Natalie before you register at a builder model. Call or text (832) 981-5271.",
  "/new-homes/montgomery/woodforest":
    "Woodforest new homes in Montgomery, TX. Johnson Development. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/new-caney/tavola":
    "Tavola new homes in New Caney, TX. Friendswood Development Company. Call or text Natalie Pilkinton at (832) 981-5271. Tour these new homes with Natalie.",
  "/new-homes/porter/the-highlands":
    "The Highlands new homes in Porter, TX. Caldwell Communities. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/porter/valley-ranch":
    "Valley Ranch new homes in Porter, TX. The Signorelli Company. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/richmond/austin-point":
    "Austin Point is a 6,400-acre Signorelli community in Richmond, TX with 9 builders, Lamar CISD and homes from the $200s. Tour with Natalie Pilkinton, REALTOR.",
  "/new-homes/richmond/evergrove":
    "Evergrove new homes in Richmond, TX. A developer was not named on the Toll Brothers page reviewed. Tour the community with Natalie Pilkinton. Ask Natalie.",
  "/new-homes/richmond/harvest-green":
    "Harvest Green new homes in Richmond, TX. Johnson Development. Call or text Natalie Pilkinton at (832) 981-5271. Tour the community with Natalie Pilkinton.",
  "/new-homes/richmond/the-george":
    "The George is a 1,500-acre Johnson Development community in Richmond, TX with 8 builders, Lamar CISD and homes from the mid $300s. Tour with Natalie Pilkinton.",
  "/new-homes/rosenberg":
    "New construction in Rosenberg, TX. US 59 and Finney Valley Road, Fort Bend County. Tour with Natalie before you register at a builder model. Call Natalie.",
  "/new-homes/splendora/the-canopies":
    "The Canopies new homes in Splendora, TX. Sold by D.R. Horton. School sites involve Splendora ISD. Tour with Natalie before you register at a builder model.",
  "/new-homes/spring/harmony":
    "Harmony new homes in Spring, TX. Land Tejas, co-managed with Johnson Development. Call or text Natalie Pilkinton at (832) 981-5271. Tour with Natalie.",
  "/new-homes/spring/woodsons-reserve":
    "Woodson's Reserve new homes in Spring, TX. Published by the community and by Toll Brothers and Tri Pointe Homes. Call or text Natalie at (832) 981-5271.",
  "/new-homes/texas-city/lago-mar":
    "Lago Mar new homes in Texas City, TX. Starwood Land. The February 2026 brochure says new homes for sale and rent from the high $200s to the $500s. Ask Natalie.",
  "/new-homes/tomball/amira":
    "Amira new homes in Tomball, TX. Published by the Amira community site. The site names Beazer Homes and Perry Homes as the builders. Call (832) 981-5271.",
  "/new-homes/webster":
    "New construction in Webster, TX. I-45 South and Bay Area Boulevard, Harris County. Tour with Natalie before you register at a builder model. Call Natalie.",
  "/podcast/ep04-unplugging-finding-balance-in-a-busy-world":
    "Natalie and Mindy record from Isla Mujeres while Kelly joins in spirit. They talk about unplugging and recharging when work follows you on vacation. Listen in.",
  "/podcast/ep05-lifting-others-up-doesnt-dim-your-light":
    "The hosts talk about supporting other people without treating it as a threat to your own success. Call or text Natalie Pilkinton at (832) 981-5271. Listen in.",
  "/podcast/ep10-investing-in-real-estate-tips-and-tales":
    "Natalie walks through real estate investing, including a caution about passive investing and doing your own diligence. Call or text Natalie at (832) 981-5271.",
  "/podcast/ep15-chess-vs-checkers":
    "The hosts contrast playing chess with playing checkers, and why a more strategic approach matters in life and business. Call or text Natalie at (832) 981-5271.",
  "/podcast/ep16-keeping-up-with-the-joneses":
    "A listener, Stephanie Novak, prompts a conversation about social media, the pressure to look perfect, and what it costs to keep up with the Joneses. Listen in.",
  "/podcast/ep20-from-procrastination-to-productivity":
    "Mindy, Natalie, and Kelly drink a Bailey's and coffee and share how they slide from procrastination into a more productive day. Call or text (832) 981-5271.",
  "/podcast/ep32-becky-beard":
    "A family member talks about a mother who went missing March 1 through 2, 1986, and the search for answers in the decades since. Call or text (832) 981-5271.",
  "/podcast/ep38-dating-2":
    "The hosts pick up an earlier dating episode and keep going: dating after divorce, after being widowed, fighting for a marriage. Call or text (832) 981-5271.",
  "/podcast/ep39-confidence-you-belong-in-any-room":
    "Recorded at Table of Grace in Clute, the hosts talk about confidence and the lesson that you belong in any room. Call or text Natalie at (832) 981-5271.",
  "/podcast/ep41-get-a-coach-invest-in-yourself":
    "The hosts make the case for a coach, including a story about handing $100,000 to people for a real estate partnership without that kind of guidance. Listen in.",
  "/podcast/ep43-mel-let-them":
    "Mindy, Natalie, and Kelly talk about Mel Robbins and The Let Them Theory after Mindy went with friends to see Mel live. Call or text Natalie at (832) 981-5271.",
  "/podcast/ep44-nat-real-estate":
    "Natalie asks whether buying 10 rental properties is actually enough to retire, and the hosts dig into what that plan leaves out. Call or text (832) 981-5271.",
  "/podcast/ep46-cory-and-milly":
    "Cory and Milly join the hosts for a conversation on real estate, mortgage, insurance, and faith, and the path that built their company. Call (832) 981-5271.",
  "/podcast/ep47-art":
    "Recorded at Lynn's Table, the hosts talk with Art Hopkins about business and the kind of connection that can change it. Call or text Natalie at (832) 981-5271.",
  "/podcast/ep48-texas-two":
    "Part two of the Texas conversation. Kelly, Mindy, and Natalie come back to the state, including the 'Don't mess with Texas' line they call a great ad campaign.",
  "/podcast/ep49-what-fifa-visitors-love-most-about-america":
    "The hosts talk about America's 250th birthday and the FIFA World Cup, and what visitors notice when they experience the country. Call or text (832) 981-5271.",
  "/podcast/ep57-big-bend":
    "Natalie records from Lajitas in Big Bend, in a place tied to early family memories, and the hosts talk about a slower pace and a freer childhood. Listen in.",
  "/podcast/ep63-gen-x-halloween-was-different":
    "Mindy, Natalie, and Kelly compare Gen X Halloween, haunted houses and Bloody Mary in the mirror, with how the holiday looks now. Call or text (832) 981-5271.",
  "/podcast/ep65-what-happens-to-a-lifetime-of-stuff-inside-the-world-of-estate-sales":
    "Natalie, Mindy, and Kelly talk with people from J&M Estates about estate sales and what happens to a parent's lifetime of stuff. Call or text (832) 981-5271.",
  "/referral-agent":
    "Refer a buyer, seller, or investor to Natalie Pilkinton, REALTOR with HomeRock Realty in Spring, TX. She covers Greater Houston. Call or text (832) 981-5271.",
  "/resources/calculators":
    "Real estate calculators for buyers and investors, from Natalie Pilkinton. She serves Spring and Greater Houston, north of I-10. Call or text (832) 981-5271.",
  "/resources/checklists":
    "Home buying and selling checklists from Natalie Pilkinton. She serves Spring and Greater Houston, north of I-10. Call or text Natalie at (832) 981-5271.",
};

function canonicalPath(path: string) {
  const withLead = path.startsWith("/") ? path : `/${path}`;
  if (withLead.length > 1 && withLead.endsWith("/")) return withLead.slice(0, -1);
  return withLead;
}

/** Builds consistent per-page title, description, canonical, Open Graph, and Twitter metadata. */
export function buildMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  noindex = false,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const url = `${siteConfig.siteUrl}${canonicalPath(path)}`;
  const hidden = noindex || isPlaceholderPath(path);
  const ogImage = image ?? siteConfig.headshotUrl;
  const summary = META_DESCRIPTION_OVERRIDES[canonicalPath(path)] ?? fitMetaDescription(description);
  const fittedTitle = fitTitle(title, absoluteTitle);
  const alt = imageAlt ?? `${siteConfig.name}, Spring TX REALTOR with ${siteConfig.brand}`;

  return {
    title: { absolute: fittedTitle },
    description: summary,
    alternates: { canonical: url },
    robots: {
      index: !hidden,
      follow: true,
      googleBot: { index: !hidden, follow: true },
    },
    openGraph: {
      title: fittedTitle,
      description: summary,
      url,
      siteName: `${siteConfig.name} | ${siteConfig.brand}`,
      images: [{ url: ogImage, alt }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fittedTitle,
      description: summary,
      images: [ogImage],
    },
  };
}
