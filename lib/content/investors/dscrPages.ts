import type { AcademyGuide } from "@/lib/content/academy/types";

const published = "2026-12-12";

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
          ["Will you count short-term rental income, and what history do you need?", "Some lenders will not use it. Confirm any city or county registration rules where the property sits."],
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
        "Ask whether the payment includes monthly escrow for property taxes and insurance. In Texas, a non-homestead tax bill and an insurance renewal can both rise. If they do, the next escrow review can increase the payment. That new payment is the one your cash flow has to cover. Non-homestead taxes, MUD districts, Gulf Coast windstorm and flood insurance, and HOA rules are on the [Texas DSCR guide](/investors/dscr-loans-texas).",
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
