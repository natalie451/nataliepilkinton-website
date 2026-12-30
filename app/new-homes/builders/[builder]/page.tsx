import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { FAQ } from "@/components/sections/FAQ";
import { NewHomesTrust } from "@/components/new-homes/NewHomesTrust";
import { TourCommunityForm } from "@/components/new-homes/TourCommunityForm";
import { TourWithNatalieBar } from "@/components/new-homes/TourWithNatalieBar";
import { WaysToMakeItWork } from "@/components/new-homes/WaysToMakeItWork";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Editorial";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  builderPages,
  getBuilderPage,
  onSiteBuilderCommunities,
} from "@/lib/data/builderPages";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { jsonLdScriptProps } from "@/lib/seo/schema";

type Params = { builder: string };

export function generateStaticParams() {
  return builderPages.map((builder) => ({ builder: builder.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { builder: slug } = await params;
  const builder = getBuilderPage(slug);
  if (!builder) {
    return buildMetadata({
      title: "New home builders",
      description: "Toll Brothers and Perry Homes communities Natalie can tour with you around Houston.",
      path: "/new-homes/builders",
    });
  }
  return buildMetadata({
    title: builder.title,
    description: builder.description,
    path: `/new-homes/builders/${builder.slug}`,
    image: builder.heroSrc,
    imageAlt: builder.heroAlt,
  });
}

export default async function BuilderPage({ params }: { params: Promise<Params> }) {
  const { builder: slug } = await params;
  const builder = getBuilderPage(slug);
  if (!builder) notFound();

  const pagePath = `/new-homes/builders/${builder.slug}`;
  const listed = onSiteBuilderCommunities(builder.name);
  const active = listed.filter((item) => !item.stale);
  const stale = listed.filter((item) => item.stale);

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    name: builder.title,
    url: `${siteConfig.siteUrl}${pagePath}`,
    description: builder.overview[0],
  };

  return (
    <>
      <script {...jsonLdScriptProps(pageSchema)} />
      <BreadcrumbBar
        items={[
          { name: "New Homes", path: "/new-homes" },
          { name: "Builders", path: "/new-homes/builders" },
          { name: builder.name, path: pagePath },
        ]}
      />
      <section className="relative isolate flex min-h-[70vh] items-end overflow-hidden bg-blue text-cream">
        <Image
          src={builder.heroSrc}
          alt={builder.heroAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a33] via-[#0a1a33]/80 to-[#0a1a33]/30" />
        <Container className="relative z-10 py-3xl">
          <Eyebrow tone="on-dark" className="mb-5">{builder.eyebrow}</Eyebrow>
          <h1 className="mb-4 max-w-[18ch] font-serif font-normal text-cream text-[clamp(2.5rem,1.6rem+2.8vw,4.25rem)] leading-[1.06]">{builder.name} around Houston</h1>
          <p className="mb-8 max-w-[40rem] text-base leading-relaxed text-cream/90">
            Communities on this site, the offer {builder.name} published for Houston, and how to tour with Natalie.
          </p>
          <div className="mb-md flex flex-wrap gap-sm">
            <Button href="#communities" variant="on-blue">
              See the communities
            </Button>
            <Button href="#tour" variant="on-blue">
              Tour with Natalie
            </Button>
          </div>
          <p className="mb-0 text-xs text-cream/85">
            Image:{" "}
            <a
              href={builder.heroCreditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
              style={{ color: "#faf6ec" }}
            >
              {builder.heroCredit}
            </a>
          </p>
        </Container>
      </section>

      <Section>
        <Container className="max-w-[48rem]">
          <h2>About {builder.name}</h2>
          {builder.overview.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="text-gray-dark">
              {paragraph}
            </p>
          ))}
          <p className="text-sm text-gray-dark">
            Checked December 10, 2026. Prices and offers change. Confirm them on the builder&apos;s page before you sign a contract.
          </p>
        </Container>
      </Section>

      <Section tone="light">
        <Container className="max-w-[48rem]">
          <h2>How the homes are offered</h2>
          <ul className="text-gray-dark">
            {builder.styles.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-[48rem]">
          <h2>{builder.promoHeading}</h2>
          <p className="text-sm font-semibold text-navy">Last checked: December 10, 2026</p>
          <div className="flex flex-col gap-md">
            {builder.promos.map((promo) => (
              <article key={promo.title} className="rounded-xs border border-gray-light bg-cream p-lg">
                <h3 className="mt-0 text-navy">{promo.title}</h3>
                <p className="text-gray-dark">{promo.text}</p>
                <a href={promo.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue">
                  {promo.sourceLabel}
                </a>
              </article>
            ))}
          </div>
          <div className="mt-lg rounded-xs border border-blue bg-white p-lg">
            <p className="mb-0 text-navy">{builder.disclosure}</p>
          </div>
        </Container>
      </Section>

      <Section id="communities">
        <Container>
          <h2>{builder.name} communities on this site</h2>
          <p className="max-w-[46rem] text-gray-dark">
            These are the communities that name {builder.name} on a page here. Open the community page for homesite widths, schools, and the incentive printed for that neighborhood.
          </p>
          <ul className="grid list-none grid-cols-2 gap-md p-0 max-md:grid-cols-1">
            {active.map((item) => (
              <li key={item.community.slug} className="rounded-xs border border-gray-light bg-cream p-lg">
                <h3 className="mb-xs mt-0 text-xl">
                  <Link href={item.href} className="text-navy hover:text-blue">
                    {item.community.name}
                  </Link>
                </h3>
                <p className="mb-sm text-sm font-semibold uppercase tracking-[0.12em] text-blue">{item.cityName}, TX</p>
                <p className="mb-0 text-gray-dark">{item.detail}</p>
              </li>
            ))}
          </ul>
          {stale.length > 0 && (
            <>
              <h3>Listed on an older page, not as an active sale</h3>
              <p className="max-w-[46rem] text-gray-dark">
                These names are still on a community page so the older price is not left unexplained. They are not presented as current {builder.name} sales. Ask Natalie about availability.
              </p>
              <ul className="grid list-none grid-cols-2 gap-md p-0 max-md:grid-cols-1">
                {stale.map((item) => (
                  <li key={item.community.slug} className="rounded-xs border border-gray-light p-lg">
                    <h3 className="mb-xs mt-0 text-xl">
                      <Link href={item.href} className="text-navy hover:text-blue">
                        {item.community.name}
                      </Link>
                    </h3>
                    <p className="mb-sm text-sm font-semibold uppercase tracking-[0.12em] text-blue">{item.cityName}, TX</p>
                    <p className="mb-0 text-gray-dark">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Container>
      </Section>

      {builder.offSite.length > 0 && (
        <Section tone="light">
          <Container className="max-w-[48rem]">
            <h2>On the builder&apos;s Houston list, not a page here yet</h2>
            <p className="text-gray-dark">{builder.offSiteIntro}</p>
            <ul>
              {builder.offSite.map((item) => (
                <li key={item.name}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue">
                    {item.name}
                  </a>
                  {", "}
                  {item.place}. {item.note}
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <WaysToMakeItWork variant="full" ctaHref="#tour" />

      <NewHomesTrust />

      <Section>
        <Container className="max-w-[48rem]">
          <h2>Questions about {builder.name}</h2>
          <FAQ items={builder.faqs} />
        </Container>
      </Section>

      <Section tone="light">
        <Container className="max-w-[48rem]">
          <h2>Sources</h2>
          <ul>
            {builder.sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-blue">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          <Link href="/new-homes/builders" className="font-semibold text-blue">
            All builder pages
          </Link>
        </Container>
      </Section>

      <Section id="tour" tone="accent">
        <Container>
          <div className="grid grid-cols-2 items-start gap-xl max-lg:grid-cols-1">
            <div>
              <h2>Tour {builder.name} with Natalie</h2>
              <p>
                Builders ask you to name your agent the first time you walk into a model. Bring Natalie with you, or tell the sales office she is your agent before you sign in.
              </p>
              <p>
                She is a REALTOR, not a lender. She works with whatever lender you choose, compares the communities on this page, and keeps incentives in writing.
              </p>
              <div className="flex flex-wrap gap-sm">
                <Button href={siteConfig.bookingUrl} external variant="on-blue">
                  Book on Calendly
                </Button>
                <Button href={siteConfig.phoneHref} variant="on-blue">
                  Call or text Natalie
                </Button>
              </div>
            </div>
            <div className="rounded-xs bg-cream p-lg text-navy [&_h3]:text-navy [&_p]:text-navy">
              <h3 className="mt-0 text-navy">Ask Natalie to schedule the tour</h3>
              <TourCommunityForm communityName={builder.name} resource={`builder-${builder.slug}`} />
            </div>
          </div>
        </Container>
      </Section>
      <div className="h-28" aria-hidden />
      <TourWithNatalieBar label={`Tour ${builder.name} with Natalie`} />
    </>
  );
}
