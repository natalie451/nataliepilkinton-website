import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Editorial";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { builderPages, onSiteBuilderCommunities } from "@/lib/data/builderPages";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Houston new home builders",
  description:
    "Toll Brothers and Perry Homes pages for Greater Houston, with communities Natalie can tour with you. She is a REALTOR, not a lender. Call (832) 981-5271.",
  path: "/new-homes/builders",
});

export default function BuildersIndexPage() {
  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "New Homes", path: "/new-homes" },
          { name: "Builders", path: "/new-homes/builders" },
        ]}
      />
      <Section className="border-b border-gray-light">
        <Container className="max-w-[54rem]">
          <Eyebrow className="mb-5">New construction</Eyebrow>
          <h1 className="font-serif font-normal text-blue text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">Builders Natalie can tour with you</h1>
          <p className="text-gray-dark">
            These pages collect one builder&apos;s Houston-area communities, the offer that builder published, and the neighborhood pages already on this site. Natalie is a REALTOR, not a lender. Call or text {siteConfig.phone}.
          </p>
        </Container>
      </Section>
      <Section tone="light">
        <Container>
          <div className="grid grid-cols-2 gap-lg max-md:grid-cols-1">
            {builderPages.map((builder) => {
              const count = onSiteBuilderCommunities(builder.name).filter((item) => !item.stale).length;
              return (
                <article key={builder.slug} className="rounded-none border border-gray-light border-t-2 border-t-blue bg-white p-lg">
                  <h2 className="mt-0">
                    <Link href={`/new-homes/builders/${builder.slug}`} className="text-navy hover:text-blue">
                      {builder.name}
                    </Link>
                  </h2>
                  <p className="text-gray-dark">
                    {count} communities on this site link to a {builder.name} section, not counting older listings that are no longer an active sale.
                  </p>
                  <Button href={`/new-homes/builders/${builder.slug}`}>Open the {builder.name} page</Button>
                </article>
              );
            })}
          </div>
          <p className="mt-xl">
            <Link href="/new-homes" className="font-semibold text-blue">
              All new-home communities
            </Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
