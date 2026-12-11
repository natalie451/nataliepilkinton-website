import type { AcademyGuide } from "@/lib/content/academy/types";

const published = "2026-12-11";

export const houstonDscrGuide: AcademyGuide = {
  path: "/investors/dscr-loans-houston",
  metaTitle: "DSCR Loan Houston: Taxes, Insurance and PITIA Guide",
  metaDescription:
    "Houston and North Houston DSCR guide: non-homestead taxes, MUD districts, flood and wind insurance, and HOA checks. Natalie is a REALTOR, not a lender.",
  h1: "DSCR Loans in Houston and North Houston",
  subheading: "How local taxes, insurance, and rental rules change the ratio",
  breadcrumbs: [
    { name: "Investors", path: "/investors" },
    { name: "DSCR Loans", path: "/investors/dscr-loans-texas" },
    { name: "Houston", path: "/investors/dscr-loans-houston" },
  ],
  datePublished: published,
  shortAnswer: [
    "A Houston DSCR loan still uses the same ratio as anywhere else: monthly rent divided by monthly PITIA. What changes in Houston and North Houston is the size of the tax and insurance lines inside that payment.",
    "Natalie Pilkinton is a REALTOR, not a lender. She does not quote rates or approve loans. You are free to work with whatever lender you choose. Compare DSCR lenders and investor-friendly pros on her vendor list. Paid placements are labeled Sponsored.",
  ],
  sections: [
    {
      heading: "Compare DSCR lenders and investor-friendly pros",
      paragraphs: [
        "Start with the vendor list if you want names to call. This page explains the Houston costs that move the ratio. It is not a lender ranking and not a rate sheet.",
      ],
      widget: "vendor-directory",
    },
    {
      heading: "Texas non-homestead property taxes",
      paragraphs: [
        "A homestead exemption is for a principal residence. It does not stay with the house when an investor buys it as a rental. The seller's tax bill can be lower than the bill you will pay, because their exemptions do not transfer to you.",
        "Before you put a tax number into a DSCR conversation, read the county appraisal district account and the tax certificate. Use the taxes an investor would actually escrow, not last year's owner-occupant bill. The statewide formula and the typical lender checklist are on the [DSCR loan Texas guide](/investors/dscr-loans-texas).",
      ],
    },
    {
      heading: "MUD districts in Houston suburbs",
      paragraphs: [
        "Many master-planned communities around Houston use a municipal utility district. A MUD can levy its own property tax on top of county, school, and city taxes. That extra line is part of annual taxes, so it is part of PITIA.",
        "The tax certificate shows whether a MUD or another special district is on the property. Two houses at the same price can produce different DSCR results when one sits in a MUD and the other does not. Confirm the district before you write an offer. This is true in Houston and in North Houston suburbs, including areas Natalie serves such as Spring, Tomball, Cypress, Humble, and Conroe.",
      ],
    },
    {
      heading: "Flood and windstorm insurance inside PITIA",
      paragraphs: [
        "Insurance is not a side cost on a DSCR loan. If you carry it, or if the lender requires it, the premium is inside the monthly payment the ratio uses.",
        "Ask for a quote on the specific property. If the home needs flood insurance, or windstorm coverage, put that premium in the insurance line before you decide the rent covers the payment. A quote from a different house, or a guess, will not tell you the ratio.",
        "Natalie does not quote insurance premiums. An insurance broker on the vendor list can. Paid placements there are labeled Sponsored.",
      ],
    },
    {
      heading: "HOA and deed restriction checks",
      paragraphs: [
        "Some Houston-area HOAs and deed restrictions limit long-term rentals, cap the number of rentals, or ban short-term stays. A restriction that blocks the rent you counted on changes the DSCR, because the income is no longer available.",
        "Read the restrictions, the resale certificate, and any leasing rules before you rely on a rent number. Do this for a house inside the City of Houston and for a house in a suburb with a property owners association.",
      ],
    },
    {
      heading: "Short-term rentals inside Houston city limits",
      paragraphs: [
        "The City of Houston's short-term rental ordinance took effect January 1, 2026. Inside Houston city limits, a dwelling rented for less than 30 consecutive days needs a city certificate of registration. Confirm the current rules before you count short-term income.",
        "The ordinance applies inside Houston city limits. A property in another city, or in an unincorporated area, follows that jurisdiction. Spring, Tomball, Cypress, Humble, and Conroe are not a substitute for checking the city or county that actually governs the lot.",
        "Lenders also differ on whether they will use short-term rental income, and on how much history they want. Ask the lender. This page does not promise that a lender will count it.",
      ],
    },
    {
      heading: "A Houston example with hypothetical assumptions",
      paragraphs: [
        "The numbers below are a teaching example. They are not a Houston rent survey, a tax rate, or a rate quote. Use them to see how taxes and insurance sit inside PITIA, then replace every line with the property you are underwriting.",
      ],
      widget: "dscr-example",
    },
    {
      heading: "Estimate the ratio with your own rate",
      paragraphs: [
        "Enter your own estimated interest rate. Natalie does not quote rates. For the email option, use the [DSCR calculator](/investors/dscr-calculator).",
      ],
      widget: "dscr-calculator",
    },
    {
      heading: "What Natalie can do, and what she cannot",
      paragraphs: [
        "On a specific address, Natalie can pull rent comps and walk the DSCR math with you as your REALTOR. She cannot approve a loan, quote a rate, or tell you that a lender will say yes.",
        "Questions to ask each lender, without a ranking, are on the [Texas DSCR lender checklist](/investors/dscr-lenders-texas).",
      ],
    },
    {
      heading: "For DSCR lenders and investor-friendly vendors",
      widget: "vendor-sponsor",
    },
  ],
  faqs: [
    {
      question: "Do Houston rental properties get a homestead exemption?",
      answer:
        "A homestead exemption is for a principal residence. An investor buying a rental generally does not keep the seller's homestead exemption. Confirm the exemptions on the appraisal district account before you use a tax bill in a DSCR calculation.",
    },
    {
      question: "What is a MUD, and why does it change DSCR?",
      answer:
        "A municipal utility district can add its own property tax. That tax is part of PITIA, so it lowers the ratio if the rent stays the same. The tax certificate shows whether a MUD is on the property.",
    },
    {
      question: "How do flood and windstorm insurance affect a Houston DSCR loan?",
      answer:
        "If the premium is part of the payment, it is part of PITIA. A higher insurance bill means you need more rent to reach the same ratio. Get a quote on the property. This page does not quote premiums.",
    },
    {
      question: "Do I have to register a short-term rental in Houston?",
      answer:
        "Inside Houston city limits, the city's short-term rental ordinance took effect January 1, 2026. A stay under 30 consecutive days requires a certificate of registration. Other cities and unincorporated areas have their own rules. Lenders also decide whether they will use that income.",
    },
    {
      question: "Is this page a DSCR loan quote for Houston?",
      answer:
        "No. Natalie Pilkinton is a REALTOR, not a lender. The example and the calculator use assumptions, including a rate you enter. You are free to work with whatever lender you choose. Browse the [investor vendor list](/investors/vendors). Paid placements are labeled Sponsored.",
    },
  ],
  related: [
    { label: "DSCR loans in Texas", href: "/investors/dscr-loans-texas", description: "The ratio, requirements, and pros and cons." },
    { label: "DSCR calculator", href: "/investors/dscr-calculator", description: "Enter your own rate estimate." },
    { label: "Compare DSCR lenders in Texas", href: "/investors/dscr-lenders-texas", description: "A neutral checklist. No rankings." },
    { label: "Investor vendor list", href: "/investors/vendors", description: "Lenders and investor-friendly pros." },
    { label: "Best Houston investment neighborhoods", href: "/blog/investing/best-investment-neighborhoods", description: "Neighborhood notes for Houston rentals." },
    { label: "How to analyze an investment property", href: "/blog/investing/analyze-investment-properties", description: "Cap rate, cash-on-cash, and DSCR." },
    { label: "How to start investing", href: "/investors/beginner", description: "The first rental and PITI." },
  ],
  sources: [
    { label: "City of Houston: short-term rental ordinance, effective January 1, 2026", url: "https://www.houstontx.gov/ara/20250417" },
    { label: "City of Houston permitting center: short-term rental ordinance", url: "https://www.houstonpermittingcenter.org/news-events/update-administration-regulatory-affairs-department-newly-adopted-short-term-rental" },
    { label: "Harris Central Appraisal District", url: "https://hcad.org/" },
  ],
  disclaimer:
    "This page is education, not lending, tax, or insurance advice. Tax bills, MUD rates, insurance premiums, and HOA rules are property-specific. The worked example is hypothetical. Natalie is a REALTOR, not a lender, and you are free to choose any lender.",
  cta: {
    title: "Want help underwriting a Houston rental?",
    description: "Natalie can walk a specific address with you. She does not quote rates or approve loans.",
    label: "Book a call",
    bookHref: "https://calendly.com/nataliepilkinton",
  },
};

