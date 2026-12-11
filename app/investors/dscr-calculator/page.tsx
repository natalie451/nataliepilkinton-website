import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Hero } from "@/components/sections/Hero";
import { EndCta } from "@/components/cta/EndCta";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { DscrCalculator } from "@/components/investors/DscrCalculator";
import { DscrSponsorLink, DscrVendorCta } from "@/components/investors/DscrCtas";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, jsonLdScriptProps } from "@/lib/seo/schema";

const title = "DSCR Calculator for Houston and Texas Rental PITIA";
const description =
  "Educational DSCR calculator for Texas and Houston rentals. Enter your own rate estimate. See monthly PITIA and the ratio. Natalie is a REALTOR, not a lender.";

const faqs = [
  {
    question: "Is this DSCR calculator a rate quote?",
    answer:
      "No. You enter your own estimated interest rate. Natalie Pilkinton is a REALTOR, not a lender, and she does not quote rates. The result is an educational estimate from your numbers.",
  },
  {
    question: "What does the calculator include in PITIA?",
    answer:
      "Principal and interest on a fully amortizing loan, plus monthly property taxes, monthly insurance, and monthly HOA dues. It does not subtract vacancy, repairs, or property management.",
  },
  {
    question: "What DSCR should I aim for?",
    answer:
      "1.00 means the rent you entered equals the PITIA from your inputs. Lenders set their own minimums, and many price differently above that. This calculator does not tell you whether a lender will approve the loan.",
  },
  {
    question: "Can I email the numbers and ask about Houston rentals?",
    answer:
      "Yes. The form on this page sends your snapshot to Natalie so she can follow up about Houston rentals that pencil. That follow-up is not a loan approval. You can also compare lenders and pros on the investor vendor list.",
  },
];

export const metadata: Metadata = buildMetadata({
  title,
  absoluteTitle: true,
  description,
  path: "/investors/dscr-calculator",
});

export default function DscrCalculatorPage() {
  return (
    <>
      <script {...jsonLdScriptProps(faqSchema(faqs))} />
      <BreadcrumbBar
        items={[
          { name: "Investors", path: "/investors" },
          { name: "DSCR Calculator", path: "/investors/dscr-calculator" },
        ]}
      />
      <Hero
        align="left"
        title="DSCR Calculator for Houston and Texas Rentals"
        subheading="Monthly rent divided by PITIA, using the interest rate you type."
      />
      <Section>
        <Container className="max-w-[52rem]">
          <p>
            Monthly rent divided by monthly PITIA is the ratio DSCR lenders look at. PITIA is principal, interest, taxes, insurance, and HOA dues. Use your purchase price and down payment, or a loan amount you already know, plus the tax and insurance figures for the property.
          </p>
          <p>
            The interest rate box is your estimate. It is not a quote from Natalie or from a lender. For Houston context on non-homestead taxes, MUD districts, flood insurance, and HOA rules, read the{" "}
            <Link href="/investors/dscr-loans-houston" className="underline underline-offset-2">
              Houston DSCR guide
            </Link>
            . The statewide requirements and pros and cons are on the{" "}
            <Link href="/investors/dscr-loans-texas" className="underline underline-offset-2">
              Texas DSCR guide
            </Link>
            .
          </p>
          <DscrCalculator showEmail />
          <div className="mt-2xl">
            <h2>Compare DSCR lenders and investor-friendly pros</h2>
            <p>Natalie does not rank lenders. Paid placements on the vendor list are labeled Sponsored. You are free to work with whatever lender you choose.</p>
            <DscrVendorCta />
          </div>
          <div className="mt-2xl">
            <DscrSponsorLink />
          </div>
          <section className="mt-2xl">
            <h2>Frequently asked questions</h2>
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-gray-light py-lg">
                <h3 className="text-lg mb-sm">{faq.question}</h3>
                <p className="text-gray-dark mb-0">{faq.answer}</p>
              </div>
            ))}
          </section>
          <p className="text-sm text-gray-dark mt-lg">
            Related:{" "}
            <Link href="/investors/dscr-lenders-texas" className="underline underline-offset-2">
              questions to ask DSCR lenders
            </Link>
            ,{" "}
            <Link href="/blog/investing/analyze-investment-properties" className="underline underline-offset-2">
              how to analyze an investment property
            </Link>
            , and{" "}
            <Link href="/investors/beginner" className="underline underline-offset-2">
              how to start investing in Houston
            </Link>
            .
          </p>
        </Container>
      </Section>
      <EndCta audience="investor" />
    </>
  );
}
