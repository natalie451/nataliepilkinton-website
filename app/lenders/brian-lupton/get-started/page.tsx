import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Container } from "@/components/ui/Container";
import { BrianLoanFitForm } from "@/components/lenders/BrianLoanFitForm";
import { brianLupton } from "@/lib/content/academy/providers";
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
      <section className="bg-blue text-cream">
        <Container className="grid items-start gap-xl py-xl lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cream/80 mt-0">Loan fit quiz</p>
            <h1 className="text-cream text-4xl sm:text-5xl">Find the loan that fits your situation</h1>
            <p className="mt-md mb-md">
              <span className="inline-flex max-w-full items-center rounded-xs bg-cream px-sm py-xs text-lg font-semibold leading-snug text-blue">
                {brianLupton.name}, NMLS #{brianLupton.nmls}, {brianLupton.company}, Company NMLS #{brianLupton.companyNmls}
              </span>
            </p>
            <p className="text-cream/90 text-lg">
              Answer a few questions. Brian Lupton, NMLS #{brianLupton.nmls}, at HomeRock Mortgage follows up. This is not a rate quote and not an approval.
            </p>
            <p className="text-sm text-cream/80">
              Natalie is a REALTOR, not a lender. You can choose any lender. Natalie&apos;s phone is {siteConfig.phone}, labeled Natalie.
            </p>
          </div>
          <BrianLoanFitForm />
        </Container>
      </section>
    </>
  );
}
