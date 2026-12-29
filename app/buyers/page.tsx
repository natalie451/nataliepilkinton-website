import type { Metadata } from "next";
import { AcademyLayout } from "@/layouts/AcademyLayout";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Timeline } from "@/components/sections/Timeline";
import { FAQ } from "@/components/sections/FAQ";
import { LearningModuleCard } from "@/components/cards/LearningModuleCard";
import { ResourceCard } from "@/components/cards/ResourceCard";
import Link from "next/link";
import { Card, CardCategory, CardTitle, CardDescription } from "@/components/ui/Card";
import { buildMetadata } from "@/lib/seo/metadata";
import { BuyerSeminarCallout } from "@/components/content/BuyerSeminarCallout";
import { SqueezePageLink } from "@/components/squeeze/SqueezePageLink";
import { buyerJourney, buyerFaq, buyerModules } from "@/lib/content/buyers";

export const metadata: Metadata = buildMetadata({
  title: "Buy a Home in Spring, TX",
  description:
    "Buying in Spring, TX or Greater Houston? Natalie Pilkinton serves Greater Houston, especially north of I-10 up to Huntsville, including Houston, Conroe, The Woodlands, Tomball, Magnolia, and Huntsville. Call or text (832) 981-5271.",
  path: "/buyers",
});

/** Answer-first guides, in the order most buyers need them. */
const guides = [
  { title: "First-Time Home Buyer Guide", description: "The eight steps, from credit check to keys.", href: "/buyers/first-time-buyers" },
  { title: "How Much Money Do You Need?", description: "Down payment, closing costs and a worked Houston example.", href: "/buyers/how-much-money-to-buy-a-house-houston" },
  { title: "What Credit Score Do You Need?", description: "Minimums for conventional, FHA, VA and USDA loans.", href: "/buyers/credit" },
  { title: "Loan Options & Down Payment Assistance", description: "Compare loans and Texas assistance programs.", href: "/buyers/financing" },
  { title: "Closing Costs in Texas", description: "What you'll pay, who pays the title policy, how to lower it.", href: "/buyers/closing-costs-texas" },
  { title: "Buying New Construction", description: "Builders, incentives and why you need your own Realtor.", href: "/buyers/new-construction" },
  { title: "New Homes by City", description: "Conroe, Cypress, Spring, Porter, and six more north Houston cities.", href: "/new-homes" },
  { title: "Relocating Here", description: "City guides, corporate moves, and a free relocation guide.", href: "/buyers/relocation" },
];

const resources = [
  {
    category: "Guide",
    title: "Home Buyer's Checklist",
    description: "Complete checklist of everything you need before making an offer.",
    cta: { label: "Get the Checklist →", href: "/resources/checklists/home-buyer-checklist" },
  },
  {
    category: "Calculator",
    title: "Should I Rent or Buy?",
    description: "Compare the real cost of renting versus buying over time, powered by HAR.com's mortgage calculator.",
    cta: {
      label: "Open Calculator →",
      href: "https://www.har.com/mortgage/time-value-calculators?CALCULATORID=HF05",
      external: true,
    },
  },
];

export default function BuyersPage() {
  return (
    <AcademyLayout
      breadcrumbs={[{ name: "Home Buyers", path: "/buyers" }]}
      title="Buy a Home in Spring, TX"
      subheading="Financing, offers, and closing for buyers in Spring and Greater Houston, especially north of I-10 up to Huntsville."
      audience="buyer"
    >
      <SqueezePageLink
        title="Want a custom home list?"
        text="Move-in ready homes, current builder incentives, and upcoming listings matched to your budget and area."
        href="/buyers/free-home-list"
        label="Get your free home list"
      />
      <Section>
        <Container>
          <h2>Start Here</h2>
          <p className="max-w-[48rem] text-gray-dark mb-xl">
            Step-by-step guides for buying a home in Spring, TX and Greater Houston, built from Natalie&rsquo;s
            Home Buyer Masterclass with lender Brian Lupton, NMLS #2035744.{" "}
            <Link href="/lenders/brian-lupton" className="font-semibold underline underline-offset-2">
              Talk to Brian Lupton, NMLS #2035744, HomeRock Mortgage
            </Link>
            . Natalie is a REALTOR, not a lender, and you can choose any lender.
          </p>
          <div className="grid grid-cols-3 max-md:grid-cols-1 gap-lg">
            {guides.map((guide) => (
              <Link key={guide.href} href={guide.href} className="block h-full">
                <Card featured>
                  <CardCategory>Guide</CardCategory>
                  <CardTitle>{guide.title}</CardTitle>
                  <CardDescription>{guide.description}</CardDescription>
                  <span className="text-sm font-semibold text-blue">Read →</span>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <h2>The Buyer&rsquo;s Journey</h2>
          <Timeline steps={buyerJourney} />
        </Container>
      </Section>

      <Section>
        <Container className="max-w-[48rem]">
          <h2>Questions Buyers Ask Most</h2>
          <p className="text-sm text-blue font-semibold uppercase tracking-[0.06em] mb-lg">
            Straight from Natalie&rsquo;s Home Buyer Masterclass
          </p>
          <FAQ items={buyerFaq} />
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <h2>Learning Modules</h2>
          <div className="grid grid-cols-1 gap-md">
            {buyerModules.map((module) => (
              <LearningModuleCard key={module.title} {...module} />
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2>Key Resources</h2>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-lg">
            {resources.map((resource) => (
              <ResourceCard key={resource.title} {...resource} />
            ))}
          </div>
        </Container>
      </Section>
      <Section>
        <Container className="max-w-[52rem]">
          <BuyerSeminarCallout withSchema />
        </Container>
      </Section>
    </AcademyLayout>
  );
}
