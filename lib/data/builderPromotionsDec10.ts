import type { BuilderPromo } from "@/lib/data/builderPromotions";

const tollUrl = "https://www.tollbrothers.com/year-end-savings";
const perryUrl = "https://www.perryhomes.com/promotion/year-end-sales-event-2026/houston";
const kresstonUrl = "https://kresston.com/builder-incentives";

const tollDisclosure =
  "Offers vary by home and can change. The best credits require Toll Brothers Mortgage Company. Natalie is a REALTOR, not a lender, and she works with whatever lender the buyer chooses.";

const perryDisclosure =
  "The total incentive is capped at 6% of the contract price, so a lower price may not reach $55,000. The home must close by December 31, 2026, and it must be a principal residence. To get the promotion the buyer must use Crestmark Mortgage Company, LTD or Parkstone Mortgage, LLC, which are Perry affiliates. Buyers are not required to use them to buy the home. Perry is not a lender. Natalie is a REALTOR, not a lender, and she works with whatever lender the buyer chooses. Perry says the offer flyer must be presented on the first model-home visit.";

function tollPromo(specific: string): BuilderPromo {
  return {
    builder: "Toll Brothers",
    text: `Year-End Savings Event, checked December 10, 2026. The deposit and the agreement of sale must both fall between December 5, 2026 and January 3, 2027. ${specific} ${tollDisclosure}`,
    expires: "Deposit window January 3, 2027",
    sourceLabel: "Toll Brothers Year-End Savings",
    sourceUrl: tollUrl,
  };
}

function perryPromo(specific = "On select inventory homes, up to $55,000 in flex cash and a 4.99% (5.898% APR) 30-year 7/6 ARM. Perry says the initial rate is fixed for 84 months, the rates are effective October 7, 2026, and the rate is a buydown by points."): BuilderPromo {
  return {
    builder: "Perry Homes",
    text: `Year End Sales Event, checked December 10, 2026. ${specific} ${perryDisclosure}`,
    expires: "Close by December 31, 2026",
    sourceLabel: "Perry Homes Year End Sales Event 2026, Houston",
    sourceUrl: perryUrl,
  };
}

function kresstonPromo(builder: string, text: string, expires?: string): BuilderPromo {
  return {
    builder,
    text: `${text} Offers vary by home and can change. Some builder offers require that builder's affiliated lender. Natalie is a REALTOR, not a lender, and she works with whatever lender the buyer chooses.`,
    expires,
    sourceLabel: "Kresston builder incentives",
    sourceUrl: kresstonUrl,
  };
}

