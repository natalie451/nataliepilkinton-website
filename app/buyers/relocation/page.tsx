import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { RelocationGuideOffer } from "@/components/relocation/RelocationGuideOffer";
import { RelocationHero } from "@/components/relocation/RelocationHero";
import { NewHomesTrust } from "@/components/new-homes/NewHomesTrust";
import { FAQ } from "@/components/sections/FAQ";
import { Timeline } from "@/components/sections/Timeline";
import { EndCta } from "@/components/cta/EndCta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  hubPhoto,
  relocationAudiences,
  relocationCities,
  relocationCorporatePath,
  relocationGuidePath,
  relocationHubFaqs,
  relocationHubMeta,
  relocationHubPath,
  relocationSteps,
} from "@/lib/content/relocation";
import { serviceRegion, siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: relocationHubMeta.title,
  description: relocationHubMeta.description,
  path: relocationHubPath,
  image: hubPhoto.src,
  imageAlt: hubPhoto.alt,
});

export default function RelocationPage() {
  return (
    <>
      <BreadcrumbBar items={[{ name: "Home Buyers", path: "/buyers" }, { name: "Relocation", path: relocationHubPath }]} />
      <RelocationHero
        eyebrow="North Houston relocation"
        title="Moving to north Houston"
        subheading={`Natalie Pilkinton helps people move to Spring, The Woodlands, Conroe, Tomball, Cypress, Katy, Magnolia, Montgomery, and the rest of ${serviceRegion}. Call or text Natalie at ${siteConfig.phone}.`}
        photo={hubPhoto}
      >
        <div className="mb-md flex flex-wrap gap-sm">
          <Button href={siteConfig.phoneHref} variant="on-blue" size="small">
            Call or text Natalie
          </Button>
          <Button href="#relocation-guide" variant="on-blue" size="small">
            Free relocation guide
          </Button>
          <Button href={relocationCorporatePath} variant="on-blue" size="small">
            Corporate relocation
          </Button>
        </div>
      </RelocationHero>

      <Section>
        <Container>
          <h2>Who she helps</h2>
          <p className="max-w-[46rem] text-gray-dark">
            Relocation is a core part of her buyer work. She is a REALTOR with {siteConfig.brand}, not a lender, and
            she works with the lender you choose.
          </p>
          <div className="grid grid-cols-3 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-lg">
            {relocationAudiences.map((audience) => (
              <article key={audience.title} className="rounded-xs border border-gray-light bg-white p-lg">
                <h3 className="mt-0 text-navy">{audience.title}</h3>
                <p className="mb-0 text-gray-dark">{audience.body}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container className="max-w-[48rem]">
          <h2>How her relocation process works</h2>
          <p className="text-gray-dark">
            The order can change with your dates. These are the steps she uses with people who are not here yet, and
            with people who just arrived.
          </p>
          <Timeline steps={relocationSteps} />
        </Container>
      </Section>

      <Section>
        <Container>
          <h2>City pages</h2>
          <p className="max-w-[46rem] text-gray-dark">
            Start with the city you are considering. Each page has commute notes, lifestyle notes from this site,
            school district names, and a link to new construction.
          </p>
          <div className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-md">
            {relocationCities.map((city) => (
              <Link
                key={city.slug}
                href={city.path}
                className="block rounded-xs border border-gray-light bg-white p-lg font-semibold text-navy hover:border-blue"
              >
                Moving to {city.name}
              </Link>
            ))}
          </div>
          <div className="mt-xl rounded-xs border border-gray-light bg-cream p-lg">
            <h3 className="mt-0">Corporate relocation</h3>
            <p className="text-gray-dark">
              Transferees, HR contacts, and relocation managers can start here. This site does not claim a partnership
              with any employer.
            </p>
            <Button href={relocationCorporatePath}>Corporate relocation</Button>
          </div>
        </Container>
      </Section>

      <RelocationGuideOffer sourcePath={relocationHubPath} />

      <NewHomesTrust />

      <Section>
        <Container className="max-w-[48rem]">
          <h2>Relocation questions</h2>
          <FAQ items={relocationHubFaqs} />
          <p className="mt-lg">
            <Link href={relocationGuidePath} className="font-semibold text-blue underline underline-offset-2">
              Read what the free guide includes
            </Link>
          </p>
        </Container>
      </Section>

      <EndCta
        audience="buyer"
        title="Ready to plan the move?"
        description={`Call or text Natalie at ${siteConfig.phone}. She works with relocation buyers across ${serviceRegion}.`}
        label="Book a call"
      />
    </>
  );
}
