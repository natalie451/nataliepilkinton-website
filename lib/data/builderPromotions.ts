import { dec10LastChecked, dec10PromoAdditions } from "@/lib/data/builderPromotionsDec10";

/**
 * Current builder promotions, keyed by community slug.
 * Update this file weekly. Pages read it and do not hard-code offers.
 * Only include language printed on that community's or builder's official page.
 * Last checked: December 28, 2026.
 * Toll Brothers and Perry Homes additions: December 10, 2026.
 */

export type BuilderPromo = {
  builder: string;
  /** Offer text as published. Do not add terms the source did not print. */
  text: string;
  /** Only when the source prints an end date. */
  expires?: string;
  sourceLabel: string;
  sourceUrl: string;
};

export const promoLastChecked = "December 28, 2026";

/** Communities checked on a later date than promoLastChecked. */
const promoLastCheckedByCommunity: Record<string, string> = {
  candela: "December 28, 2026",
  "candela-south": "December 28, 2026",
  "austin-point": "December 28, 2026",
  brookewater: "December 28, 2026",
  valencia: "December 28, 2026",
  midline: "December 28, 2026",
  legacy: "December 28, 2026",
  ...dec10LastChecked,
  "harpers-preserve": "December 14, 2026",
  fairwater: "December 14, 2026",
  "two-step-farm": "December 28, 2026",
  "the-woodlands-hills": "December 14, 2026",
  harmony: "December 14, 2026",
  "towne-lake": "December 14, 2026",
  marvida: "December 14, 2026",
  sunterra: "December 28, 2026",
  "sunterra-lakes": "December 28, 2026",
  "valley-ranch": "December 14, 2026",
  "the-canopies": "December 14, 2026",
  tavola: "December 14, 2026",
  amira: "December 14, 2026",
  elyson: "December 28, 2026",
  "cane-island": "December 14, 2026",
  audubon: "December 28, 2026",
  meridiana: "December 14, 2026",
  pomona: "December 14, 2026",
  riverstone: "December 14, 2026",
  veranda: "December 14, 2026",
  "westland-ranch": "December 14, 2026",
  "lago-mar": "December 14, 2026",
  "reserve-at-huntsville": "December 14, 2026",
  sila: "December 14, 2026",
  "hills-of-westlake": "December 28, 2026",
  silverthorne: "December 28, 2026",
  "pine-rock-south": "December 9, 2026",
  "gardenlight-city-place": "December 21, 2026",
  stonebrooke: "December 28, 2026",
  kresston: "December 28, 2026",
  "the-george": "December 28, 2026",
  "enclave-at-newport": "December 28, 2026",
  "blue-creek-trails": "December 28, 2026",
  cielo: "December 28, 2026",
  "madeley-creek-preserve": "December 28, 2026",
  "woodsons-reserve": "December 28, 2026",
  "oakhill-reserve": "December 28, 2026",
  briarley: "December 28, 2026",
  wildtree: "December 28, 2026",
  woodhavyn: "December 28, 2026",
  escondido: "December 28, 2026",
  "dunham-pointe": "December 28, 2026",
  "pecan-ridge": "December 28, 2026",
  "regency-at-chambers-creek": "December 28, 2026",
  evergrove: "December 28, 2026",
  revera: "December 28, 2026",
  "stonecreek-estates": "December 28, 2026",
  "walden-creek": "December 28, 2026",
  jubilee: "December 28, 2026",
  "the-grand-prairie": "December 28, 2026",
  "fulshear-lakes": "December 28, 2026",
  grange: "December 28, 2026",
  "legacy-prairie-at-katy-court": "December 28, 2026",
  sienna: "December 28, 2026",
  riceland: "December 28, 2026",
  "cross-creek-west": "December 28, 2026",
  // Not rechecked on December 28, 2026: no builder promotion is listed for these.
  watersong: "December 21, 2026",
  "heritage-bend": "December 21, 2026",
};

/** Perry Year End Sales Event terms checked December 10, 2026. Same banner on these communities. */
function perryYearEndPromo(): BuilderPromo {
  return {
    builder: "Perry Homes",
    text: "Perry Homes Year End Sales Event, checked December 10, 2026. Up to $55,000 in incentives, flex cash and a low rate, on select Perry inventory homes in Houston. The published rate is 4.99% (5.898% APR) on a 30-year 7/6 ARM, with the initial rate fixed for 84 months. Rates are effective 10/7/2026. The rate is an interest buydown by points. The total incentive is capped at 6% of the contract price, so a lower price may not receive the full $55,000. The home must be a select home designated for the offer, it must be the principal residence, and it must close by 12/31/2026. The offer flyer must be presented on the first visit to a Perry model home. Natalie should join that first visit. The offer cannot be combined with other Perry special incentives. To get this offer the buyer must use Crestmark Mortgage Company, LTD or Parkstone Mortgage, LLC, which are Perry affiliates. Buyers are not required to use them to buy the home. Perry is not a lender. Natalie is a REALTOR, not a lender, and works with whatever lender the buyer chooses.",
    expires: "12/31/2026",
    sourceLabel: "Perry Homes Year End Sales Event 2026",
    sourceUrl: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston",
  };
}

export function lastCheckedLabel(slug: string) {
  return promoLastCheckedByCommunity[slug] ?? promoLastChecked;
}

export const promoDisclaimer =
  "Promotions change often and are set by the builder; ask Natalie for the latest.";

