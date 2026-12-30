import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Eyebrow } from "@/components/ui/Editorial";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FAQ } from "@/components/sections/FAQ";
import { SqueezeLeadForm } from "@/components/forms/SqueezeLeadForm";
import { SqueezeProof } from "@/components/squeeze/SqueezeProof";
import { buildMetadata } from "@/lib/seo/metadata";
import { buyerSqueezeFaq, buyerSqueezePath } from "@/lib/content/squeeze";

const offerPoints = [
  "Move-in ready homes matched to your budget and area",
  "Current builder incentives Natalie can confirm for you",
  "Upcoming listings she can share after you send this form",
];

export const metadata: Metadata = buildMetadata({
  title: "North Houston Move-In Ready List | Natalie Pilkinton",
  description:
    "Get a free custom list of move-in ready homes, current builder incentives, and upcoming listings for Spring, The Woodlands, Conroe, and nearby suburbs.",
  path: buyerSqueezePath,
  absoluteTitle: true,
});

export default function FreeHomeListPage() {
  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Home Buyers", path: "/buyers" },
          { name: "Free Home List", path: buyerSqueezePath },
        ]}
      />

      <section className="border-b border-gray-light bg-cream">
        <Container className="grid items-start gap-md py-md lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-lg lg:py-xl">
          <div>
            <Eyebrow className="mb-5">North Houston and Greater Houston</Eyebrow>
            <h1 className="mt-0 mb-5 font-serif font-normal text-[1.9rem] leading-[1.1] tracking-[-0.02em] text-blue md:text-[2.75rem]">
              Get a custom list of move-in ready homes in North Houston
            </h1>
            <p className="mb-0 text-base text-gray-dark lg:hidden">
              Natalie follows up with move-in ready homes, current builder incentives, and upcoming listings for north Houston.
            </p>
            <p className="mb-md hidden text-lg text-gray-dark lg:block">
              Tell Natalie your budget, timeline, and where you want to look. She follows up with move-in ready homes,
              current builder incentives, and upcoming listings for Spring, The Woodlands, Conroe, Tomball, Cypress,
              Katy, Magnolia, Montgomery, and surrounding Houston suburbs.
            </p>
            <ul className="m-0 hidden list-none gap-sm p-0 lg:grid">
              {offerPoints.map((point) => (
                <li key={point} className="text-sm text-gray-dark">
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div id="request" className="scroll-mt-28 rounded-none border border-gray-light border-t-2 border-t-blue bg-white p-lg text-ink">
            <h2 className="mt-0 mb-sm text-2xl text-navy">Get your free home list</h2>
            <p className="text-sm text-gray-dark">
              This form does not show listings on screen. Natalie follows up with a list matched to what you send.
            </p>
            <SqueezeLeadForm variant="buyer" />
          </div>
          <ul className="m-0 grid list-none gap-xs p-0 lg:hidden">
            {offerPoints.map((point) => (
              <li key={point} className="text-sm text-gray-dark">
                {point}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <Section className="py-2xl">
        <Container>
          <div className="max-w-[46rem]">
            <h2 className="text-3xl">Ways to make it work</h2>
            <p className="text-gray-dark">
            Financing and builder incentives can change what it takes to buy. Each loan program and each builder offer
            has its own rules, and a lender decides whether you qualify. Natalie does not quote rates or promise that
            an incentive will be available. Natalie is a REALTOR, not a lender, and she works with whatever lender you
            choose.{" "}
            <a href="#request" className="font-semibold text-blue underline underline-offset-2">
              Ask Natalie which options fit you.
            </a>
            </p>
          </div>
        </Container>
      </Section>

      <SqueezeProof />

      <Section className="py-2xl">
        <Container>
          <div className="max-w-[48rem]">
            <h2 className="text-3xl">Questions</h2>
            <FAQ items={buyerSqueezeFaq} />
          </div>
        </Container>
      </Section>
    </>
  );
}
