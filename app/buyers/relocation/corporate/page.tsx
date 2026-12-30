import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { RelocationGuideOffer } from "@/components/relocation/RelocationGuideOffer";
import { RelocationHero } from "@/components/relocation/RelocationHero";
import { FAQ } from "@/components/sections/FAQ";
import { EndCta } from "@/components/cta/EndCta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  corporateFaqs,
  relocationCities,
  relocationCorporateMeta,
  relocationCorporatePath,
  relocationHubPath,
} from "@/lib/content/relocation";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: relocationCorporateMeta.title,
  description: relocationCorporateMeta.description,
  path: relocationCorporatePath,
});

const forWhom = [
  {
    title: "Transferees",
    body: "You are moving because of a job and you need a local REALTOR for the home search. Bring your dates, your lender if you have one, and any written packet from your employer.",
  },
  {
    title: "HR and relocation managers",
    body: "You can contact Natalie for an employee who is buying in her service area. She will work with the employee on the home search. She does not replace your company's relocation policy.",
  },
];

export default function CorporateRelocationPage() {
  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Home Buyers", path: "/buyers" },
          { name: "Relocation", path: relocationHubPath },
          { name: "Corporate Relocation", path: relocationCorporatePath },
        ]}
      />
      <RelocationHero
        eyebrow="Corporate relocation"
        title="Moving here for work"
        subheading={`Natalie Pilkinton helps transferees and the HR or relocation contacts who support them. Call or text Natalie at ${siteConfig.phone}. She is a REALTOR, not a lender.`}
      >
        <div className="flex flex-wrap gap-sm">
          <Button href={siteConfig.phoneHref} variant="primary">
            Call or text Natalie
          </Button>
          <Button href={siteConfig.emailHref} variant="primary">
            Email Natalie
          </Button>
        </div>
      </RelocationHero>

      <Section>
        <Container>
          <h2>Who this page is for</h2>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-lg">
            {forWhom.map((item) => (
              <article key={item.title} className="rounded-xs border border-gray-light bg-white p-lg">
                <h3 className="mt-0">{item.title}</h3>
                <p className="mb-0 text-gray-dark">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-lg max-w-[46rem] text-gray-dark">
            This site does not publish employer partnerships, preferred-vendor status, or relocation contracts. If your
            company requires a named relocation firm, follow that rule and ask Natalie how she can still help with the
            local search.
          </p>
        </Container>
      </Section>

      <Section tone="light">
        <Container className="max-w-[48rem]">
          <h2>Relocation packages</h2>
          <p className="text-gray-dark">
            Companies structure help in different ways. Some offer temporary housing, help selling a home, or money
            toward costs. Natalie does not publish a package of her own, and this site does not list employer packages.
          </p>
          <p className="text-gray-dark">
            Bring the written packet from HR. She will plan the home search around the dates and rules in it. Ask
            Natalie if you are not sure which pages of the packet matter.
          </p>
          <h2>Timelines</h2>
          <p className="text-gray-dark">
            A timeline starts with your target date and a conversation with the lender you choose. Virtual tours and
            video walkthroughs can happen before you travel. How many days a company allows comes from your employer
            or its relocation company, not from this website.
          </p>
          <p className="text-gray-dark">Ask Natalie what to send so she can match the search to your start date.</p>
          <h2>From temporary housing to a purchase</h2>
          <p className="text-gray-dark">
            Some transferees need a place to stay while they buy. Natalie can start the purchase search while you are
            in temporary housing, a short-term rental, or a company-arranged stay. She does not provide that housing.
          </p>
          <p className="text-gray-dark">
            Ask Natalie how to line up the move-in date, the lease end, and the closing. Closing from out of town
            depends on your lender and the title company.
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-[48rem]">
          <h2>North Houston job corridors</h2>
          <p className="text-gray-dark">
            People moving for work often ask about three areas. These are general locations, not a claim that Natalie
            represents those employers.
          </p>
          <ul className="text-gray-dark">
            <li>
              The ExxonMobil campus in Spring. Harmony and Woodson&apos;s Reserve, on the Spring new-home pages, both
              describe access toward that campus.
            </li>
            <li>
              The Woodlands business district, in the same north Houston corridor as Spring and Conroe. The moving to
              The Woodlands page is the place to start that search.
            </li>
            <li>
              The Energy Corridor, the job area along I-10 west of Houston that Katy and Cypress buyers ask about.
            </li>
          </ul>
          <p className="text-gray-dark">
            This page does not publish drive times. Ask Natalie which neighborhoods she would start with for your
            office.
          </p>
          <h2>City pages</h2>
          <ul className="flex flex-wrap gap-sm list-none p-0">
            {relocationCities.map((city) => (
              <li key={city.slug}>
                <Link
                  href={city.path}
                  className="inline-block border-b border-slate/45 pb-1 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-blue hover:border-blue"
                >
                  Moving to {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <RelocationGuideOffer sourcePath={relocationCorporatePath} />

      <Section tone="light">
        <Container className="max-w-[48rem]">
          <h2>Corporate relocation questions</h2>
          <FAQ items={corporateFaqs} />
        </Container>
      </Section>

      <EndCta
        audience="buyer"
        title="Start the corporate move"
        description={`Call or text Natalie at ${siteConfig.phone}. Send the written packet if you have one.`}
        label="Book a call"
      />
    </>
  );
}
