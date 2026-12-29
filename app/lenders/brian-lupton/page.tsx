import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { brianLupton } from "@/lib/content/academy/providers";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, jsonLdScriptProps } from "@/lib/seo/schema";

const title = "Brian Lupton at HomeRock Mortgage for Texas Buyers";
const description =
  "Ask Brian Lupton at HomeRock Mortgage, NMLS 2035744, about DSCR, conventional, FHA, VA, USDA, and Texas assistance. Natalie is a REALTOR, not a lender.";
const path = "/lenders/brian-lupton";

const scenarios: {
  title: string;
  fits: string;
  ready: string;
  extraHref?: string;
  extraLabel?: string;
}[] = [
  {
    title: "DSCR purchase for Texas landlords",
    fits: "You want to buy a Texas rental and have the lender look at the property's rent instead of your W-2.",
    ready: "The address or the area you are considering, your own rent estimate, tax and insurance figures, and how much cash you plan to put down. Ask Brian what else he needs.",
  },
  {
    title: "DSCR refinance for landlords",
    fits: "You already own a Texas rental and want to replace the current loan. This is a rate-and-term conversation, not a published rate.",
    ready: "The current loan balance, the rent, taxes, insurance, and HOA dues. Ask Brian whether a refinance makes sense and what it would cost.",
  },
  {
    title: "Cash-out refinance for the next property or a BRRRR",
    fits: "You want to pull equity from a Texas rental with a DSCR or conventional cash-out refinance, including after a rehab.",
    ready: "What you paid, what you spent on repairs, the current rent, and how you would use the cash. Ask Brian about seasoning and how much equity a lender will consider. See the BRRRR guide for the strategy.",
    extraHref: "/investors/brrrr",
    extraLabel: "BRRRR guide",
  },
  {
    title: "Conventional purchase and refinance",
    fits: "You want a conventional loan to buy a home you will live in, or to refinance one. Conventional loans are not insured by FHA, VA, or USDA.",
    ready: "Your target price or current loan, your credit picture in general terms, and how much you can put down. Ask Brian which conventional option he can run.",
  },
  {
    title: "FHA",
    fits: "You are buying a primary home and want to ask about an FHA-insured loan. Natalie does not decide who qualifies.",
    ready: "That the home will be your primary residence, and a general sense of your credit and savings. Ask Brian whether FHA is the program to look at.",
  },
  {
    title: "VA",
    fits: "You are an eligible service member, veteran, or surviving spouse buying or refinancing a primary home.",
    ready: "Your Certificate of Eligibility if you have it, and the address or price range. Ask Brian what the lender and VA still have to review.",
  },
  {
    title: "USDA",
    fits: "You are buying a primary home and want to know whether a USDA guaranteed loan could fit. It depends on the buyer and whether the address is in an eligible area.",
    ready: "The property address. Ask Brian to check eligibility with you. Natalie does not decide it.",
  },
  {
    title: "Down payment assistance and Homes for Texas Heroes",
    fits: "You want help with the cash to close, including programs such as TSAHC Homes for Texas Heroes for professions that program lists. Some builders also use the words Hometown Heroes for their own offers. Those are not the same thing.",
    ready: "Your county, whether the home will be your primary residence, and your job if you are asking about a heroes program. Ask Brian which program, if any, can be used on your loan.",
  },
];

const faqs = [
  {
    question: "Is Natalie the lender?",
    answer:
      "No. Natalie Pilkinton is a REALTOR, not a lender. Brian Lupton is a mortgage loan originator at HomeRock Mortgage. You can choose any lender.",
  },
  {
    question: "Does this page quote a rate or promise an approval?",
    answer:
      "No. Rates, points, program limits, and approval are set by the lender. Ask Brian about your file.",
  },
  {
    question: "What is Brian Lupton's NMLS number?",
    answer:
      "Brian Lupton's NMLS number is 2035744. HomeRock Mortgage's company NMLS number is 1691956. Both are published on homerockmortgage.com.",
  },
  {
    question: "Which loans can I ask Brian about?",
    answer:
      "Texas buyers and landlords ask him about DSCR purchases and refinances, conventional loans, FHA, VA, USDA, and down payment assistance, including Homes for Texas Heroes. Ask Brian which one fits. Nothing here is a promise that a program is open or that you will be approved.",
  },
  {
    question: "How do I reach Brian?",
    answer:
      "Call or text Brian (cell) at 281-467-3922, use the Apply with Brian button, or open his page on the HomeRock Mortgage site. Natalie is still your REALTOR if you want her to coordinate the property side.",
  },
];

const crumbs = [{ name: "Brian Lupton", path }];

export const metadata: Metadata = buildMetadata({
  title,
  absoluteTitle: true,
  description,
  path,
});

function lenderSchema() {
  const personId = `${siteConfig.siteUrl}${path}#brian-lupton`;
  const companyId = `${siteConfig.siteUrl}${path}#homerock-mortgage`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: brianLupton.name,
        jobTitle: "Mortgage Loan Originator",
        telephone: "+1-281-467-3922",
        email: "Brian@HomeRockMortgage.com",
        url: brianLupton.pageUrl,
        identifier: {
          "@type": "PropertyValue",
          name: "NMLS",
          value: brianLupton.nmls,
        },
        worksFor: { "@id": companyId },
      },
      {
        "@type": "FinancialService",
        "@id": companyId,
        name: brianLupton.company,
        url: "https://www.homerockmortgage.com",
        telephone: "+1-888-807-3334",
        address: {
          "@type": "PostalAddress",
          streetAddress: "24624 Interstate 45N, Suite 120",
          addressLocality: "Spring",
          addressRegion: "TX",
          postalCode: "77386",
          addressCountry: "US",
        },
        identifier: {
          "@type": "PropertyValue",
          name: "Company NMLS",
          value: brianLupton.companyNmls,
        },
        employee: { "@id": personId },
      },
    ],
  };
}

