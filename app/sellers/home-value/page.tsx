import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FAQ } from "@/components/sections/FAQ";
import { SqueezeLeadForm } from "@/components/forms/SqueezeLeadForm";
import { SqueezeProof } from "@/components/squeeze/SqueezeProof";
import { buildMetadata } from "@/lib/seo/metadata";
import { sellerSqueezeFaq, sellerSqueezePath } from "@/lib/content/squeeze";

const steps = [
  {
    title: "Recent HAR neighborhood comps",
    text: "Natalie uses recent HAR sales in your neighborhood as the comps for your report.",
  },
  {
    title: "Buyer demand and a pricing strategy",
    text: "She walks through the buyer demand she is seeing and a pricing strategy for your home.",
  },
  {
    title: "A no-pressure walkthrough of your net numbers",
    text: "You can review the numbers and decide later. Asking for the report does not list your home.",
  },
];

export const metadata: Metadata = buildMetadata({
  title: "North Houston Home Value Report | Natalie Pilkinton",
  description:
    "Get a free custom home value and HAR neighborhood comp report prepared personally by Natalie for your north Houston home. Call or text (832) 981-5271.",
  path: sellerSqueezePath,
  absoluteTitle: true,
});

export default function HomeValuePage() {
  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Home Sellers", path: "/sellers" },
          { name: "Home Value", path: sellerSqueezePath },
        ]}
      />

      <section className="bg-blue">
        <Container className="grid items-start gap-md py-md lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-lg lg:py-xl">
          <div>
            <p className="mb-sm text-sm font-semibold uppercase tracking-[0.08em] text-cream">
              North Houston and Greater Houston
            </p>
            <h1 className="mt-0 mb-sm text-[1.65rem] leading-tight text-cream md:text-4xl">
              Get a free, custom home value prepared by Natalie
            </h1>
            <p className="mb-0 text-base text-cream lg:hidden">
              Natalie prepares a HAR neighborhood comp report herself. This page does not show a price.
            </p>
            <p className="mb-0 hidden text-lg text-cream lg:block">
              Homeowners in North Houston and Greater Houston can ask for a neighborhood comp report built from recent
              HAR sales. Natalie prepares it herself. It is not a generic automated estimate, and this page does not
              show a price on screen.
            </p>
          </div>
          <div id="request" className="scroll-mt-28 rounded-xs bg-white p-lg text-ink shadow-brand-lg">
            <h2 className="mt-0 mb-sm text-2xl text-navy">Get your home value</h2>
            <p className="text-sm text-gray-dark">
              Send the address and your timeline. Natalie follows up with the report. This form does not produce an
              instant price.
            </p>
            <SqueezeLeadForm variant="seller" />
          </div>
        </Container>
      </section>

      <Section className="py-2xl">
        <Container>
          <h2 className="text-3xl">What you get</h2>
          <ol className="m-0 grid list-none grid-cols-3 gap-lg p-0 max-lg:grid-cols-1">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-xs border border-gray-light bg-white p-lg">
                <p className="mb-xs text-sm font-semibold uppercase tracking-[0.08em] text-blue">Step {index + 1}</p>
                <h3 className="mt-0 text-2xl">{step.title}</h3>
                <p className="mb-0 text-gray-dark">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <SqueezeProof />

      <Section className="py-2xl">
        <Container>
          <div className="max-w-[48rem]">
            <h2 className="text-3xl">Questions</h2>
            <FAQ items={sellerSqueezeFaq} />
          </div>
        </Container>
      </Section>
    </>
  );
}
