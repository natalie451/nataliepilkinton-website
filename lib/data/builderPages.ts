import { getNewHomeCity, newHomeCommunities, type NewHomeCommunity } from "@/lib/data/newHomes";

export type BuilderFaq = { question: string; answer: string };

export type OffSiteCommunity = {
  name: string;
  place: string;
  note: string;
  url: string;
  sourceLabel: string;
};

export type BuilderPageData = {
  slug: "toll-brothers" | "perry-homes";
  name: string;
  eyebrow: string;
  title: string;
  description: string;
  heroSrc: string;
  heroAlt: string;
  heroWidth: number;
  heroHeight: number;
  heroCredit: string;
  heroCreditUrl: string;
  overview: string[];
  styles: string[];
  promoHeading: string;
  promos: { title: string; text: string; sourceLabel: string; sourceUrl: string }[];
  disclosure: string;
  faqs: BuilderFaq[];
  offSite: OffSiteCommunity[];
  offSiteIntro: string;
  sources: { label: string; url: string }[];
};

const tollLender =
  "Offers vary by community and by home, and they can change. The best credits require Toll Brothers Mortgage Company. Natalie is a REALTOR, not a lender, and she works with whatever lender the buyer chooses.";

const perryLender =
  "To get this promotion the buyer must use Crestmark Mortgage Company, LTD or Parkstone Mortgage, LLC, which are Perry affiliates. Buyers are not required to use them to buy the home. Perry is not a lender. Natalie is a REALTOR, not a lender, and she works with whatever lender the buyer chooses. Perry says the offer flyer must be presented on the first model-home visit.";