export default function BrianLuptonPage() {
  return (
    <>
      <script {...jsonLdScriptProps(faqSchema(faqs))} />
      <script {...jsonLdScriptProps(lenderSchema())} />
      <BreadcrumbBar items={crumbs} />
      <Hero
        align="left"
        title="Brian Lupton"
        subheading={
          <>
            <span className="mb-md flex flex-wrap gap-xs">
              <span className="inline-flex items-center rounded-xs bg-cream px-sm py-xs text-xl font-semibold leading-snug text-blue">
                NMLS #{brianLupton.nmls}
              </span>
              <span className="inline-flex items-center rounded-xs bg-cream px-sm py-xs text-lg font-semibold leading-snug text-blue">
                {brianLupton.company}, Company NMLS #{brianLupton.companyNmls}
              </span>
            </span>
            <span className="block font-normal">
              Mortgage loan originator for Texas buyers and landlords. Natalie is a REALTOR, not a lender, and you can choose any lender.
            </span>
          </>
        }
      >
        <div className="flex w-full max-w-[42rem] flex-col gap-md rounded-xs border border-cream/40 bg-blue p-lg">
          <div className="flex flex-wrap gap-xs">
            <span className="inline-flex items-center rounded-xs bg-cream px-sm py-xs text-lg font-semibold leading-snug text-blue">
              NMLS #{brianLupton.nmls}
            </span>
            <span className="inline-flex items-center rounded-xs bg-cream px-sm py-xs text-lg font-semibold leading-snug text-blue">
              {brianLupton.company}, Company NMLS #{brianLupton.companyNmls}
            </span>
          </div>
          <div className="flex w-full flex-wrap gap-sm">
            <Button href="/lenders/brian-lupton/get-started" variant="on-blue">
              Find my loan fit
            </Button>
            <Button href={brianLupton.applyUrl} external variant="on-blue">
              Apply with Brian
            </Button>
            <Button href={brianLupton.pageUrl} external variant="on-blue">
              {"View Brian's page"}
            </Button>
            <a href={brianLupton.cellHref} className="inline-flex min-h-12 items-center text-sm font-semibold text-cream underline underline-offset-2">
              Brian (cell) {brianLupton.cellDisplay}
            </a>
          </div>
        </div>
      </Hero>
      <Section>
        <Container className="max-w-[52rem]">
          <p>
            Brian Lupton, NMLS #{brianLupton.nmls}, is a mortgage loan originator at HomeRock Mortgage. Company NMLS #{brianLupton.companyNmls}. HomeRock Mortgage is part of the HomeRock Group, the same group of companies as HomeRock Realty, Natalie&apos;s brokerage.
          </p>
          <p>
            This page does not quote rates, points, or program limits, and it does not promise an approval. If a number or a rule matters, ask Brian. Natalie coordinates the property side. The lender sets the terms.
          </p>
          <h2>Situations Brian can help with</h2>
          <div className="grid gap-lg">
            {scenarios.map((item) => (
              <article key={item.title} className="rounded-xs border border-gray-light bg-cream p-lg">
                <h3 className="mt-0 text-navy">{item.title}</h3>
                <p className="mb-sm">
                  <strong className="text-navy">Who it fits. </strong>
                  {item.fits}
                </p>
                <p className="mb-sm">
                  <strong className="text-navy">What to have ready. </strong>
                  {item.ready}
                  {item.extraHref ? (
                    <>
                      {" "}
                      <Link href={item.extraHref} className="underline underline-offset-2">
                        {item.extraLabel}
                      </Link>
                      .
                    </>
                  ) : null}
                </p>
                <p className="mb-0">
                  <a href={brianLupton.cellHref} className="font-semibold underline underline-offset-2">
                    Talk to Brian
                  </a>
                </p>
              </article>
            ))}
          </div>
          <div className="mt-2xl rounded-xs bg-blue p-lg text-cream [&_h2]:text-cream [&_p]:text-cream">
            <h2 className="text-cream mt-0">Find the loan that fits your situation</h2>
            <p className="text-lg font-semibold text-cream">
              {brianLupton.name}, NMLS #{brianLupton.nmls}, {brianLupton.company}, Company NMLS #{brianLupton.companyNmls}
            </p>
            <p className="text-cream/90">A short quiz. No rate quote and no approval promise. You can still choose any lender.</p>
            <Button href="/lenders/brian-lupton/get-started" variant="on-blue">
              Find my loan fit
            </Button>
          </div>
          <h2 className="mt-2xl">Frequently asked questions</h2>
          {faqs.map((faq) => (
            <div key={faq.question} className="border-b border-gray-light py-lg">
              <h3 className="text-lg mb-sm">{faq.question}</h3>
              <p className="mb-0">{faq.answer}</p>
            </div>
          ))}
          <p className="mt-lg text-sm text-gray-dark">
            Related:{" "}
            <Link href="/investors/dscr-loans-texas" className="underline underline-offset-2">
              DSCR loans in Texas
            </Link>
            ,{" "}
            <Link href="/buyers/financing" className="underline underline-offset-2">
              home loan options
            </Link>
            , and{" "}
            <Link href="/investors/vendors" className="underline underline-offset-2">
              investor vendors
            </Link>
            . Natalie&apos;s phone is {siteConfig.phone}, labeled Natalie.
          </p>
        </Container>
      </Section>
    </>
  );
}
