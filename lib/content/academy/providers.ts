/**
 * Lenders Natalie recommends, shared by the Investor and Home Buyer guides.
 * Confirmed by Love on Oct 5, 2026; details from HomeRock Mortgage's own site.
 * Jet Lending is mentioned only through podcast episode 56, not as a recommendation.
 */

export const homeRockMortgage = {
  company: "HomeRock Mortgage",
  person: "Brian Lupton, NMLS #2035744, Mortgage Loan Originator",
  role: "Mortgage broker",
  description:
    "Long-term financing for investors and homebuyers, including DSCR loans for rentals and refinances out of short-term debt. Brian co-presents Natalie's Home Buyer Masterclass.",
  website: "https://www.homerockmortgage.com",
  license: "NMLS #2035744 · Company NMLS #1691956",
};

/** Verified on homerockmortgage.com/loan-officer on Dec 12, 2026. */
export const brianLupton = {
  name: "Brian Lupton",
  company: "HomeRock Mortgage",
  nmls: "2035744",
  companyNmls: "1691956",
  pageUrl: "https://www.homerockmortgage.com/loan-officer/brian-lupton",
  applyUrl: "https://www.homerockmortgage.com/loan-officer/brian-lupton/apply-now",
  cellDisplay: "281-467-3922",
  cellHref: "tel:+12814673922",
};

/** Same lender, described for home buyers. */
export const homeRockMortgageForBuyers = {
  ...homeRockMortgage,
  description:
    "Conventional, FHA, VA and USDA financing, plus help finding the Texas down payment assistance programs you qualify for. Brian co-presents Natalie's Home Buyer Masterclass.",
};

export const lenderDisclosure =
  "HomeRock Mortgage is part of the HomeRock Group, the same group of companies as HomeRock Realty, Natalie's brokerage. You're free to choose any lender, and you should compare terms. Loan programs, rates and approval are set by the lender.";