export const dscrLendersGuide: AcademyGuide = {
  path: "/investors/dscr-lenders-texas",
  metaTitle: "DSCR Lenders Texas: Questions to Ask Before Choosing",
  metaDescription:
    "A neutral checklist for comparing DSCR lenders in Texas: prepay, minimum DSCR, LLC vesting, reserves, and tax escrows. Natalie is a REALTOR, not a lender.",
  h1: "How to Compare DSCR Lenders in Texas",
  subheading: "A neutral checklist. No rate quotes, no rankings, no promises.",
  breadcrumbs: [
    { name: "Investors", path: "/investors" },
    { name: "DSCR Lenders", path: "/investors/dscr-lenders-texas" },
  ],
  datePublished: published,
  shortAnswer: [
    "Compare DSCR lenders on the terms that change your deal: the minimum ratio, what is inside the payment, the prepayment penalty, whether you can close in an LLC, how reserves are counted, and whether Texas taxes and insurance are escrowed.",
    "Natalie Pilkinton is a REALTOR, not a lender. This page is not her endorsement of any lender and not a ranking. You are free to work with whatever lender you choose. Her vetted vendor list is the place to browse contacts. Paid placements are labeled Sponsored.",
  ],
  sections: [
    {
      heading: "Browse the vendor list",
      paragraphs: [
        "Natalie does not publish a 'best DSCR lenders' list. Investors who want contacts start at the vendor directory. A working relationship with one mortgage broker is disclosed on the [Texas DSCR guide](/investors/dscr-loans-texas). That disclosure is not a ranking.",
      ],
      widget: "vendor-directory",
    },
    {
      heading: "Questions to ask every DSCR lender",
      paragraphs: [
        "Ask these before you compare offers. Get the answers from the lender in writing. Nothing below is a rate, a fee, or a promise that you will be approved.",
      ],
      table: {
        caption: "Neutral comparison checklist for Texas DSCR lenders",
        headers: ["Ask", "Why it matters"],
        rows: [
          ["What minimum DSCR do you require on this property?", "Lenders set their own floors. A ratio one lender accepts, another may not."],
          ["Is the ratio based on full PITIA, including taxes, insurance, and HOA?", "Leaving taxes or insurance out makes the ratio look better than the real payment."],
          ["What down payment or maximum loan-to-value do you allow?", "Investment loans often need more cash than an owner-occupant loan. Confirm the number for your credit and property type."],
          ["How long is the prepayment penalty, and how is the payoff cost calculated?", "A penalty can make a refinance or sale expensive. Ask for the schedule, not a slogan."],
          ["Can the loan close in an LLC or other entity, and is a personal guarantee required?", "Many DSCR lenders allow entity vesting and still require a personal guarantee. Confirm before you write the contract."],
          ["How many months of reserves do you want, and which accounts count?", "Reserves are cash set aside for the payment. Ask what is eligible."],
          ["Do you escrow Texas property taxes and insurance?", "Escrow is how the lender collects those bills monthly. Texas bills move, and a shortage can raise the payment later."],
          ["Will you count short-term rental income, and what history do you need?", "Some lenders will not use it. Inside Houston city limits, also confirm the city's registration rules."],
          ["What seasoning do you require on a cash-out refinance?", "This matters for a BRRRR refinance. See the [BRRRR guide](/investors/brrrr)."],
          ["What are the rate, points, and fees on this file?", "Get them from the lender. This page does not quote them."],
        ],
      },
    },
    {
      heading: "Prepayment penalties",
      paragraphs: [
        "A prepayment penalty charges you for paying the loan off early, including by sale or refinance. DSCR loans often have one. Ask how many years it lasts and whether the cost steps down. A lower rate that comes with a long penalty is not automatically the better offer.",
      ],
    },
    {
      heading: "Minimum DSCR",
      paragraphs: [
        "1.0 means the rent you are using equals the monthly PITIA. Some lenders want a higher ratio for better terms, and some have programs under 1.0 with other requirements. Ask for the minimum on your file. Do not treat a number you read on a blog as that lender's rule.",
      ],
    },
    {
      heading: "LLC vesting",
      paragraphs: [
        "Buying or refinancing in an LLC is a legal and lending question. Many DSCR lenders allow it and still want a personal guarantee. Your attorney should review the entity, the title commitment, and the guarantee. Natalie can coordinate the contract. She does not choose the vesting for you.",
      ],
    },
    {
      heading: "Reserves",
      paragraphs: [
        "Reserves are months of the property payment the lender wants you to still have after closing. Ask how many months, whether the number changes if you already own rentals, and which accounts they will count. A deal that works on the ratio can still fail the reserve test.",
      ],
    },
    {
      heading: "Texas tax and insurance escrows",
      paragraphs: [
        "Ask whether the payment includes monthly escrow for property taxes and insurance. In Texas, a non-homestead tax bill and an insurance renewal can both rise. If they do, the next escrow review can increase the payment. That new payment is the one your cash flow has to cover. The Houston tax, MUD, flood, and HOA checks are on the [Houston DSCR guide](/investors/dscr-loans-houston).",
      ],
    },
    {
      heading: "What this page will not do",
      bullets: [
        "It will not quote an interest rate, a point, or an APR.",
        "It will not rank lenders or call one of them the best.",
        "It will not promise an approval, a closing date, or a cash-flow result.",
        "It will not treat a sponsored listing as Natalie's endorsement. Sponsored means the placement is paid.",
      ],
    },
    {
      heading: "Want to reach active Texas real estate investors?",
      widget: "vendor-sponsor-cta",
    },
  ],
  faqs: [
    {
      question: "Does Natalie rank DSCR lenders in Texas?",
      answer:
        "No. This page is a checklist of questions. It is not a ranking and not an endorsement. Browse contacts on the vendor list, and compare the written terms yourself.",
    },
    {
      question: "Where can I find DSCR lenders Natalie has on her vendor list?",
      answer:
        "The [investor vendor list](/investors/vendors) is where investors browse contacts. Paid placements are labeled Sponsored. You are free to work with a lender who is not on that list.",
    },
    {
      question: "What should I ask about a prepayment penalty?",
      answer:
        "Ask how long it lasts, whether it declines, and what you would pay if you sold or refinanced during the penalty. Get that in the lender's documents.",
    },
    {
      question: "Can a DSCR loan close in an LLC in Texas?",
      answer:
        "Many DSCR lenders allow entity vesting, often with a personal guarantee. Confirm with the lender and with your own attorney before you rely on it.",
    },
    {
      question: "Will Natalie quote a DSCR rate?",
      answer:
        "No. Natalie is a REALTOR, not a lender. Rates, points, and approval come from the lender you choose.",
    },
  ],
  related: [
    { label: "Investor vendor list", href: "/investors/vendors", description: "Browse DSCR lenders and investor-friendly pros." },
    { label: "DSCR loans in Texas", href: "/investors/dscr-loans-texas", description: "Requirements, pros and cons, and the formula." },
    { label: "DSCR loans in Houston", href: "/investors/dscr-loans-houston", description: "Taxes, MUD districts, insurance, and HOA checks." },
    { label: "DSCR calculator", href: "/investors/dscr-calculator", description: "Test a ratio with your own rate estimate." },
    { label: "Private lending", href: "/investors/private-lending", description: "For lenders and partners who want to fund a deal." },
    { label: "BRRRR strategy in Texas", href: "/investors/brrrr", description: "Seasoning questions to ask on a refinance." },
  ],
  disclaimer:
    "This checklist is education, not lending advice and not a solicitation to borrow. Natalie is a REALTOR, not a lender. Loan terms are set by the lender you choose. Sponsored vendors are paid placements, not a ranking.",
  cta: {
    title: "Want a second set of eyes on the questions?",
    description: "Natalie can help you line up the property side. The lender still sets the terms.",
    label: "Book a call",
    bookHref: "https://calendly.com/nataliepilkinton",
  },
};