export const builderPages: BuilderPageData[] = [
  {
    slug: "toll-brothers",
    name: "Toll Brothers",
    eyebrow: "Houston-area builder",
    title: "Toll Brothers new homes, Houston",
    description:
      "Toll Brothers communities around Houston, with the Year-End Savings Event through January 3, 2027. Natalie is a REALTOR, not a lender. Call (832) 981-5271.",
    heroSrc: "/new-homes/kresston/builders/toll.webp",
    heroAlt: "Toll Brothers rendering of a home elevation published for Kresston",
    heroWidth: 1920,
    heroHeight: 1080,
    heroCredit: "Toll Brothers rendering",
    heroCreditUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Kresston",
    overview: [
      "Toll Brothers was founded in 1967 by brothers Bob and Bruce Toll. The company has been public (NYSE: TOL) since 1986. It is a Fortune 500 builder and builds in over 60 markets. Toll says it was named the number 1 Most Admired Home Builder in Fortune's 2026 World's Most Admired Companies, its ninth year, and that it is a Builder magazine Builder of the Year and the first two-time Builder of the Year from Professional Builder magazine.",
      "Toll says it serves first-time, move-up, active-adult, and second-home buyers, with personalization through the Toll Brothers Design Studio. The company also describes its own architectural, engineering, mortgage, title, land, smart-home, landscape, and building-components businesses.",
      "The Houston division phone published by Toll Brothers is 855-289-8656, at TollBrothers.com/TX. A December 10, 2026 release names Brian Murray as division president. Toll's Houston section says 19 luxury home communities around Houston. Starting prices on that list run from $339,995 at Oakhill Reserve to $764,995 at Kresston's Pecos collection, and higher on some 80-foot estate lots. Those are starting prices. Ask Natalie for the plan you want.",
    ],
    styles: [
      "Personalization is through the Toll Brothers Design Studio, as Toll describes it.",
      "Houston collections are named by community. Examples on Toll's pages include Brazos and Pecos at Kresston, Foxtail and Longleaf at Oakhill Reserve, and Haven, Serene, and Cove at the coming-soon Watersong community.",
      "Regency at Chambers Creek and Regency at Sienna are the 55+ communities on this Houston list.",
      "Where Toll's page does not name a developer, an HOA fee, or a tax rate, this site says Ask Natalie.",
    ],
    promoHeading: "Year-End Savings Event",
    promos: [
      {
        title: "Deposit window",
        text: "Year-End Savings Event. The deposit and the agreement of sale must both fall between December 5, 2026 and January 3, 2027. Offers vary by community and by home.",
        sourceLabel: "Toll Brothers Year-End Savings",
        sourceUrl: "https://www.tollbrothers.com/year-end-savings",
      },
      {
        title: "Rate offers on the event page",
        text: "Extended rate lock: 5.99% (6.28% APR), described as a no-cost lock with as little as 10% down. 4.99% (5.76% APR) FHA 30-year fixed with 3.5% down on select quick move-in homes closing by January 29, 2027. 5.49% (5.76% APR) 30-year fixed on select quick move-in homes.",
        sourceLabel: "Toll Brothers Year-End Savings",
        sourceUrl: "https://www.tollbrothers.com/year-end-savings",
      },
      {
        title: "Community credits",
        text: "Flex credit plus closing costs with Toll Brothers Mortgage Company, and the amounts differ by community. Examples checked December 10, 2026 include Audubon up to $150,000 plus $20,000, Kresston up to $150,000 plus $20,000 on 80-foot homes and up to $80,000 plus $15,000 on 70-foot homes, and Woodson's Reserve $50,000 to $100,000. Evergreen, Heritage Bend, and Watersong were listed as coming soon, with no event. Each community page on this site repeats the figure Toll published for that community.",
        sourceLabel: "Toll Brothers Year-End Savings",
        sourceUrl: "https://www.tollbrothers.com/year-end-savings",
      },
    ],
    disclosure: tollLender,
    faqs: [
      {
        question: "Who is Toll Brothers?",
        answer:
          "Toll Brothers was founded in 1967, has been public since 1986, and is a Fortune 500 builder. Toll says it was named the number 1 Most Admired Home Builder in Fortune's 2026 list, its ninth year.",
      },
      {
        question: "Can I personalize a Toll Brothers home?",
        answer: "Toll Brothers says buyers personalize homes through the Toll Brothers Design Studio.",
      },
      {
        question: "Which Houston-area communities does Toll Brothers build in?",
        answer:
          "Toll's Houston section lists 19 communities. This page links the ones that have a page on this site first. Midline in Webster is on Toll's list and does not have a page here. Ask Natalie about Midline.",
      },
      {
        question: "What is the Year-End Savings Event and when does it end?",
        answer:
          "The deposit and the agreement of sale must both fall between December 5, 2026 and January 3, 2027. Offers vary by home. The best credits require Toll Brothers Mortgage Company. Natalie is a REALTOR, not a lender.",
      },
      {
        question: "Do I need an agent to buy a Toll Brothers home?",
        answer:
          "Natalie can come with you to your first visit. Ask Natalie how registration works for the community you like. This page does not state a Toll Brothers registration rule.",
      },
    ],
    offSite: [
      {
        name: "Midline",
        place: "Webster",
        note: "On Toll's Houston list, from $689,995 on 70-foot lots, Clear Creek ISD. Outside the communities with pages on this site. The Year-End Savings headline was up to $60,000 plus $15,000. Ask Natalie.",
        url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Midline",
        sourceLabel: "Toll Brothers at Midline",
      },
    ],
    offSiteIntro:
      "One Houston-area Toll Brothers community does not have its own page on this site. The link below goes to Toll Brothers, not to a page here.",
    sources: [
      { label: "Toll Brothers about", url: "https://www.tollbrothers.com/about" },
      { label: "Toll Brothers Houston communities", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Houston" },
      { label: "Year-End Savings Event", url: "https://www.tollbrothers.com/year-end-savings" },
    ],
  },
  {
    slug: "perry-homes",
    name: "Perry Homes",
    eyebrow: "Houston-area builder",
    title: "Perry Homes new homes, Houston",
    description:
      "Perry Homes communities around Houston and the Year End Sales Event, up to $55,000, close by December 31, 2026. Natalie is a REALTOR. Call (832) 981-5271.",
    heroSrc: "/new-homes/kresston/builders/perry.webp",
    heroAlt: "Perry Homes model at 26636 Boots Drive in Kresston, with no builder yard sign",
    heroWidth: 1600,
    heroHeight: 900,
    heroCredit: "Perry Homes",
    heroCreditUrl: "https://www.perryhomes.com/new-homes/texas/houston/kresston",
    overview: [
      "Perry Homes says it has been family-owned and operated since 1967, that it is one of the nation's largest woman-owned homebuilders, and that it has built for 59 or more years with 73,000 or more homeowners. Perry says a post-closing homeowner survey shows a 95% customer satisfaction rating. That figure is Perry's.",
      "Perry names Executive Chair and Owner Kathy Perry Britton and CEO Todd Chachere. Headquarters are in Houston 77027. Perry says Newsweek's 2026 Most Trustworthy Companies in America ranked it number 1 in Construction.",
      "The Express Limited Warranty Perry describes is 2-year workmanship and 10-year structural. Perry says smart home technology is included at no additional cost, under the line Smart Comes Standard, and that it has an in-house design team plus quality checks by independent inspectors and engineers. Perry builds in Houston, Austin, Dallas-Fort Worth, San Antonio, and Florida. The phone on Perry's site is 1-800-247-3779.",
      "Houston starting prices Perry publishes run from the $300s, including Wildtree 40-foot and The Grand Prairie 40-foot homes, up to the $900s at Harvest Green 60-foot homes, with 80-foot homes in the $670s to $870s on the pages reviewed. Those are starting prices. Ask Natalie for the plan.",
    ],
    styles: [
      "Perry says smart home technology is included, and that an in-house design team helps with finishes.",
      "Houston sections on the pages reviewed run from 40-foot homesites to 80-foot homesites. The community pages on this site list the widths Perry published for each neighborhood.",
      "The warranty Perry describes is 2 years of workmanship and 10 years of structural coverage.",
    ],
    promoHeading: "Year End Sales Event",
    promos: [
      {
        title: "Houston offer, checked December 10, 2026",
        text: "Up to $55,000 in incentives, flex cash, and a low rate, on select inventory homes. 4.99% (5.898% APR) on a 30-year 7/6 ARM, with the initial rate fixed for 84 months. Perry says the rates are effective October 7, 2026, and that the rate is a buydown by points. The total incentive is capped at 6% of the contract price, so a lower price may not reach the full $55,000. The home must close by December 31, 2026, and it must be a principal residence.",
        sourceLabel: "Perry Homes Year End Sales Event 2026, Houston",
        sourceUrl: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston",
      },
      {
        title: "Communities with no active incentive on Perry's pages",
        text: "Amira, Harvest Green, Marvida, and Colton did not show this incentive on their Perry pages when checked December 10, 2026. Ask Natalie before you assume the offer applies there.",
        sourceLabel: "Perry Homes Year End Sales Event 2026, Houston",
        sourceUrl: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston",
      },
    ],
    disclosure: perryLender,
    faqs: [
      {
        question: "Who is Perry Homes?",
        answer:
          "Perry Homes says it has been family-owned since 1967, that it is a large woman-owned homebuilder, and that its headquarters are in Houston. Kathy Perry Britton is executive chair and owner. Todd Chachere is CEO.",
      },
      {
        question: "What warranty does Perry Homes offer?",
        answer: "Perry describes an Express Limited Warranty of 2-year workmanship and 10-year structural coverage.",
      },
      {
        question: "Is smart home technology included?",
        answer: "Perry says yes, at no additional cost, under the line Smart Comes Standard.",
      },
      {
        question: "What is the Year End Sales Event?",
        answer:
          "Up to $55,000 and a 4.99% (5.898% APR) 7/6 ARM on select inventory homes that close by December 31, 2026. The promotional rate requires a Perry-affiliated lender. You can buy the home without that lender, and then the promotion does not apply. Natalie is a REALTOR, not a lender.",
      },
      {
        question: "Which Houston-area communities does Perry Homes build in?",
        answer:
          "Perry's Houston list has 41 communities. This page links the ones with a page on this site first. A later group, including Candela, Austin Point, Brookewater, Valencia, Midline, and Legacy, does not have its own page here yet. Ask Natalie about those.",
      },
    ],
    offSite: [
      {
        name: "Candela",
        place: "Richmond",
        note: "40-foot from the $380s, 50-foot from the $490s, 60-foot from the $620s. Perry marks it Final Opportunity. No page on this site yet.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/candela",
        sourceLabel: "Perry Homes at Candela",
      },
      {
        name: "Candela South",
        place: "Richmond",
        note: "40-foot from the $370s. Perry marks it Now Open. No page on this site yet.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/candela-south",
        sourceLabel: "Perry Homes at Candela South",
      },
      {
        name: "Austin Point",
        place: "Richmond",
        note: "40-foot from the $350s and 60-foot from the $550s. No page on this site yet.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/austin-point",
        sourceLabel: "Perry Homes at Austin Point",
      },
      {
        name: "The George",
        place: "Ask Natalie to confirm the city",
        note: "45-foot from the $460s. Perry marks it Now Open. The sales address was not captured. Ask Natalie.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/the-george",
        sourceLabel: "Perry Homes at The George",
      },
      {
        name: "Brookewater",
        place: "Rosenberg",
        note: "40-foot from the $320s. Sales at 5202 Eloise Harper Ln. No page on this site yet.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/brookewater",
        sourceLabel: "Perry Homes at Brookewater",
      },
      {
        name: "Valencia",
        place: "Manvel",
        note: "45-foot from the $440s, 50-foot from the $460s, 60-foot from the $570s, 70-foot from the $740s. Now Open. No page on this site yet.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/valencia",
        sourceLabel: "Perry Homes at Valencia",
      },
      {
        name: "Midline",
        place: "Webster",
        note: "55-foot from the $590s. Now Open. Toll Brothers also builds here. No page on this site yet.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/midline",
        sourceLabel: "Perry Homes at Midline",
      },
      {
        name: "Legacy",
        place: "League City",
        note: "50-foot from the $550s. Now Open. No page on this site yet.",
        url: "https://www.perryhomes.com/new-homes/texas/houston/legacy",
        sourceLabel: "Perry Homes at Legacy",
      },
    ],
    offSiteIntro:
      "These Perry Homes communities are on Perry's Houston list and do not have their own page on this site yet. Links go to Perry Homes. Ask Natalie before you plan a tour.",
    sources: [
      { label: "About Perry Homes", url: "https://www.perryhomes.com/about-perry-homes" },
      { label: "Tradition of excellence", url: "https://www.perryhomes.com/tradition-excellence" },
      { label: "Warranty", url: "https://www.perryhomes.com/warranty" },
      { label: "Year End Sales Event, Houston", url: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston" },
    ],
  },
];

export function getBuilderPage(slug: string) {
  return builderPages.find((builder) => builder.slug === slug);
}

export function builderPagePath(builderName: string) {
  if (builderName === "Toll Brothers") return "/new-homes/builders/toll-brothers";
  if (builderName === "Perry Homes") return "/new-homes/builders/perry-homes";
  return undefined;
}

export type OnSiteBuilderCommunity = {
  community: NewHomeCommunity;
  cityName: string;
  href: string;
  detail: string;
  stale: boolean;
};

const stalePatterns = [/sold out/i, /not on Toll's current/i, /current availability rather than/i, /returned a 404/i];

export function onSiteBuilderCommunities(builderName: string): OnSiteBuilderCommunity[] {
  return newHomeCommunities
    .filter((community) => community.builders.some((builder) => builder.name === builderName))
    .map((community) => {
      const city = getNewHomeCity(community.citySlug);
      const card = community.builders.find((builder) => builder.name === builderName);
      const detail = card?.detail ?? "";
      return {
        community,
        cityName: city?.name ?? community.citySlug,
        href: `/new-homes/${community.citySlug}/${community.slug}${card?.id ? `#${card.id}` : ""}`,
        detail,
        stale: stalePatterns.some((pattern) => pattern.test(detail)),
      };
    })
    .sort((a, b) => a.community.name.localeCompare(b.community.name));
}
