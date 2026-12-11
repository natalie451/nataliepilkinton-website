import { leadHashtag } from "@/lib/leads/kinds";

type FaqItem = { question: string; answer: string };

export const buyerSqueezePath = "/buyers/free-home-list";
export const sellerSqueezePath = "/sellers/home-value";
export const buyerSqueezeResource = "buyer-squeeze";
export const sellerSqueezeResource = "seller-squeeze";

/** Pages that keep the chat widget off so the form stays the one ask. */
export const quietLeadPaths = [buyerSqueezePath, sellerSqueezePath] as const;

export const buyerAreas = [
  "Spring",
  "The Woodlands",
  "Conroe",
  "Tomball",
  "Cypress",
  "Katy",
  "Magnolia",
  "Montgomery",
] as const;

export const buyerPriceRanges = [
  "Under $300,000",
  "$300,000 to $400,000",
  "$400,000 to $500,000",
  "$500,000 to $650,000",
  "$650,000 to $800,000",
  "$800,000 to $1,000,000",
  "$1,000,000 or more",
  "I am not sure yet",
] as const;

export const buyerTimelines = ["0-3 months", "3-6 months", "6+ months", "Just browsing"] as const;

export const sellerTimelines = ["ASAP / 0-3 months", "3-6 months", "6-12 months", "Just curious"] as const;

/**
 * Verified on YouTube, Nov 4, 2026. Playlist title: Testimonials.
 * Channel: youtube.com/@NataliePilkintonRealtor
 */
export const testimonialPlaylistId = "PLBcxeEVvk8jM";
export const testimonialVideoId = "77n8w4QVrio";
export const testimonialPlaylistUrl = `https://www.youtube.com/playlist?list=${testimonialPlaylistId}`;

export const natalieBio =
  "Natalie Pilkinton is a Houston-area REALTOR® with HomeRock Realty, a real estate investor and an educator with more than 20 years of experience helping buyers, sellers and investors across Spring, Houston and The Woodlands.";

export function buyerSqueezeNote(input: { areas: string[]; priceRange: string; timeline: string }) {
  const hashtag = leadHashtag(buyerSqueezeResource) ?? "#buyersqueeze";
  return [
    hashtag,
    `Preferred areas: ${input.areas.join(", ")}`,
    `Target price range: ${input.priceRange}`,
    `Timeline: ${input.timeline}`,
  ].join("\n");
}

export function sellerSqueezeNote(input: { address: string; timeline: string; notes?: string }) {
  const hashtag = leadHashtag(sellerSqueezeResource) ?? "#sellersqueeze";
  const lines = [hashtag, `Property address: ${input.address}`, `Selling timeline: ${input.timeline}`];
  if (input.notes) lines.push(`Property notes: ${input.notes}`);
  return lines.join("\n");
}

export const buyerSqueezeFaq: FaqItem[] = [
  {
    question: "Does this page show homes right away?",
    answer:
      "No. Send your name, email, phone, areas, price range, and timeline. Natalie follows up with a custom list of move-in ready homes, current builder incentives, and upcoming listings. The page does not display listings.",
  },
  {
    question: "Which areas can I ask about?",
    answer:
      "Spring, The Woodlands, Conroe, Tomball, Cypress, Katy, Magnolia, Montgomery, and surrounding Houston suburbs.",
  },
  {
    question: "Will I get loan advice on this form?",
    answer:
      "No. Natalie is a REALTOR, not a lender, and she works with whatever lender you choose. Ask Natalie which options fit you.",
  },
  {
    question: "How do I reach Natalie?",
    answer: "Call or text Natalie at (832) 981-5271.",
  },
];

export const sellerSqueezeFaq: FaqItem[] = [
  {
    question: "Will I see a price as soon as I submit?",
    answer:
      "No. Natalie prepares a custom home value and neighborhood comp report from recent HAR sales. This form does not produce an instant price or an automated estimate.",
  },
  {
    question: "What is in the report?",
    answer:
      "Recent HAR neighborhood comps, a look at current buyer demand and a pricing strategy, and a no-pressure walkthrough of your net numbers.",
  },
  {
    question: "Does asking for a value list my home?",
    answer: "No. You can review the numbers and decide later whether you want to sell.",
  },
  {
    question: "How do I reach Natalie?",
    answer: "Call or text Natalie at (832) 981-5271.",
  },
];
