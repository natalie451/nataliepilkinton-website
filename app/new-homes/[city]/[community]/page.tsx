import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Hero } from "@/components/sections/Hero";
import { FAQ } from "@/components/sections/FAQ";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow, TextActionLink } from "@/components/ui/Editorial";
import { PhotoCredit } from "@/components/new-homes/PhotoCredit";
import { TourCommunityForm } from "@/components/new-homes/TourCommunityForm";
import { TourWithNatalieBar } from "@/components/new-homes/TourWithNatalieBar";
import { BuildersInCommunity } from "@/components/new-homes/BuilderPromotions";
import { NewHomesTrust } from "@/components/new-homes/NewHomesTrust";
import { WaysToMakeItWork, financingFaqs } from "@/components/new-homes/WaysToMakeItWork";
import { buildMetadata } from "@/lib/seo/metadata";
import { jsonLdScriptProps } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/data/navigation";
import { amenityChips, getCommunityGallery, publishedPriceLabel, type CommunityPhoto } from "@/lib/data/newHomePhotos";
import {
  communitiesForCity,
  getNewHomeCity,
  getNewHomeCommunity,
  newHomeCommunities,
} from "@/lib/data/newHomes";

type Params = { city: string; community: string };

export function generateStaticParams() {
  return newHomeCommunities.map((community) => ({
    city: community.citySlug,
    community: community.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { city: citySlug, community: communitySlug } = await params;
  const community = getNewHomeCommunity(citySlug, communitySlug);
  const city = getNewHomeCity(citySlug);
  if (!community || !city) {
    return buildMetadata({
      title: "New homes",
      description: "New construction communities Natalie can tour with you.",
      path: "/new-homes",
    });
  }

  const gallery = getCommunityGallery(community.slug);
  const lead = `${community.name} new homes in ${city.name}, TX. ${community.developer}.`;
  const withPrice = `${lead} ${community.priceNote}`.replace(/\s+/g, " ").trim();
  return buildMetadata({
    title: community.seoTitle ?? `${community.name} new homes in ${city.name}, TX`,
    description: community.metaDescription ?? (withPrice.length <= 160 ? withPrice : lead),
    path: `/new-homes/${city.slug}/${community.slug}`,
    image: gallery?.photos[0]?.src,
    imageAlt: gallery?.photos[0]?.alt,
    absoluteTitle: Boolean(community.seoTitle),
  });
}

export default async function NewHomeCommunityPage({ params }: { params: Promise<Params> }) {
  const { city: citySlug, community: communitySlug } = await params;
  const city = getNewHomeCity(citySlug);
  const community = getNewHomeCommunity(citySlug, communitySlug);
  if (!city || !community) notFound();

  const { primary } = communitiesForCity(city.slug);
  const siblings = primary.filter((item) => item.slug !== community.slug);
  const pagePath = `/new-homes/${city.slug}/${community.slug}`;
  const gallery = getCommunityGallery(community.slug);
  const heroPhoto = gallery?.photos[0];
  const galleryPhotos = gallery?.photos.slice(1) ?? [];
  const price = publishedPriceLabel(community.priceNote);
  const chips = amenityChips(community.amenities);

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    name: `${community.name} new homes`,
    url: `${siteConfig.siteUrl}${pagePath}`,
    description: community.summary,
    about: {
      "@type": "Place",
      name: community.name,
      description: community.summary,
      address: {
        "@type": "PostalAddress",
        streetAddress: community.address,
        addressLocality: city.name,
        addressRegion: "TX",
        addressCountry: "US",
      },
      containedInPlace: {
        "@type": "City",
        name: city.name,
      },
    },
  };

  return (
    <>
      <script {...jsonLdScriptProps(placeSchema)} />
      <BreadcrumbBar
        items={[
          { name: "New Homes", path: "/new-homes" },
          { name: city.name, path: `/new-homes/${city.slug}` },
          { name: community.name, path: pagePath },
        ]}
      />
      {heroPhoto && gallery ? (
        <section className="relative isolate flex min-h-[36rem] lg:min-h-[40rem] items-end overflow-hidden bg-blue text-cream">
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            priority
            sizes="100vw"
            className={heroPhoto.height > heroPhoto.width ? "object-cover" : "object-cover max-md:object-[center_72%]"}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a33]/90 via-[#0a1a33]/68 to-[#0a1a33]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a33]/88 via-[#0a1a33]/30 to-transparent" />
          <Container className="relative z-10 py-20 max-md:pb-32">
            <Eyebrow tone="on-dark" className="mb-5">
              {city.name}, TX · New Construction
            </Eyebrow>
            <h1 className="mb-4 font-serif font-normal text-cream text-[clamp(2.5rem,1.6rem+2.8vw,4.25rem)] leading-[1.06] max-w-[18ch]">
              {community.name}
              {community.seoTitle ? (
                <span className="mt-2 block font-serif text-2xl italic font-normal leading-snug text-cream/90">
                  in {city.name}, TX
                </span>
              ) : null}
            </h1>
            <p className="mb-6 max-w-[40rem] text-base leading-relaxed text-cream/90">
              {community.developer}. {community.address}
            </p>
            {(price || chips.length > 0) && (
              <ul className="m-0 mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 list-none p-0 border-y border-cream/25 py-3 max-w-[46rem]">
                {price && (
                  <li className="text-sm font-medium text-cream">{price}</li>
                )}
                {chips.map((chip) => (
                  <li key={chip} className="text-sm text-cream/80 before:content-['·'] before:mr-5 before:text-cream/45 first:before:hidden">
                    {chip}
                  </li>
                ))}
              </ul>
            )}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <Button href="#tour" variant="on-blue" size="base">
                Tour {community.name} with Natalie
              </Button>
              <Button href={siteConfig.bookingUrl} external variant="ghost-on-dark" size="base">
                Book a Call
              </Button>
            </div>
            <PhotoCredit
              name={heroPhoto.creditName ?? gallery.creditName}
              url={heroPhoto.creditName ? undefined : gallery.creditUrl}
              tone="on-dark"
            />
          </Container>
        </section>
      ) : (
        <Hero
          align="left"
          eyebrow={`${city.name}, TX`}
          title={community.seoTitle ? `${community.name} in ${city.name}, TX` : community.name}
          subheading={`${community.developer.replace(/\.\s*$/, "")}. ${community.address}. Ask Natalie if you want photos before you tour.`}
        />
      )}

      {/* Community overview & key facts */}
      <Section tone="default">
        <Container>
          <div className="max-w-[54rem]">
            <Eyebrow>Community Overview</Eyebrow>
            <h2 className="mb-6 text-blue">
              About <em className="italic">{community.name}</em>
            </h2>
            <p className="text-[1.0625rem] leading-[1.75] text-gray-dark mb-5">{community.summary}</p>
            {community.pressMention ? (
              <p className="text-gray-dark mb-4">
                <a
                  href={community.pressMention.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue underline underline-offset-4"
                >
                  {community.pressMention.label}
                </a>
                {community.pressMention.text}
              </p>
            ) : null}
            {community.callouts?.map((callout) => (
              <p key={callout.href} className="text-gray-dark mb-4">
                <Link href={callout.href} className="font-medium text-blue underline underline-offset-4">
                  {callout.label}
                </Link>
                {callout.text}
              </p>
            ))}
            <p className="text-sm text-slate mb-10">
              Prices, incentives, lot availability, and school zones change. The figures below are the ones published by
              the sources at the bottom of this page. Confirm them before you sign a builder contract.
            </p>
          </div>

          <dl className="m-0 grid grid-cols-2 max-md:grid-cols-1 gap-x-12 gap-y-8">
            <div className="border-t border-blue/25 pt-5">
              <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate mb-2">Price</dt>
              <dd className="m-0 text-blue leading-relaxed">{community.priceNote}</dd>
            </div>
            <div className="border-t border-blue/25 pt-5">
              <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate mb-2">Homes</dt>
              <dd className="m-0 text-blue leading-relaxed">{community.homes}</dd>
            </div>
            <div className="border-t border-blue/25 pt-5">
              <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate mb-2">Schools</dt>
              <dd className="m-0 text-blue leading-relaxed">
                {community.schoolDistrict ? (
                  <>
                    <span className="font-medium">{community.schoolDistrict}. </span>
                    {community.schools}
                  </>
                ) : (
                  <>
                    <p className="mb-4 text-blue">Ask Natalie about schools for this community.</p>
                    <div className="flex flex-wrap gap-3">
                      <Button href="#tour" size="small">Tour with Natalie</Button>
                      <Button href={siteConfig.phoneHref} size="small" variant="secondary">
                        Natalie: {siteConfig.phone}
                      </Button>
                    </div>
                  </>
                )}
              </dd>
            </div>
            <div className="border-t border-blue/25 pt-5">
              <dt className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate mb-2">Location</dt>
              <dd className="m-0 text-blue leading-relaxed">{community.location}</dd>
            </div>
          </dl>
        </Container>
      </Section>

      {galleryPhotos.length > 0 && gallery && (
        <Section tone="beige">
          <Container>
            <Eyebrow>Photography</Eyebrow>
            <h2 className="mb-3 text-blue">
              Around <em className="italic">{community.name}</em>
            </h2>
            <p className="max-w-[44rem] text-gray-dark mb-10">
              {galleryPhotos.some((photo) => !photo.creditName)
                ? "Images from the community or builder website are credited to that site. Renderings are labeled in the caption. Any photo marked Natalie Pilkinton was taken by her."
                : "Photographs by Natalie Pilkinton."}
            </p>
            <CommunityPhotoGrid photos={galleryPhotos} />
            <div className="mt-6 flex flex-col gap-1">
              {galleryPhotos.some((photo) => !photo.creditName) ? (
                <PhotoCredit name={gallery.creditName} url={gallery.creditUrl} />
              ) : null}
              {galleryPhotos.some((photo) => photo.creditName === "Natalie Pilkinton") ? (
                <PhotoCredit name="Natalie Pilkinton" />
              ) : null}
            </div>
          </Container>
        </Section>
      )}

      {gallery?.interiorPhotos && gallery.interiorPhotos.length > 0 && (
        <Section tone="default">
          <Container>
            <Eyebrow>Model Homes</Eyebrow>
            <h2 className="mb-3 text-blue">
              Inside {community.name} <em className="italic">homes</em>
            </h2>
            <p className="max-w-[42rem] text-gray-dark mb-10">
              Model homes photographed by Natalie Pilkinton.
            </p>
            <CommunityPhotoGrid photos={gallery.interiorPhotos} />
            <div className="mt-6">
              <PhotoCredit name="Natalie Pilkinton" />
            </div>
          </Container>
        </Section>
      )}

      {/* Builders & Current Promotions */}
      <BuildersInCommunity community={community} />

      {/* Amenities */}
      <Section tone="beige">
        <Container>
          <Eyebrow>Lifestyle</Eyebrow>
          <h2 className="mb-8 text-blue">
            Community <em className="italic">amenities</em>
          </h2>
          <ul className="m-0 p-0 list-none grid grid-cols-2 max-md:grid-cols-1 gap-x-12 gap-y-4 max-w-[56rem]">
            {community.amenities.map((amenity) => (
              <li key={amenity} className="border-t border-gray-light pt-4 text-gray-dark leading-relaxed">
                {amenity}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Ways to make it work */}
      <WaysToMakeItWork variant="full" ctaHref="#tour" />

      {/* Google reviews, YouTube testimonials, Meet Natalie (required order) */}
      <NewHomesTrust />

      {/* Tour form at the bottom */}
      <Section id="tour" tone="accent">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <Eyebrow tone="on-dark">Private Tour</Eyebrow>
              <h2 className="mb-6 text-cream">
                Tour {community.name} with <em className="italic">Natalie</em>
              </h2>
              <p className="text-cream/90 mb-5 leading-relaxed">
                Builders ask you to name your agent the first time you walk into a model. That registration can stick
                for later homes in the same community. Bring Natalie with you, or tell the sales office she is your
                agent before you sign in.
              </p>
              <p className="text-cream/90 mb-8 leading-relaxed">
                In most new-home purchases she represents buyers at no cost to them. The builder pays the buyer&apos;s
                agent compensation. She will confirm that builder&apos;s policy before you visit, compare the sections
                you like, and keep incentives in writing.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href={siteConfig.bookingUrl} external variant="on-blue" size="base">
                  Book a Call
                </Button>
                <Button href={siteConfig.phoneHref} variant="ghost-on-dark" size="base">
                  Natalie: {siteConfig.phone}
                </Button>
              </div>
            </div>
            <div className="bg-cream text-blue p-8 [&_h3]:text-blue [&_p]:text-gray-dark">
              <h3 className="mt-0 mb-4 text-2xl !text-blue">Ask Natalie to schedule the tour</h3>
              <TourCommunityForm
                communityName={community.name}
                resource={community.tourResource ?? `new-homes-${community.slug}`}
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="default">
        <Container className="max-w-[52rem]">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mb-8 text-blue">
            Questions about <em className="italic">{community.name}</em>
          </h2>
          <FAQ items={[...community.faqs, ...financingFaqs]} />
        </Container>
      </Section>

      <Section tone="beige">
        <Container className="max-w-[52rem]">
          <Eyebrow>Verification</Eyebrow>
          <h2 className="mb-4 text-blue">Sources</h2>
          <p className="text-gray-dark mb-6">
            These are the developer, builder, and district pages used for this guide. Natalie does not control those
            sites, and they can change a price or a zone without notice.
          </p>
          <ul className="space-y-2 mb-10 pl-5 text-gray-dark">
            {community.sources.map((source) => (
              <li key={source.url}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue underline underline-offset-4 hover:text-blue-hover"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
          {siblings.length > 0 && (
            <div className="border-t border-gray-light pt-8 mb-8">
              <h3 className="mt-0 mb-4 text-2xl text-blue">More new homes in {city.name}</h3>
              <ul className="list-none p-0 m-0 flex flex-wrap gap-x-8 gap-y-3">
                {siblings.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/new-homes/${city.slug}/${item.slug}`}
                      className="text-blue underline underline-offset-4 hover:text-blue-hover"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <TextActionLink href={`/new-homes/${city.slug}`} arrow="right">
            All {city.name} communities
          </TextActionLink>
        </Container>
      </Section>
      <div className="h-20" aria-hidden />
      <TourWithNatalieBar label={`Tour ${community.name} with Natalie`} />
    </>
  );
}

function CommunityPhotoGrid({ photos }: { photos: CommunityPhoto[] }) {
  return (
    <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
      {photos.map((photo) => (
        <figure key={photo.src} className="m-0 bg-cream border border-gray-light">
          <div className="relative w-full overflow-hidden bg-beige" style={{ aspectRatio: "3 / 2" }}>
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="px-4 py-3 text-sm text-blue">
            <span className="block leading-snug">{photo.alt}</span>
            {photo.creditName ? <span className="mt-1 block text-xs text-slate">Photo: {photo.creditName}</span> : null}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
