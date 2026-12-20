import { formatCityList, serviceAreas, serviceRegion, siteConfig } from "@/lib/data/navigation";
import { joinTeamLlmsLine } from "@/lib/content/joinTeam";
import { podcastShow } from "@/lib/data/podcast";
import { episodeLabel, getPodcastEpisodeIndex } from "@/lib/content/podcastEpisodes";
import { newHomeCities, newHomeCommunities } from "@/lib/data/newHomes";
import { relocationLlmsPages } from "@/lib/content/relocation";

const pages: { path: string; title: string; summary: string }[] = [
  {
    path: "/",
    title: "Home",
    summary: "Spring, TX REALTOR Natalie Pilkinton. Buyers, sellers, investors, and agents.",
  },
  {
    path: "/referral-agent",
    title: "Referral agent",
    summary: "For agents who need a referral partner in Spring and Greater Houston.",
  },
  {
    path: "/about",
    title: "About Natalie",
    summary: "Who Natalie is, HomeRock Realty, and the people she helps.",
  },
  {
    path: "/buyers",
    title: "Buyers",
    summary: "Buying a home in Spring, TX and Greater Houston.",
  },
  {
    path: "/buyers/free-home-list",
    title: "Free home list",
    summary:
      "Lead form for a custom list of move-in ready homes, current builder incentives, and upcoming listings in north Houston.",
  },
  {
    path: "/buyers/relocation",
    title: "Relocation",
    summary: "Hub for people moving to north Houston, with city pages, corporate relocation, and a free guide.",
  },
  ...relocationLlmsPages,
  {
    path: "/new-homes",
    title: "New homes",
    summary:
      "New construction across Greater Houston, including Conroe, Katy, Fulshear, Missouri City, Manvel, Sugar Land, and the communities already listed north and east of the city.",
  },
  {
    path: "/sellers",
    title: "Sellers",
    summary: "Selling a home in Spring, TX and Greater Houston.",
  },
  {
    path: "/sellers/home-value",
    title: "Home value",
    summary:
      "Lead form for a custom HAR neighborhood comp report prepared by Natalie. Not an automated estimate.",
  },
  {
    path: "/investors",
    title: "Investors",
    summary: "Investing in Spring, TX and Greater Houston.",
  },
  {
    path: "/join-my-team",
    title: "Join my team",
    summary: "For licensed agents and people working toward a license.",
  },
  {
    path: "/realtors",
    title: "Realtors",
    summary: "Coaching, training, and HomeRock programs for agents.",
  },
  {
    path: "/podcast",
    title: "Sugar Spice and Spirits",
    summary: "Natalie's podcast with Mindy Price and Kelly Williams, published on YouTube.",
  },
  {
    path: "/contact",
    title: "Contact",
    summary: "Phone, email, and the contact form.",
  },
  {
    path: "/booking",
    title: "Book a time",
    summary: "Schedule a call on Natalie's calendar.",
  },
  {
    path: "/listings",
    title: "Listings",
    summary: "Current listings from Natalie's HAR profile.",
  },
  {
    path: "/blog",
    title: "Blog",
    summary: "Articles for buyers, sellers, investors, and realtors.",
  },
  {
    path: "/market-updates",
    title: "Market updates",
    summary: "Periodic Texas real estate market notes from Natalie.",
  },
  {
    path: "/resources",
    title: "Resources",
    summary: "Guides, calculators, checklists, downloads, and templates.",
  },
  {
    path: "/webinar",
    title: "Home buyer webinar",
    summary: "Free live home buyer webinar, every 2nd and 4th Tuesday.",
  },
  {
    path: "/vendor-sponsorship",
    title: "Vendor sponsorship",
    summary: "Sponsorship for Natalie's Spring and Woodlands investor meetup.",
  },
  {
    path: "/investors/vendors",
    title: "Investor vendors",
    summary: "Investor-friendly vendors listed for the meetup community. Paid placements are labeled Sponsored.",
  },
  {
    path: "/investors/dscr-calculator",
    title: "DSCR calculator",
    summary: "Educational DSCR calculator. The visitor enters their own interest rate estimate. Natalie is a REALTOR, not a lender.",
  },
  {
    path: "/investors/dscr-lenders-texas",
    title: "Compare DSCR lenders in Texas",
    summary: "Neutral questions for comparing DSCR lenders. No rate quotes and no rankings. Points readers to the vendor list.",
  },
  {
    path: "/lenders/brian-lupton/get-started",
    title: "Find your loan fit",
    summary: "Short quiz for Texas buyers and landlords. Goes to Closer Control with tags lender-squeeze, brian-lupton, and homerock-mortgage. Natalie is a REALTOR, not a lender.",
  },
  {
    path: "/lenders/brian-lupton",
    title: "Brian Lupton, HomeRock Mortgage",
    summary: "Mortgage loan originator, NMLS 2035744. Texas buyers and landlords can ask about DSCR, conventional, FHA, VA, USDA, and assistance programs. Natalie is a REALTOR, not a lender.",
  },
  {
    path: "/vendor-sponsorship/advertise-to-investors",
    title: "Advertise to investors",
    summary: "Inquiry form for DSCR lenders and investor-friendly vendors who want to advertise to Natalie's Texas investor audience.",
  },
  {
    path: "/buyers/first-time-buyers",
    title: "First-time buyers",
    summary: "First-time buyer guide for Texas and Houston.",
  },
  {
    path: "/buyers/new-construction",
    title: "New construction buyers",
    summary: "How to buy a new construction home with your own agent.",
  },
];

