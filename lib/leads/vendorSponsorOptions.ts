export const VENDOR_CATEGORIES = [
  "DSCR / Investor Lender",
  "Hard Money / Private Lender",
  "Insurance",
  "Title / Closing",
  "Contractor / Rehab",
  "Property Management",
  "CPA / Tax",
  "Other",
] as const;

export const SPONSOR_INTERESTS = [
  "Featured Vendor Listing",
  "DSCR / Financing Page Sponsor",
  "Event / Meetup Sponsor",
  "Exclusive Category Package",
  "Tell me what's open",
] as const;

export type VendorCategory = (typeof VENDOR_CATEGORIES)[number];
export type SponsorInterest = (typeof SPONSOR_INTERESTS)[number];

export function isVendorCategory(value: string): value is VendorCategory {
  return (VENDOR_CATEGORIES as readonly string[]).includes(value);
}

export function isSponsorInterest(value: string): value is SponsorInterest {
  return (SPONSOR_INTERESTS as readonly string[]).includes(value);
}