/** Promotions to append. New communities replace an empty list. Existing communities gain these cards. */
export const dec10PromoAdditions: Record<string, BuilderPromo[]> = {
  "woodsons-reserve": [
    tollPromo("Woodson's Reserve: $50,000 to $100,000 in flex credit, varying by home."),
  ],
  "oakhill-reserve": [
    tollPromo("Oakhill Reserve: $50,000, and $60,000 plus $10,000 in closing costs, varying by home."),
  ],
  elyson: [
    tollPromo("Elyson: $40,000, $80,000, or $120,000, varying by home."),
    perryPromo(),
  ],
  sienna: [
    tollPromo(
      "Sienna, checked December 28, 2026: $50,000 to $150,000 in flex credit, varying by home, with an included appliance package and blinds on some homes and closing costs on others. Toll lists up to $150,000 flex credit plus $20,000 in closing costs on the Signature Collection. Regency at Sienna, the 55+ section: up to $60,000 to $100,000 plus 2 years of HOA dues.",
    ),
    perryPromo(),
  ],
  audubon: [
    tollPromo("Audubon: up to $150,000 in flex credit plus $20,000 in closing costs on the homes Toll included in the event."),
    perryPromo(),
  ],
  briarley: [perryPromo()],
  riceland: [perryPromo()],
  kresston: [
    perryPromo(
      "kresston.com also titles the Perry offer Year End Sales Event: up to $55,000 flex cash plus a 4.99% interest rate, 5.898% APR, on a 7-year ARM, and says the home must close by December 31, 2026.",
    ),
    tollPromo(
      "Kresston 80-foot by 140-foot homes: up to $150,000 flex credit plus $20,000 in closing costs. Kresston 70-foot by 140-foot homes: up to $80,000 flex credit plus $15,000 in closing costs. kresston.com/builder-incentives lists the same Toll figures.",
    ),
    kresstonPromo(
      "David Weekley Homes",
      "7% of the base price, up to $40,000, in Flex Dollars.",
    ),
    kresstonPromo("Highland Homes", "On 55-foot homesites, up to $75,000 to personalize. On 40-foot homesites, up to $50,000."),
    kresstonPromo("Huntington Homes", "Up to $75,000 to personalize."),
    kresstonPromo(
      "J. Patrick Homes",
      "On 80-foot homesites, $20,000 financing incentive plus $80,000 in Design Center options.",
    ),
    kresstonPromo(
      "Chesmar Homes",
      "Chesmar Loves Everyday Heroes. The Kresston incentives page says Teachers and Educational receive up to $1,500 off upgrades and options. A separate card offers an Imagine Happier Bonus to personalize with fixtures, finishes, and other features. The page does not print a dollar amount for that bonus.",
    ),
    kresstonPromo(
      "Westin Homes",
      "Westin Wonderland. Up to $75,000 in incentives on select inventory homes. Must close by 12/31/26.",
      "12/31/26",
    ),
  ],
  wildtree: [
    tollPromo("Wildtree: up to $75,000 plus $10,000 in closing costs."),
    perryPromo(
      "The community incentives page said no current incentives were available. Perry's own Houston Year End Sales Event is the offer used here.",
    ),
  ],
  woodhavyn: [
    tollPromo("Woodhavyn: up to $70,000 flex credit plus $10,000 in closing costs, checked December 28, 2026."),
    perryPromo("The community incentives page did not list a separate Perry offer. Perry's Houston Year End Sales Event is the offer used here."),
  ],
  "dunham-pointe": [tollPromo("Dunham Pointe: $80,000 plus $10,000, and $120,000 plus $20,000, varying by home.")],
  "pecan-ridge": [tollPromo("Pecan Ridge: $70,000 and $80,000, varying by home.")],
  "regency-at-chambers-creek": [tollPromo("Regency at Chambers Creek: $50,000 and $70,000, varying by home.")],
  evergrove: [tollPromo("Evergrove: $50,000 to $100,000, varying by home.")],
  revera: [tollPromo("Revera: $70,000."), perryPromo()],
  "stonecreek-estates": [
    tollPromo("StoneCreek: included appliances plus up to $30,000 toward closing costs."),
    perryPromo(),
  ],
  escondido: [perryPromo()],
  "walden-creek": [perryPromo()],
  jubilee: [perryPromo()],
  "the-grand-prairie": [perryPromo()],
  "fulshear-lakes": [perryPromo()],
  grange: [perryPromo()],
  "legacy-prairie-at-katy-court": [perryPromo()],
};

export const dec10LastChecked: Record<string, string> = {
  kresston: "December 10, 2026",
  wildtree: "December 10, 2026",
  woodhavyn: "December 10, 2026",
  escondido: "December 10, 2026",
  "dunham-pointe": "December 10, 2026",
  "pecan-ridge": "December 10, 2026",
  "regency-at-chambers-creek": "December 10, 2026",
  evergrove: "December 10, 2026",
  revera: "December 10, 2026",
  "stonecreek-estates": "December 10, 2026",
  "walden-creek": "December 10, 2026",
  jubilee: "December 10, 2026",
  "the-grand-prairie": "December 10, 2026",
  "fulshear-lakes": "December 10, 2026",
  grange: "December 10, 2026",
  "legacy-prairie-at-katy-court": "December 10, 2026",
  "woodsons-reserve": "December 10, 2026",
  "oakhill-reserve": "December 10, 2026",
  elyson: "December 10, 2026",
  sienna: "December 10, 2026",
  audubon: "December 10, 2026",
  briarley: "December 10, 2026",
  riceland: "December 10, 2026",
  pomona: "December 10, 2026",
  tavola: "December 10, 2026",
  "cross-creek-west": "December 10, 2026",
};