export const builderPromotions: Record<string, BuilderPromo[]> = {
  artavia: [
    {
      builder: "Chesmar Homes",
      text: "Imagine Happier Bonus on 55-foot lots. The ARTAVIA savings page names this offer and does not print a dollar amount or an end date.",
      sourceLabel: "ARTAVIA builder savings",
      sourceUrl: "https://artaviatx.com/available-homes/builder-savings/",
    },
    {
      builder: "David Weekley Homes",
      text: "New Employee Pricing on 45-foot, 50-foot, and 65-foot lots. The flyer linked from the ARTAVIA savings page says buyers who purchase a select David Weekley home in the Houston area between October 19, 2026 and December 31, 2026 receive 7% of the base price in flex dollars, not to exceed $40,000. Financing incentives in that offer require a loan from Grace Home Lending.",
      expires: "December 31, 2026",
      sourceLabel: "ARTAVIA David Weekley employee pricing flyer",
      sourceUrl:
        "https://artaviatx.com/wp-content/uploads/2026/06/HOU-26-005526-Employee-Pricing-promo-Holiday-Edition_Flyer-12.31.26.pdf",
    },
    {
      builder: "Highland Homes",
      text: "Up to $50,000 to personalize your new home on 50-foot lots. The ARTAVIA savings page does not print an end date.",
      sourceLabel: "ARTAVIA builder savings",
      sourceUrl: "https://artaviatx.com/available-homes/builder-savings/",
    },
    {
      builder: "Highland Homes",
      text: "Up to $75,000 to personalize your new home on 60-foot lots. The ARTAVIA savings page does not print an end date.",
      sourceLabel: "ARTAVIA builder savings",
      sourceUrl: "https://artaviatx.com/available-homes/builder-savings/",
    },
    {
      builder: "J. Patrick Homes",
      text: "Choose Your $20,000 Financing Incentive on 55-foot and 70-foot lots. The linked flyer says the original contract must be accepted by December 31, 2026, on inventory homes and homes to be built, and only if the buyer finances and closes with a J. Patrick Homes preferred lender. The flyer says the money can buy down the interest rate, go toward closing costs, or pay for an interest rate lock. A buyer can use another lender and will not receive this incentive.",
      expires: "December 31, 2026",
      sourceLabel: "ARTAVIA J. Patrick financing flyer",
      sourceUrl: "https://artaviatx.com/wp-content/uploads/2026/06/20K-Financing-Incentives_11.1.2026.pdf",
    },
    {
      builder: "J. Patrick Homes",
      text: "Up to $55,000 in Design Center options on 55-foot lots. The linked flyer says this is for a new home built from the ground up, it cannot be combined with any other offer, and it expires December 31, 2026.",
      expires: "December 31, 2026",
      sourceLabel: "ARTAVIA J. Patrick 55-foot flyer",
      sourceUrl: "https://artaviatx.com/wp-content/uploads/2026/06/JPH-55_Promotion-Flyer_11.1.2026.pdf",
    },
    {
      builder: "J. Patrick Homes",
      text: "Up to $70,000 in Design Center options on 70-foot lots. The linked flyer says this is for a new home built from the ground up, it cannot be combined with any other offer, and it expires December 31, 2026.",
      expires: "December 31, 2026",
      sourceLabel: "ARTAVIA J. Patrick 70-foot flyer",
      sourceUrl: "https://artaviatx.com/wp-content/uploads/2026/06/JPH-70_Promotion-Flyer.11.1.2026.pdf",
    },
    {
      builder: "Perry Homes",
      text: "Year End Sales Event on 45-foot, 50-foot, and 55-foot lots. The ARTAVIA savings page titles the offer Up to $55,000. The linked flyer says up to $55,000 in flex cash and a 4.99% interest rate (5.898% APR) on a 7-year ARM, and the home must close by 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "ARTAVIA Perry Year End flyer",
      sourceUrl: "https://artaviatx.com/wp-content/uploads/2026/06/PH_YearEndSalesEvent_2026_Flyer_325150_HOU_Green.pdf",
    },
    {
      builder: "Ravenna Homes",
      text: "Christmas tree, family photo shoot, and a 4.75% interest rate on 70-foot lots. The ARTAVIA savings page still prints that 4.75% headline, but the flyer it links now says 4.99% (6.241% APR) on a conventional 7/6 ARM, a 10-foot Christmas tree, and a family photo shoot on select inventory homes. The contract must be written between 12/1/2026 and 12/31/2026 and must close within 30 days. The example uses a 740 credit score and 25% down.",
      expires: "Contract by 12/31/2026. Close within 30 days.",
      sourceLabel: "ARTAVIA Ravenna holiday flyer",
      sourceUrl: "https://artaviatx.com/wp-content/uploads/2026/06/Seeing-is-Believing-12.31.26.pdf",
    },
    {
      builder: "Jamestown Estate Homes",
      text: "Year End Sales Event, Adjusted Pricing, on 80-foot lots. The ARTAVIA savings page does not print a dollar amount or an end date.",
      sourceLabel: "ARTAVIA builder savings",
      sourceUrl: "https://artaviatx.com/available-homes/builder-savings/",
    },
  ],
  "grand-central-park": [
    {
      builder: "Drees Custom Homes",
      text: "Fueling the Future: qualified buyers who build a new home with Drees are eligible to receive a $2,500 Design Center credit.",
      sourceLabel: "Grand Central Park builder incentives",
      sourceUrl: "https://www.grandcentralparktx.com/builder-incentives",
    },
    {
      builder: "Drees Custom Homes",
      text: "Hometown Heroes receive $2,500 towards design options on a new home.",
      sourceLabel: "Grand Central Park builder incentives",
      sourceUrl: "https://www.grandcentralparktx.com/builder-incentives",
    },
    {
      builder: "Drees Custom Homes",
      text: "Unwrap Holiday Savings with low rates starting at 4.25% (7.348% APR) in the first year. The Grand Central Park incentives page does not print an end date.",
      sourceLabel: "Grand Central Park builder incentives",
      sourceUrl: "https://www.grandcentralparktx.com/builder-incentives",
    },
    {
      builder: "Highland Homes",
      text: "Season of Traditions Sales Event. Up to $75,000 to personalize your new home.",
      sourceLabel: "Grand Central Park builder incentives",
      sourceUrl: "https://www.grandcentralparktx.com/builder-incentives",
    },
    {
      builder: "David Weekley Homes",
      text: "Holiday Savings. Receive 7% of the base price of your new home, up to $40,000, in Flex Dollars to use your way.",
      sourceLabel: "Grand Central Park builder incentives",
      sourceUrl: "https://www.grandcentralparktx.com/builder-incentives",
    },
    {
      builder: "Perry Homes",
      text: "Year End Sales Event. Up to $55,000 for a limited time, as flex cash and a 4.99% interest rate, 5.898% APR, on a 7-year ARM. Must close by 12/31/2026.",
      expires: "12/31/2026",
      sourceLabel: "Grand Central Park builder incentives",
      sourceUrl: "https://www.grandcentralparktx.com/builder-incentives",
    },
    {
      builder: "Jamestown Estate Homes",
      text: "Year End Sales Event with adjusted pricing on move-in ready homes. The page does not print a dollar amount or an end date.",
      sourceLabel: "Grand Central Park builder incentives",
      sourceUrl: "https://www.grandcentralparktx.com/builder-incentives",
    },
  ],
  "harpers-preserve": [],
  woodforest: [
    {
      builder: "Highland Homes",
      text: "Season of Traditions Sales Event. Up to $75,000 to personalize your new home.",
      sourceLabel: "Woodforest builder incentives",
      sourceUrl: "https://www.woodforesttx.com/builder-incentives",
    },
    {
      builder: "Highland Homes",
      text: "Luxury from the ground up. Home features valued up to $25,000 plus $10,000 toward closing costs.",
      sourceLabel: "Woodforest builder incentives",
      sourceUrl: "https://www.woodforesttx.com/builder-incentives",
    },
  ],
  fairwater: [],
  "the-woodlands-hills": [],
  harmony: [],
  "woodsons-reserve": [
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate on the Woodson's Reserve page: FHA 30-year fixed with a 4.875% rate (5.950% APR). No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Woodson's Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/woodsons-reserve",
    },
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate: conventional 30-year fixed with a 3.99% (5.591% APR) first-year rate. The page shows an estimated payment example for a $600,000 sales price. No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Woodson's Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/woodsons-reserve",
    },
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate: 4.00% (6.864% APR) first-year rate on a 7/6 ARM with a 2-1 buydown. The page shows an estimated payment example for a $550,000 sales price. No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Woodson's Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/woodsons-reserve",
    },
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate: 4.00% (6.854% APR) first-year rate on a 7/6 ARM with a 2-1 buydown. The page shows an estimated payment example for a $650,000 sales price. No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Woodson's Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/woodsons-reserve",
    },
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate: 4.250% (6.789% APR) first-year rate on a conventional jumbo 30-year fixed with a 2/1 buydown. No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Woodson's Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/woodsons-reserve",
    },
    {
      builder: "Toll Brothers",
      text: "Lock Your Rate While Your Home Is Built. 5.99% (6.28% APR) with a no-cost extended rate lock, with as little as 10% down. The rate stays the same from the day you lock through closing. The offer page says it is valid for new buyers who sign an Agreement of Sale on select homes on or after 12/4/26 and close by 8/31/27. FHA and VA loans are not eligible. The example uses a $555,556 sales price, a $500,000 loan, and a 740 credit score.",
      expires: "Sign on or after 12/4/26. Close by 8/31/27.",
      sourceLabel: "Toll Brothers rate lock, Woodson's Reserve",
      sourceUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Woodson's-Reserve/event/5.99",
    },
  ],
  bridgeland: [
    {
      builder: "Coventry Homes",
      text: "National sales event through 12/31/26. The Bridgeland incentives page does not print the dollar amount.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Chesmar Homes",
      text: "A New Home for the Holidays. Close by the end of the year and enjoy no HOA fees on your home through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "DRB Homes",
      text: "Up to $30,000 on select quick move-in homes through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Highland Homes",
      text: "Season of Traditions sales event. Up to $50,000 to personalize your new home through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Highland Homes",
      text: "Season of Traditions sales event. Up to $75,000 to personalize your new home through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Highland Homes",
      text: "Luxury included from the ground up in Bridgeland Central. Home features valued up to $35,200 plus $10,000 toward closing costs through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Perry Homes",
      text: "Year End Sales Event. Up to $55,000 in flex cash and a 4.99% interest rate (5.898% APR, 7-year ARM) through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Ravenna Homes",
      text: "A Magical Christmas, On Us. A special 4.99% financing rate (6.241% APR, 7/6 ARM), plus a 10-foot Christmas tree and family photo shoot on select inventory homes through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Partners in Building",
      text: "Year End Sales Event. $30,000 Design Center incentive on to-be-built custom homes through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "David Weekley Homes",
      text: "New Employee Pricing. 7% of the base price, up to $40,000, in flex dollars through 12/31/26.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Del Webb",
      text: "Bundle Up and Save. Save up to $50,000 through 12/31/26. The page prints an asterisk and does not explain it.",
      expires: "12/31/26",
      sourceLabel: "Bridgeland builder incentives",
      sourceUrl: "https://www.bridgeland.com/homes/builder-incentives/",
    },
    {
      builder: "Century Communities",
      text: "Hometown Heroes. First responders, and buyers who show proof of current or former work as a law enforcement officer, first responder, teacher, healthcare worker, or active or retired military, receive up to $1,000 off the sales price. The Century Bridgeland page links to this Houston offer.",
      expires: "Contract on or before 12/31/2026",
      sourceLabel: "Century Communities Hometown Heroes",
      sourceUrl:
        "https://www.centurycommunities.com/promos/century-communities/texas/houston-metro/hometown-heroes-houston/",
    },
  ],
  "towne-lake": [],
  marvida: [],
  dellrose: [
    {
      builder: "Empire Homes",
      text: "For a limited time, lock in a 30-year, 4.99% fixed rate on select homes. The Dellrose promotions page does not print an end date.",
      sourceLabel: "Dellrose builder incentives",
      sourceUrl: "https://dellroseliving.com/builders/promotions/",
    },
    {
      builder: "Empire Homes",
      text: "Empire Heroes Program. Armed forces, police officers, firefighters, paramedics, teachers, and nurses receive a $1,000 discount off the base price of a new Empire home. For every home purchased, Empire will make a donation to HomeAid Houston. The Dellrose promotions page does not print an end date.",
      sourceLabel: "Dellrose builder incentives",
      sourceUrl: "https://dellroseliving.com/builders/promotions/",
    },
  ],
  sunterra: [
    {
      builder: "Starlight Homes",
      text: "Through the Starlight Advantage Program, the builder contributes a set amount toward closing costs. The Sunterra article also says Starlight offers options that may allow a purchase with little to no down payment. The page does not print the dollar amount.",
      sourceLabel: "Sunterra, Starlight Homes",
      sourceUrl: "https://sunterratx.com/starlight-makes-home-ownership-possible/",
    },
  ],
  "sunterra-lakes": [
    {
      builder: "Century Communities",
      text: "Hometown Heroes. First responders, and buyers who show proof of current or former work as a law enforcement officer, first responder, teacher, healthcare worker, or active or retired military, receive up to $1,000 off the sales price. The Sunterra Lakes page links to this Houston offer.",
      expires: "Contract on or before 12/31/2026",
      sourceLabel: "Century Communities Hometown Heroes",
      sourceUrl: "https://www.centurycommunities.com/promos/century-communities/texas/houston-metro/hometown-heroes-houston/?communityLinkID=1073745935",
    },
  ],
  "the-highlands": [
    {
      builder: "Coventry Homes",
      text: "2026 Homeowner Loyalty Program. Receive $2,500 in upgrades when you purchase your new home. No end date is printed.",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Caldwell Homes",
      text: "Contract on one of the first 10 qualifying to-be-built homes between December 1 and December 31, 2026 and save up to 12% off the purchase price, excluding lot premiums, plus a 1% lower interest rate in year one when you finance with the preferred lender.",
      expires: "December 31, 2026",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "David Weekley Homes",
      text: "Purchase a select home in the Houston area between October 19 and December 31, 2026 and receive 7% of the base price in flex dollars, up to $40,000, toward a home discount, Design Studio selections, flex options, or financing incentives of up to $20,000 with a home loan from Grace Home Lending.",
      expires: "December 31, 2026",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "David Weekley Homes",
      text: "50th anniversary offer. Save up to $25,000 in financing incentives and closing cost credits when you purchase a new home in the Houston area between August 21 and December 31, 2026 and finance with Grace Home Lending.",
      expires: "December 31, 2026",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Drees Homes",
      text: "Sign a firm purchase agreement on a select quick move-in home in the Houston area between November 23 and December 31, 2026 and close by January 31, 2027 for a 3-2-1 buydown when financing with First Equity Mortgage. Rates start at 4.25% (7.348% APR) in year one, 5.25% in year two, and 6.25% in year three, then the locked-in rate for years 4 through 30.",
      expires: "Sign by December 31, 2026. Close by January 31, 2027.",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Drees Homes",
      text: "Hometown Heroes. Active military, veterans, teachers, healthcare workers, firefighters, paramedics, and police officers receive $2,500 toward design options on a new home.",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Drees Homes",
      text: "Fueling the Future. Buyers who work in oil, gas, transportation, or manufacturing may qualify for a $2,500 design credit.",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Perry Homes",
      text: "Close on your new home by December 31, 2026, and take advantage of up to $55,000 in flex cash along with a 4.99% interest rate (5.178% APR) on a 30-year fixed-rate loan, subject to credit approval, through Parkstone Mortgage or Crestmark Mortgage.",
      expires: "December 31, 2026",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Perry Homes",
      text: "Close on your new home by December 31, 2026 and receive up to $55,000 in flex cash plus a 4.99% interest rate (5.898% APR) on a 7-year ARM, subject to credit approval.",
      expires: "December 31, 2026",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Partners in Building",
      text: "Between November 1 and December 31, 2026, receive a $30,000 Design Center incentive on to-be-built custom homes across Greater Houston, plus save on select move-in ready custom homes, with price reductions ranging from $20,000 to $50,000 and up to $200,000 off the Sienna model home. The Highlands incentives page prints the Sienna model home in this offer.",
      expires: "December 31, 2026",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Ravenna Homes",
      text: "Purchase a select inventory home between November 2 and December 31, 2026 and close within 30 days to receive a financing rate of 4.75% (5.977% APR) on a 7/6 ARM, plus a 10-foot Christmas tree and a family photo shoot.",
      expires: "Contract by December 31, 2026. Close within 30 days.",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
    {
      builder: "Ravenna Homes",
      text: "Purchase a Ravenna home between December 1 and December 31, 2026 and close within 30 days to receive a financing rate of 4.99% (6.241% APR) on a 7/6 ARM, plus a 10-foot Christmas tree and a family photo shoot.",
      expires: "Contract by December 31, 2026. Close within 30 days.",
      sourceLabel: "The Highlands builder incentives",
      sourceUrl: "https://thehighlands.com/home-builder-incentives/",
    },
  ],
  "valley-ranch": [],
  "harrington-trails": [
    {
      builder: "D.R. Horton",
      text: "A special incentive for everyday heroes, airline employees, and industrial and transportation workers. Purchase a D.R. Horton home across Houston between January 1 and December 31, 2026 and receive up to $1,000 towards closing costs or an options allowance. This text is on the Harrington Trails community page.",
      expires: "December 31, 2026",
      sourceLabel: "D.R. Horton, Harrington Trails at The Canopies",
      sourceUrl: "https://www.drhorton.com/texas/houston/new-caney/harrington-trails-at-the-canopies",
    },
    {
      builder: "D.R. Horton",
      text: "Limited time opportunity: 5.50% (6.022% APR) conventional 30-year fixed-rate mortgage on certain homes. The page says the offer is subject to terms and conditions and does not print an end date. The example uses a $315,990 sales price.",
      sourceLabel: "D.R. Horton, Harrington Trails at The Canopies",
      sourceUrl: "https://www.drhorton.com/texas/houston/new-caney/harrington-trails-at-the-canopies",
    },
  ],
  "the-canopies": [],
  "pinewood-trails": [
    {
      builder: "LGI Homes",
      text: "The Pinewood Trails community features list includes builder-paid closing costs. The page does not print the dollar amount.",
      sourceLabel: "LGI Homes, Pinewood Trails",
      sourceUrl: "https://www.lgihomes.com/texas/houston/pinewood-trails",
    },
  ],
  tavola: [],
  "massey-oaks": [
    {
      builder: "Meritage Homes",
      text: "Unwrap Your Year-End Savings. Now through December 31, payments as low as $1,747 a month with a 4.5% fixed rate (5.752% APR), plus up to $15,000 toward closing costs on eligible homes. The linked promotion details say the purchase agreement must be entered and accepted between December 16, 2026 and December 31, 2026, and the home must close within 60 days. The rate buydown and the closing cost credit require financing through MTH Mortgage and closing with Carefree Title, and the closing cost credit cannot exceed 3% of the base price. A buyer is not required to use them to buy the home. Meritage is not a lender. Natalie is a REALTOR, not a lender, and works with whatever lender the buyer chooses. The community page does not print the year on December 31.",
      expires: "December 31",
      sourceLabel: "Meritage, Massey Oaks Village",
      sourceUrl: "https://www.meritagehomes.com/state/tx/houston/massey-oaks-village",
    },
  ],
  "canterra-creek": [
    {
      builder: "LGI Homes",
      text: "The feature list includes builder-paid closing costs, no down payment required, and zero down options. The page does not print a dollar amount.",
      sourceLabel: "LGI Homes, Canterra Creek",
      sourceUrl: "https://www.lgihomes.com/texas/houston/canterra-creek",
    },
  ],
  colton: [
    {
      builder: "Coventry Homes",
      text: "Hometown Heroes. $2,000 in options for currently serving or retired U.S. military, and for currently active firefighters, nurses, teachers, doctors, EMTs, and police officers, on a new Coventry home in the Houston area. Original contract dates run from January 1, 2026 through December 31, 2026. The flyer says this cannot be combined with the Homeowner Loyalty promotion.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON Coventry Hometown Heroes flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/03/112023-COV_Hometown-Heroes-Flyer_PRINT.pdf",
    },
    {
      builder: "Coventry Homes",
      text: "2026 Homeowner Loyalty Program. $2,500 in free upgrades for a buyer who already owns a Coventry home that was purchased new, not as a resale. The flyer applies to earnest money contracts dated February 2, 2026 through December 31, 2026.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON Coventry Homeowner Loyalty flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/09/COV_Homeowner-Loyalty-Flyer-2026.pdf",
    },
    {
      builder: "David Weekley Homes",
      text: "New Employee Pricing. From October 19 through December 31, 2026, 7% of the base price in flex dollars, up to $40,000, on a select David Weekley home in the Houston area. The flyer says flex dollars can go toward a home discount, Design Studio selections, flex options, or financing incentives with Grace Home Lending.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON David Weekley employee pricing flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/10/HOU-26-005526-Employee-Pricing-promo-Holiday-Edition_Flyer.pdf",
    },
    {
      builder: "Drees Homes",
      text: "Low holiday rates starting at 4.25% (7.348% APR) in the first year on 70-foot homes. The linked flyer is a 3-2-1 buydown with First Equity Mortgage: 4.25% in year 1, 5.25% in year 2, 6.25% in year 3, and 7.25% for the remaining 27 years, each at 7.348% APR. Purchase agreements must be accepted November 23 through December 31, 2026, and the home must close by January 31, 2027. The example uses a $700,000 sales price, a 760 credit score, and 20% down. A buyer is not required to use First Equity to purchase the home, and must use First Equity to take the incentive.",
      expires: "Sign by December 31, 2026. Close by January 31, 2027.",
      sourceLabel: "COLTON Drees holiday flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/12/27-1296-101_2026_Holiday_Home_Sale_Flyers_HOU-1.pdf",
    },
    {
      builder: "Highland Homes",
      text: "On Colton 50-foot homes, up to $25,000 toward home features and up to $15,000 toward design studio options. Contract on or after October 19, 2026 and on or before December 31, 2026, and close within 12 months. Up to $10,000 more toward title, closing costs, discount points, or prepaids when the loan is from Highland HomeLoans. The COLTON incentives page titles this offer as up to $50,000 to personalize your new home, plus more savings.",
      expires: "Contract by December 31, 2026. Close within 12 months.",
      sourceLabel: "COLTON Highland 50-foot flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/10/HOU-2026-0830-Houston-Seasons-of-Traditions-Campaign_FLYER_50K_APPROVED.pdf",
    },
    {
      builder: "Highland Homes",
      text: "On Colton 60-foot homes, up to $25,000 toward design studio options and up to $25,000 toward home features. Same contract window, October 19, 2026 through December 31, 2026, and close within 12 months. Up to $25,000 more toward title, closing costs, discount points, or prepaids when the loan is from Highland HomeLoans. The COLTON incentives page titles this offer as up to $75,000 to personalize your new home, plus more savings.",
      expires: "Contract by December 31, 2026. Close within 12 months.",
      sourceLabel: "COLTON Highland 60-foot flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/10/HOU-2026-0830-Houston-Seasons-of-Traditions-Campaign_FLYER_75K_APPROVED-USE.pdf",
    },
    {
      builder: "J. Patrick Homes",
      text: "Through December 31, 2026, $20,000 when you finance and close with a J. Patrick Homes preferred lender. The flyer says the money can buy down the interest rate, go toward closing costs, or pay for an interest rate lock.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON J. Patrick financing flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/11/20K-Financing-Incentives_11.1.2026.pdf",
    },
    {
      builder: "J. Patrick Homes",
      text: "$70,000 in Design Center options when you purchase a new home to build from the ground up on 70-foot lots. The flyer says the offer expires December 31, 2026 and cannot be combined with any other offer.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON J. Patrick design center flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/11/JPH-70_Promotion-Flyer.11.1.2026.pdf",
    },
    {
      builder: "Partners in Building",
      text: "$30,000 design center incentive on to-be-built custom homes, and discounted pricing on select homes, from November 1 through December 31, 2026 in Greater Houston. The flyer lists 41655 Wendele Way in Colton at $999,950, reduced from $1,049,950.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON Partners in Building sales event flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/11/PiB_Houston_Sales_Event_Legal.pdf",
    },
    {
      builder: "Perry Homes",
      text: "Year End Sales Event. Up to $55,000 in flex cash and a 4.99% interest rate (5.898% APR) on a 7-year ARM. The flyer says the home must close by December 31, 2026.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON Perry Year End flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/12/PH_YearEndSalesEvent_2026_Flyer_325150_HOU_Green.pdf",
    },
    {
      builder: "Westin Homes",
      text: "Westin Wonderland. Up to $75,000 in incentives on select inventory homes in COLTON. The flyer says the purchase agreement must be signed by the buyer, accepted by Westin Homes, and closed by December 31, 2026. It cannot be combined with any other offer.",
      expires: "December 31, 2026",
      sourceLabel: "COLTON Westin Wonderland flyer",
      sourceUrl: "https://coltontx.com/wp-content/uploads/2026/12/Westin-Wonderland-COLT.jpg",
    },
  ],
  "cross-creek-west": [
    {
      builder: "Perry Homes",
      text: "Year End Sales Event. Up to 55K flex cash and a 4.99% interest rate for a limited time. The Cross Creek West incentives page does not print an APR or an end date.",
      sourceLabel: "Cross Creek West builder incentives",
      sourceUrl: "https://www.crosscreekwesttx.com/builder-incentives",
    },
    {
      builder: "Highland Homes",
      text: "Season of Traditions Sales Event, printed on the page as Highland Homes 60. Up to 75K to personalize your new home. The page prints an asterisk and does not explain it or print an end date.",
      sourceLabel: "Cross Creek West builder incentives",
      sourceUrl: "https://www.crosscreekwesttx.com/builder-incentives",
    },
    {
      builder: "Highland Homes",
      text: "Up to $75,000 to personalize your new home. The Cross Creek West incentives page lists this separately from the Highland Homes 60 card. The page prints an asterisk and does not explain it or print an end date.",
      sourceLabel: "Cross Creek West builder incentives",
      sourceUrl: "https://www.crosscreekwesttx.com/builder-incentives",
    },
    {
      builder: "Ravenna Homes",
      text: "Ravenna Homes 60. Seeing is Believing. Special 4.99% financing rate for a limited time. The Cross Creek West incentives page does not print an APR or an end date.",
      sourceLabel: "Cross Creek West builder incentives",
      sourceUrl: "https://www.crosscreekwesttx.com/builder-incentives",
    },
  ],
  everly: [
    {
      builder: "Perry Homes",
      text: "Year End Sales Event 2026, linked from the Perry Everly page. Purchase a select Perry Homes inventory residence in Houston. The offer is up to $55,000 toward a 7-year / 6-month ARM with an initial rate of 4.99% (5.898% APR) and flex cash. Flex cash and closing costs together are capped at 6% of the contract sales price. The home must close by 12/31/2026. The promotional rate requires financing through Crestmark Mortgage or Parkstone Mortgage. Perry Homes says it is not a lender, and a buyer is not required to use those lenders to purchase the home. The example uses a $500,000 price, 10% down, and a 780 FICO score. The page says that example rate is effective as of 10/7/2026.",
      expires: "12/31/2026",
      sourceLabel: "Perry Homes Year End Sales Event 2026",
      sourceUrl: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston",
    },
    {
      builder: "Drees Homes",
      text: "Drees publishes a page titled Special USDA Financing at Everly. It says a qualified buyer may be able to use a USDA loan with no down payment on a new home in Everly, and that the buyer should ask a First Equity Mortgage loan officer. The page does not print a rate, a dollar credit, or an end date. It says the advertised program is for borrowers who meet USDA requirements, and that First Equity Mortgage is not the USDA.",
      sourceLabel: "Drees Homes, Everly USDA financing",
      sourceUrl: "https://www.dreeshomes.com/new-homes-houston/promotions/everly-usda/",
    },
  ],
  evergreen: [
    {
      builder: "Chesmar Homes",
      text: "Ask Natalie about current incentives. The Chesmar incentives page checked December 28, 2026 still prints the 30-year fixed rate offer, but it only covered purchase agreements signed between December 16, 2026 and December 27, 2026, so that signing window has ended.",
      expires: "Sign by December 27, 2026. Close by June 30, 2027.",
      sourceLabel: "Chesmar Homes incentives",
      sourceUrl: "https://www.chesmar.com/incentives/",
    },
    {
      builder: "Highland Homes",
      text: "The Highland Homes Evergreen page shows a banner that says Up to $50K in Savings. The page does not print an end date, an APR, or which homes qualify.",
      sourceLabel: "Highland Homes, Evergreen",
      sourceUrl: "https://www.highlandhomes.com/houston/conroe/evergreen",
    },
    {
      builder: "Perry Homes",
      text: "Year End Sales Event 2026, linked from the Perry Evergreen page. Purchase a select Perry Homes inventory residence in Houston. The offer is up to $55,000 toward a 7-year / 6-month ARM with an initial rate of 4.99% (5.898% APR) and flex cash. Flex cash and closing costs together are capped at 6% of the contract sales price. The home must close by 12/31/2026. The promotional rate requires financing through Crestmark Mortgage or Parkstone Mortgage. Perry Homes says it is not a lender, and a buyer is not required to use those lenders to purchase the home. The example uses a $500,000 price, 10% down, and a 780 FICO score. The page says that example rate is effective as of 10/7/2026.",
      expires: "12/31/2026",
      sourceLabel: "Perry Homes Year End Sales Event 2026",
      sourceUrl: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston",
    },
    {
      builder: "Trilogy Evergreen",
      text: "The Trilogy Evergreen page prints a Founders Circle credit on the collections: $20,000 on the Freedom 35-foot plans, priced from $334,950; $25,000 on the 40-foot plans, priced from $374,950; and $35,000 on the 50-foot plans, priced from $434,950. The page does not print an end date.",
      sourceLabel: "Shea Homes, Trilogy Evergreen",
      sourceUrl: "https://www.sheahomes.com/new-homes/texas/houston-area/conroe/trilogy-evergreen",
    },
    {
      builder: "Trilogy Evergreen",
      text: "Trailblazer Savings. Up to $35,000 in incentives on all new homes, plus 25% off options on select quick move-in homes. The banner prints an asterisk and does not explain it or print an end date.",
      sourceLabel: "Shea Homes, Trilogy Evergreen",
      sourceUrl: "https://www.sheahomes.com/new-homes/texas/houston-area/conroe/trilogy-evergreen",
    },
  ],
  "two-step-farm": [
    {
      builder: "Perry Homes",
      text: "Year End Sales Event 2026, linked from the Perry Two Step Farm page. Purchase a select Perry Homes inventory residence in Houston. The offer is up to $55,000 toward a 7-year / 6-month ARM with an initial rate of 4.99% (5.898% APR) and flex cash. Flex cash and closing costs together are capped at 6% of the contract sales price. The home must close by 12/31/2026. The promotional rate requires financing through Crestmark Mortgage or Parkstone Mortgage. Perry Homes says it is not a lender, and a buyer is not required to use those lenders to purchase the home. The example uses a $500,000 price, 10% down, and a 780 FICO score. The page says that example rate is effective as of 10/7/2026.",
      expires: "12/31/2026",
      sourceLabel: "Perry Homes Year End Sales Event 2026",
      sourceUrl: "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston",
    },
  ],
  "stewarts-ranch": [
    {
      builder: "Meritage Homes",
      text: "Unwrap Your Year-End Savings. Now through December 31, payments as low as $1,747 a month with a 4.5% fixed rate (5.752% APR), plus up to $15,000 toward closing costs on eligible homes. The linked promotion details say the purchase agreement must be entered and accepted between December 16, 2026 and December 31, 2026, and the home must close within 60 days. The rate buydown and the closing cost credit require financing through MTH Mortgage and closing with Carefree Title, and the closing cost credit cannot exceed 3% of the base price. A buyer is not required to use them to buy the home. Meritage is not a lender. Natalie is a REALTOR, not a lender, and works with whatever lender the buyer chooses. The community page does not print the year on December 31.",
      expires: "December 31",
      sourceLabel: "Meritage Homes, Stewart's Ranch",
      sourceUrl: "https://www.meritagehomes.com/state/tx/houston/stewarts-ranch",
    },
  ],
  tamarron: [
    {
      builder: "D.R. Horton",
      text: "A special incentive for everyday heroes, airline employees, and industrial and transportation workers. Purchase a D.R. Horton home across Houston between January 1 and December 31, 2026 and receive up to $1,000 towards closing costs or an options allowance. This text is on the Tamarron community page.",
      expires: "December 31, 2026",
      sourceLabel: "D.R. Horton, Tamarron",
      sourceUrl: "https://www.drhorton.com/texas/houston/fulshear/tamarron",
    },
    {
      builder: "D.R. Horton",
      text: "Limited time opportunity: Special Interest Rate of 4.99% (6.031% APR) on an FHA 30-year fixed-rate mortgage on certain D.R. Horton homes. The page says the rate is also available for VA and USDA loan programs. The buyer must contract on or after 12/10/26 and close by 2/26/27. To receive this offer, the borrower is required to pay a 3.500% discount point, which may be paid with a seller financing incentive. The example uses a $313,965 sales price, a $308,278 loan amount, and 3.5% down. Financing is through DHI Mortgage, a D.R. Horton affiliate. Natalie is a REALTOR, not a lender, and works with whatever lender the buyer chooses.",
      expires: "Contract on or after 12/10/26. Close by 2/26/27.",
      sourceLabel: "D.R. Horton, Tamarron",
      sourceUrl: "https://www.drhorton.com/texas/houston/fulshear/tamarron",
    },
  ],
  balmoral: [
    {
      builder: "Chesmar Homes",
      text: "Ask Natalie about current incentives. The Chesmar incentives page checked December 28, 2026 still prints the 30-year fixed rate offer, but it only covered purchase agreements signed between December 16, 2026 and December 27, 2026, so that signing window has ended.",
      expires: "Sign by December 27, 2026. Close by June 30, 2027.",
      sourceLabel: "Chesmar Homes incentives",
      sourceUrl: "https://www.chesmar.com/incentives/",
    },
  ],
  sienna: [
    {
      builder: "J. Patrick Homes",
      text: "Receive $20,000 in financing incentives when you work with a J. Patrick Homes preferred lender. Use it to buy down the interest rate, toward closing costs, or to pay for an interest rate lock. The Sienna incentives page prints an asterisk and does not print an end date.",
      sourceLabel: "Sienna builder incentives",
      sourceUrl: "https://www.siennatx.com/builder-incentives",
    },
    {
      builder: "J. Patrick Homes",
      text: "J. Patrick Homes 70. Purchase a new home to build from the ground up and receive $70,000 in Design Center options. The page prints an asterisk and does not print an end date.",
      sourceLabel: "Sienna builder incentives",
      sourceUrl: "https://www.siennatx.com/builder-incentives",
    },
    {
      builder: "J. Patrick Homes",
      text: "J. Patrick Homes 90. Purchase a new home to build from the ground up and receive $90,000 in Design Center options. The page prints an asterisk and does not print an end date.",
      sourceLabel: "Sienna builder incentives",
      sourceUrl: "https://www.siennatx.com/builder-incentives",
    },
    {
      builder: "Partners in Building",
      text: "Year End Sales Event. Save on select custom homes with a $30,000 Design Center incentive on to-be-built homes only, and discounted pricing on select available homes. The page prints an asterisk and does not print an end date.",
      sourceLabel: "Sienna builder incentives",
      sourceUrl: "https://www.siennatx.com/builder-incentives",
    },
  ],
  "harvest-green": [
    {
      builder: "Perry Homes",
      text: "Year End Sales Event. Up to $55,000 for a limited time, as flex cash and a 4.99% interest rate (5.898% APR). The Harvest Green incentives page does not print an ARM term or an end date.",
      sourceLabel: "Harvest Green builder incentives",
      sourceUrl: "https://www.harvestgreentexas.com/builderincentives",
    },
    {
      builder: "Partners in Building",
      text: "Year End Sales Event on 90-foot homes. $30,000 Design Center incentive on to-be-built custom homes through the end of the year. The page does not print the year.",
      sourceLabel: "Harvest Green builder incentives",
      sourceUrl: "https://www.harvestgreentexas.com/builderincentives",
    },
  ],
  "jordan-ranch": [
    {
      builder: "Chesmar Homes",
      text: "Imagine Happier Bonus. Personalize a new home with fixtures, finishes, and other features. The linked flyer says the buyer can choose items worth up to 15 points, and Chesmar will include or upgrade them at no additional cost at any Houston-area community. Purchase agreements must be accepted between August 14, 2026 and December 31, 2026. The flyer does not print a dollar amount.",
      expires: "December 31, 2026",
      sourceLabel: "Jordan Ranch Chesmar Imagine Happier flyer",
      sourceUrl:
        "https://www.jordanranchtexas.com/wp-content/uploads/2024/07/Incentive-332-CHESMAR-Imagine-Happier-Bonus-flyer-AugDec2026.pdf",
    },
  ],
  "oakhill-reserve": [
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate on the Oakhill Reserve page: FHA 30-year fixed with a 4.875% rate (5.950% APR). The page lists this line twice. No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Oakhill Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/oakhill-reserve",
    },
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate: conventional 30-year fixed with a 3.99% (5.825% APR) first-year rate. The page shows an estimated payment example for a $500,000 sales price. No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Oakhill Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/oakhill-reserve",
    },
    {
      builder: "Tri Pointe Homes",
      text: "Special Rate: conventional 30-year fixed with a 3.99% (5.591% APR) first-year rate. The page shows an estimated payment example for a $600,000 sales price. No end date is printed.",
      sourceLabel: "Tri Pointe Homes, Oakhill Reserve",
      sourceUrl: "https://www.tripointehomes.com/tx/houston/oakhill-reserve",
    },
    {
      builder: "Toll Brothers",
      text: "Lock Your Rate While Your Home Is Built. 5.99% (6.28% APR) with a no-cost extended rate lock, with as little as 10% down. The rate stays the same from the day you lock through closing. The offer page says it is valid for new buyers who sign an Agreement of Sale on select homes on or after 12/4/26 and close by 8/31/27. FHA and VA loans are not eligible. The example uses a $555,556 sales price, a $500,000 loan, and a 740 credit score.",
      expires: "Sign on or after 12/4/26. Close by 8/31/27.",
      sourceLabel: "Toll Brothers rate lock, Oakhill Reserve",
      sourceUrl: "https://www.tollbrothers.com/luxury-homes-for-sale/Texas/Toll-Brothers-at-Oakhill-Reserve/event/5.99",
    },
  ],
  "briscoe-falls": [
    {
      builder: "KB Home",
      text: "The Briscoe Falls page links to a special rate of 4.99% (5.781% APR) on a 5/1 FHA ARM through KBHS Home Loans. The page says qualified buyers lock the rate when they sign a purchase agreement by 12/31/2026. The page says advertised rates and APR are effective as of November 30, 2026. A later paragraph says the rate buydown contribution is valid only for buyers who sign a purchase agreement by 11/30/26 and finance with KBHS. The example uses a $471,797 loan amount. That example is not a Briscoe Falls price. A buyer is not required to use KBHS Home Loans.",
      expires: "12/31/2026",
      sourceLabel: "KB Home special low rate",
      sourceUrl: "https://www.kbhome.com/special-low-rate",
    },
  ],
  "enclave-at-newport": [
    {
      builder: "Davidson Homes",
      text: "Merry and Made For You. New special rates as low as 3.99% (4.342% APR) on select quick move-in homes. The Enclave at Newport page says terms and conditions apply and does not print an end date or a dollar amount.",
      sourceLabel: "Davidson Homes, Enclave at Newport",
      sourceUrl: "https://www.davidsonhomes.com/states/texas/houston-market-area/crosby/enclave-at-newport/",
    },
  ],
  "river-ranch-trails": [
    {
      builder: "Coventry Homes",
      text: "Interest rates starting at 2.99% (5.959% APR) when financing through Jet HomeLoans. The River Ranch Trails page points to the Coventry sales event page, which describes limited-time Black Friday savings on select quick move-in homes and does not restate the rate.",
      sourceLabel: "Coventry Homes, River Ranch Trails",
      sourceUrl: "https://www.coventryhomes.com/new-homes/tx/dayton/river-ranch-trails/",
    },
  ],
  "grand-oaks": [
    {
      builder: "Century Communities",
      text: "Hometown Heroes. First responders, and buyers who show proof of current or former work as a law enforcement officer, first responder, teacher, healthcare worker, or active or retired military, receive up to $1,000 off the sales price. The Grand Oaks page shows this Houston offer.",
      expires: "Contract on or before 12/31/2026",
      sourceLabel: "Century Communities Hometown Heroes",
      sourceUrl:
        "https://www.centurycommunities.com/promos/century-communities/texas/houston-metro/hometown-heroes-houston/",
    },
  ],
  cielo: [
    {
      builder: "Brohn Homes",
      text: "On select homes, an interest rate of 4.99% with a rate buydown, or the seller may contribute up to 6% in flex cash, and up to $10,000 in closing costs, for contracts closed and funded by December 31, 2026. The offer says the buyer must use the preferred lender and title company. The example uses a $250,000 purchase price and prints 4.99% (6.643% APR) for the first 60 payments. Brohn also says a free pre-selected washer, dryer, and refrigerator on select move-in ready homes closed and funded by December 31, 2026. The offers are printed for select Houston division homes.",
      expires: "December 31, 2026",
      sourceLabel: "Brohn Homes Houston incentive",
      sourceUrl: "https://brohnhomes.com/houston-incentive/",
    },
    {
      builder: "First America Homes",
      text: "Ask Natalie about current incentives. The First America Homes Houston promotion page checked December 28, 2026 still says More Choices. More Home. and extended through December 24, for contracts signed between December 1 and December 24, 2026, so that contract window has ended.",
      expires: "December 24, 2026",
      sourceLabel: "First America Homes Houston promotion",
      sourceUrl: "https://www.firstamericahomes.com/hou-promotion/",
    },
    {
      builder: "DRB Homes",
      text: "Celebrate the Season with up to $30,000 in DRB Flex Cash on your new home, on select quick move-in homes. This is the Houston division page. It is not written as a Cielo-only offer, and it does not print an end date.",
      sourceLabel: "DRB Homes Houston Flex Cash",
      sourceUrl: "https://www.drbhomes.com/promo/texas/houston/houston-joy-of-owning-new-2026",
    },
  ],
  "madeley-creek-preserve": [
    {
      builder: "D.R. Horton",
      text: "Special Interest Rate Offer: 5.50% (6.022% APR) on a conventional 30-year fixed with 5% down. Available on certain D.R. Horton homes in select communities in Texas. The buyer must contract on or after September 21, 2026 and close by December 31, 2026. Financing is through DHI Mortgage.",
      expires: "December 31, 2026",
      sourceLabel: "D.R. Horton, Madeley Creek",
      sourceUrl: "https://www.drhorton.com/texas/houston/conroe/madely-creek",
    },
  ],
  "hills-of-westlake": [
    {
      builder: "D.R. Horton",
      text: "Special Interest Rate Offer: 5.50% (6.022% APR) on a conventional 30-year fixed with 5% down. Available on certain D.R. Horton homes in select communities in Texas. The buyer must contract on or after September 21, 2026 and close by December 31, 2026. Financing is through DHI Mortgage. The Hills of Westlake page also says Final Opportunities, with 0 homes for sale.",
      expires: "December 31, 2026",
      sourceLabel: "D.R. Horton, Hills of Westlake",
      sourceUrl: "https://www.drhorton.com/texas/houston/conroe/hills-of-westlake",
    },
    {
      builder: "D.R. Horton",
      text: "Main Street Stars: purchase a D.R. Horton home across Houston between January 1 and December 31, 2026 and receive up to $1,000 toward closing costs or an options allowance. The offer is for everyday heroes, including firefighters, law enforcement, military, and educators, plus airline employees and industrial and transportation workers.",
      expires: "December 31, 2026",
      sourceLabel: "D.R. Horton, Hills of Westlake",
      sourceUrl: "https://www.drhorton.com/texas/houston/conroe/hills-of-westlake",
    },
  ],
  silverthorne: [
    {
      builder: "D.R. Horton",
      text: "Limited Time Opportunity: a 5.50% rate (6.022% APR) on a conventional 30-year fixed with 5% down, available on certain homes. Available on certain D.R. Horton homes in select communities in Texas. The buyer must contract on or after September 21, 2026 and close by December 31, 2026. Financing is through DHI Mortgage.",
      expires: "December 31, 2026",
      sourceLabel: "D.R. Horton, Silverthorne",
      sourceUrl: "https://www.drhorton.com/texas/houston/conroe/silverthorne",
    },
    {
      builder: "D.R. Horton",
      text: "Main Street Stars: purchase a D.R. Horton home across Houston between January 1 and December 31, 2026 and receive up to $1,000 toward closing costs or an options allowance. The offer is for everyday heroes, including firefighters, law enforcement, military, and educators, plus airline employees and industrial and transportation workers.",
      expires: "December 31, 2026",
      sourceLabel: "D.R. Horton, Silverthorne",
      sourceUrl: "https://www.drhorton.com/texas/houston/conroe/silverthorne",
    },
  ],
  stonebrooke: [
    {
      builder: "Starlight Homes",
      text: "3/2/1 buydown on the Stonebrooke page. The program is a 3% decrease on the interest rate for year one, a 2% decrease for year two, and a 1% decrease for year three. Year one is 2.99%. Year two is 3.99%. Year three is 4.99%. Beginning in year four, the fixed rate of 5.99% applies. The example is a 30-year fixed FHA loan at 5.99% (6.677% APR), with 3.5% down and a 620 credit score. It is only available in Starlight Homes Houston communities for contracts written between December 1, 2026 and December 31, 2026, on certain available homes. The home must close on or before January 31, 2027. It requires the Starlight Homes Advantage program.",
      expires: "Contract by December 31, 2026. Close by January 31, 2027.",
      sourceLabel: "Starlight Homes, Stonebrooke",
      sourceUrl: "https://www.starlighthomes.com/houston/stonebrooke",
    },
  ],
  "pine-rock-south": [],
  briarley: [],
  candela: [perryYearEndPromo()],
  "candela-south": [perryYearEndPromo()],
  "austin-point": [perryYearEndPromo()],
  brookewater: [perryYearEndPromo()],
  valencia: [perryYearEndPromo()],
  legacy: [perryYearEndPromo()],
  "the-george": [
    perryYearEndPromo(),
    {
      builder: "Chesmar Homes",
      text: "Imagine Happier Bonus: select features and finishes included at no charge. The George builder incentives page lists this offer. Confirm terms with the builder.",
      sourceLabel: "The George builder incentives",
      sourceUrl: "https://lifeatthegeorge.com/builder-incentives",
    },
    {
      builder: "Highland Homes",
      text: "Highland Homes 60-foot to-be-built offer: $50,000 toward design options, plus up to $25,000 toward upgrades and $10,000 toward closing costs. The George builder incentives page lists this offer. Confirm terms with the builder.",
      sourceLabel: "The George builder incentives",
      sourceUrl: "https://lifeatthegeorge.com/builder-incentives",
    },
    {
      builder: "J. Patrick Homes",
      text: "J. Patrick Homes 60-foot: $60,000 in Design Center options on a to-be-built home, and up to $20,000 financing incentive with a J. Patrick Homes preferred lender. The George builder incentives page lists this offer. Confirm terms with the builder. Natalie is a REALTOR, not a lender, and works with whatever lender the buyer chooses.",
      sourceLabel: "The George builder incentives",
      sourceUrl: "https://lifeatthegeorge.com/builder-incentives",
    },
    {
      builder: "David Weekley Homes",
      text: "David Weekley Homes 50-foot: a starting payment rate as low as 2.99% for the first year. The George builder incentives page lists this offer. A rate offer can require that builder's lender. Confirm terms with the builder. Natalie is a REALTOR, not a lender, and works with whatever lender the buyer chooses.",
      sourceLabel: "The George builder incentives",
      sourceUrl: "https://lifeatthegeorge.com/builder-incentives",
    },
    {
      builder: "Westin Homes",
      text: "Westin Homes 50-foot: up to $75,000 in incentives on select inventory homes at The George. The incentives page does not print an end date.",
      sourceLabel: "The George builder incentives",
      sourceUrl: "https://lifeatthegeorge.com/builder-incentives",
    },
    {
      builder: "Newmark Homes",
      text: "Newmark Homes 40. Purchase a to-be-built Wildflower Series home in December and receive a 4.59% fixed rate and up to $25,000 in flex spending. The page prints an asterisk and does not print an APR or the year.",
      sourceLabel: "The George builder incentives",
      sourceUrl: "https://lifeatthegeorge.com/builder-incentives",
    },
    {
      builder: "Newmark Homes",
      text: "Newmark Homes 40. Hometown Heroes. Receive $5,000 toward the purchase of a Newmark home. The page does not print an end date.",
      sourceLabel: "The George builder incentives",
      sourceUrl: "https://lifeatthegeorge.com/builder-incentives",
    },
  ],
  "blue-creek-trails": [
    {
      builder: "Pulte Homes",
      text: "Up to $70,000 credit on agreements accepted 12/1/26 to 12/31/26. The credit may be applied toward closing costs and prepaids or the standard cost of selected options, excluding lot premiums. It is not valid with other promotions.",
      expires: "12/31/26",
      sourceLabel: "Pulte Homes Blue Creek Trails",
      sourceUrl: "https://www.pulte.com/homes/texas/houston/richmond/blue-creek-trails-211528",
    },
    {
      builder: "Taylor Morrison",
      text: "Lower your rate for the first 7 years. A conventional 7/6 ARM starting at 3.875% (5.218% APR) when using Taylor Morrison Home Funding. The disclaimer says the rate is valid on new home contracts entered from 11/23/2026 through 12/31/2026 on select Houston area quick move-in homes that close on or before 01/15/2027. The example uses a $500,000 purchase price, a $400,000 loan, 20% down, and a 780 credit score. The banner is on the Blue Creek Trails pages and is written for select Houston area homes, not as a Blue Creek only offer.",
      expires: "Contract by 12/31/2026. Close by 01/15/2027.",
      sourceLabel: "Taylor Morrison Blue Creek Trails 50s",
      sourceUrl: "https://www.taylormorrison.com/tx/houston/richmond/blue-creek-trails-50s",
    },
  ],
  midline: [
    perryYearEndPromo(),
    {
      builder: "Toll Brothers",
      text: "Toll Brothers Year-End Savings Event, December 5, 2026 to January 3, 2027. The deposit and the agreement of sale must both fall in that window. Up to $60,000 flex credit plus $15,000 in closing costs with Toll Brothers Mortgage Company on select homes, and an extended rate lock at 5.99% (6.28% APR) with a no-cost extended rate lock. The best credits require Toll Brothers Mortgage Company. Buyers are not required to use Toll Brothers Mortgage to buy the home. Natalie is a REALTOR, not a lender, and works with whatever lender the buyer chooses. Terms and restrictions apply. Confirm with Toll.",
      expires: "January 3, 2027",
      sourceLabel: "Toll Brothers Year-End Savings",
      sourceUrl: "https://www.tollbrothers.com/year-end-savings",
    },
  ],
};

for (const [slug, promos] of Object.entries(dec10PromoAdditions)) {
  builderPromotions[slug] = [...(builderPromotions[slug] ?? []), ...promos];
}

export function promosForCommunity(slug: string) {
  return builderPromotions[slug] ?? [];
}

function namesMatch(builderName: string, promoBuilder: string) {
  const a = builderName.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const b = promoBuilder.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  if (!a || !b) return false;
  return a.includes(b) || b.includes(a);
}

export function promosForBuilder(communitySlug: string, builderName: string) {
  return promosForCommunity(communitySlug).filter((promo) => namesMatch(builderName, promo.builder));
}

/** Offers whose builder name does not match a card, such as a developer incentive. */
export function unmatchedPromos(communitySlug: string, builderNames: string[]) {
  const matched = new Set(builderNames.flatMap((name) => promosForBuilder(communitySlug, name)));
  return promosForCommunity(communitySlug).filter((promo) => !matched.has(promo));
}
