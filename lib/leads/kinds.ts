import { isLeadInterest, type LeadInterest } from "./interests";

/** Pipeline buckets. `general` covers contact "Other", the newsletter, and anything unmatched. */
export type LeadKind = LeadInterest | "general";

const RESOURCE_KINDS: Record<string, LeadKind> = {
  "buyer-checklist": "buyer",
  "ready-to-buy-quiz": "buyer",
  "live-seminar-quiz": "buyer",
  "buyer-squeeze": "buyer",
  "presale-checklist": "seller",
  "home-valuation": "seller",
  "seller-squeeze": "seller",
  "join-my-team": "agent",
};

/** Hashtags stored on squeeze-page leads, in the note and as a CRM tag. */
const SQUEEZE_HASHTAGS: Record<string, string> = {
  "buyer-squeeze": "#buyersqueeze",
  "seller-squeeze": "#sellersqueeze",
};

export function leadHashtag(resource: string): string | undefined {
  return SQUEEZE_HASHTAGS[resource.trim().toLowerCase()];
}

/** Source written on the CRM contact. Squeeze pages use their own source id. */
export function crmSource(resource: string): string {
  const normalized = resource.trim().toLowerCase();
  if (leadHashtag(normalized)) return normalized;
  return leadSource(resource);
}

export function classifyLead(input: { resource: string; interest?: string }): LeadKind {
  const interest = input.interest?.trim();
  if (interest && isLeadInterest(interest)) return interest;
  return RESOURCE_KINDS[input.resource.trim().toLowerCase()] ?? "general";
}

export function leadSource(resource: string): "Website" | "Website Chatbot" {
  return resource === "chat-assistant" ? "Website Chatbot" : "Website";
}

export function leadTags(kind: LeadKind, resource: string): string[] {
  const normalized = resource.trim().toLowerCase();
  const tags = [kind, normalized];
  const hashtag = leadHashtag(normalized);
  if (hashtag) tags.push(hashtag);
  tags.push(normalized === "chat-assistant" ? "website-chatbot" : "website");
  return [...new Set(tags.map((tag) => tag.slice(0, 50)))];
}

export function kindLabel(kind: LeadKind): string {
  switch (kind) {
    case "buyer":
      return "Buyer";
    case "seller":
      return "Seller";
    case "investor":
      return "Investor";
    case "agent":
      return "Agent recruit";
    case "podcast-guest":
      return "Podcast guest";
    default:
      return "General";
  }
}
