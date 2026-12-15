import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { builderPages, onSiteBuilderCommunities } from "@/lib/data/builderPages";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Houston area new home builders | Natalie Pilkinton",
  description:
    "Builder pages for Greater Houston, with the communities on this site and offers checked on each builder site. Natalie is a REALTOR. Call (832) 981-5271.",
  path: "/new-homes/builders",
  absoluteTitle: true,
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
      <Section>
        <Container className="max-w-[48rem]">
          <p className="mb-sm text-xs font-semibold uppercase tracking-[0.16em] text-blue">New construction</p>
          <h1>Builders Natalie can tour with you</h1>
          <p className="text-gray-dark">
            Each page collects one builder&apos;s communities on this site, the price and offer that builder published, and how to tour with Natalie. She is a REALTOR, not a lender. Call or text {siteConfig.phone}.
          </p>
        </Container>
      </Section>
      <Section tone="light">
        <Container>
          <div className="grid grid-cols-2 gap-lg max-md:grid-cols-1">
            {[...builderPages]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((builder) => {
              const count = onSiteBuilderCommunities(builder.name).filter((item) => !item.stale).length;
              return (
                <article key={builder.slug} className="rounded-xs border border-gray-light bg-cream p-lg">
                  <h2 className="mt-0">
                    <Link href={`/new-homes/builders/${builder.slug}`} className="text-navy hover:text-blue">
                      {builder.name}
                    </Link>
                  </h2>
                  <p className="text-gray-dark">
                    {count === 1
                      ? `1 community on this site links to a ${builder.name} section, not counting older listings that are no longer an active sale.`
                      : `${count} communities on this site link to a ${builder.name} section, not counting older listings that are no longer an active sale.`}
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