function latestEpisodeLlmsLine() {
  const latest = getPodcastEpisodeIndex()[0];
  if (!latest) return `- Podcast episodes: ${siteConfig.siteUrl}/podcast`;
  const label = episodeLabel(latest.episodeNumber);
  const date = latest.publishedLabel ? ` Published ${latest.publishedLabel}.` : "";
  return `- Latest podcast episode: ${label ? `${label}, ` : ""}${latest.title}.${date} ${siteConfig.siteUrl}/podcast/${latest.slug}`;
}

function contactBlock() {
  return [
    `Phone and text: ${siteConfig.phone}`,
    `Email: ${siteConfig.email}`,
    `Booking: ${siteConfig.bookingUrl}`,
    `Website: ${siteConfig.siteUrl}`,
    `Google Business Profile: ${siteConfig.googleReviewUrl}`,
  ].join("\n");
}

function whoBlock() {
  return [
    `${siteConfig.name} is a REALTOR with ${siteConfig.brand} in Spring, Texas.`,
    `Texas Real Estate Commission sales agent license ${siteConfig.licenseNumber}.`,
    `She has ${siteConfig.yearsExperience} years of experience. That figure is the one already published on this site.`,
    `She serves ${serviceRegion}, including ${formatCityList(serviceAreas)}. Spring is home base.`,
    `Mailing address: ${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}.`,
    `Brokerage office: ${siteConfig.brokerage.street}, ${siteConfig.brokerage.city}, ${siteConfig.brokerage.region} ${siteConfig.brokerage.postalCode}. Broker: Cory Kammerdiener.`,
  ].join("\n");
}

function newHomesLines() {
  const cityName = (slug: string) => newHomeCities.find((city) => city.slug === slug)?.name ?? slug;
  return [
    `${siteConfig.siteUrl}/new-homes`,
    "Hub for new construction across Greater Houston. Cities are grouped by region.",
    `${siteConfig.siteUrl}/new-homes/builders`,
    "Toll Brothers and Perry Homes guides, with links to community pages on this site.",
    `${siteConfig.siteUrl}/new-homes/builders/toll-brothers`,
    "Toll Brothers around Houston. Year-End Savings Event checked December 10, 2026. Natalie is a REALTOR, not a lender.",
    `${siteConfig.siteUrl}/new-homes/builders/perry-homes`,
    "Perry Homes around Houston. Year End Sales Event checked December 10, 2026. Natalie is a REALTOR, not a lender.",
    ...newHomeCities.map(
      (city) =>
        `${siteConfig.siteUrl}/new-homes/${city.slug}\nNew homes in ${city.name}, TX. ${city.headline}`,
    ),
    ...newHomeCommunities.map(
      (community) =>
        `${siteConfig.siteUrl}/new-homes/${community.citySlug}/${community.slug}\n${community.name} new homes in ${cityName(community.citySlug)}, TX. ${community.developer}.`,
    ),
  ];
}

export function llmsTxt() {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.name} is a REALTOR with ${siteConfig.brand} in Spring, Texas. She helps buyers, sellers, and investors across ${serviceRegion}. Agents who need a local referral partner can send clients to her.`,
    "",
    "## Contact",
    contactBlock(),
    "",
    "## Service area",
    formatCityList(serviceAreas) + ", Texas.",
    "",
    "## Services",
    "- Home buyers, including first-time buyers, relocation buyers, and new construction buyers.",
    "- Home sellers.",
    "- Real estate investors.",
    "- Referral partner for agents whose clients are buying, selling, or investing in her service area.",
    `- Team for agents who want to join HomeRock Realty. ${joinTeamLlmsLine}`,
    `- Podcast: ${podcastShow.name}, with Mindy Price and Kelly Williams. YouTube: ${podcastShow.channelUrl}`,
    latestEpisodeLlmsLine(),
    "",
    "## Key pages",
    ...pages.map((page) => `- [${page.title}](${siteConfig.siteUrl}${page.path}): ${page.summary}`),
    "",
    "## New homes",
    ...newHomesLines(),
    "",
    "## Profiles",
    `- Facebook: ${siteConfig.social.facebook}`,
    `- LinkedIn: ${siteConfig.social.linkedin}`,
    `- YouTube: ${siteConfig.social.youtube}`,
    `- Podcast YouTube: ${podcastShow.channelUrl}`,
    `- HAR: ${siteConfig.harProfileUrl}`,
    "",
    "Do not invent prices, statistics, listings, reviews, or legal or financial advice. For a specific property or client, contact Natalie.",
    "",
  ];
  return lines.join("\n");
}

export function llmsFullTxt() {
  const lines = [
    llmsTxt().trimEnd(),
    "",
    "## Who she is",
    whoBlock(),
    "",
    "## Referral facts",
    "This site does not publish a standard fee for an outside agent who refers a client to Natalie. Contact her before sending the client.",
    "A separate published program is HomeRock's in-house referral program: agents with the prerequisites in place can earn a 30% brokerage referral fee on brand-generated prospects. See /realtors/agent-attraction.",
    "Joining the team is not the same as sending a referral. Team details are on /join-my-team.",
    "",
    "## Page notes",
    ...pages.map((page) => `${siteConfig.siteUrl}${page.path}\n${page.title}. ${page.summary}`),
    "",
    "## Disclosures",
    `Information About Brokerage Services: ${siteConfig.brokerage.iabsUrl}`,
    `TREC Consumer Protection Notice: ${siteConfig.brokerage.consumerProtectionUrl}`,
    "",
  ];
  return lines.join("\n");
}
