import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Editorial";
import { BrianLoanFitForm } from "@/components/lenders/BrianLoanFitForm";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

const title = "Find the Loan That Fits Your Texas Situation Today";
const description =
  "Tell Brian Lupton your Texas loan goal and timeline. No rate quote and no approval promise. Natalie is a REALTOR, not a lender. You can choose any lender.";
const path = "/lenders/brian-lupton/get-started";

export const metadata: Metadata = buildMetadata({
  title,
  absoluteTitle: true,
  description,
  path,
});

export default function BrianGetStartedPage() {
  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Brian Lupton", path: "/lenders/brian-lupton" },
          { name: "Get started", path },
        ]}
      />
      <section className="border-b border-gray-light bg-cream">
        <Container className="grid items-start gap-xl py-xl lg:grid-cols-2">
          <div>
            <Eyebrow className="mb-5">Loan fit quiz</Eyebrow>
            <h1 className="font-serif font-normal text-blue text-4xl sm:text-5xl leading-[1.1] tracking-[-0.02em]">Find the loan that fits your situation</h1>
            <p className="text-gray-dark text-lg">
              Answer a few questions. Brian Lupton at HomeRock Mortgage follows up. This is not a rate quote and not an approval.
            </p>
            <p className="text-sm text-gray-dark">
              Natalie is a REALTOR, not a lender. You can choose any lender. Natalie&apos;s phone is {siteConfig.phone}, labeled Natalie.
            </p>
          </div>
          <BrianLoanFitForm />
        </Container>
      </section>
    </>
  );
}
