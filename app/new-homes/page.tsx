import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Editorial";
import { CommunityPhotoCard } from "@/components/new-homes/CommunityPhotoCard";
import { PhotoCredit } from "@/components/new-homes/PhotoCredit";
import { TourWithNatalieBar } from "@/components/new-homes/TourWithNatalieBar";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/data/navigation";
import { getCommunityGallery } from "@/lib/data/newHomePhotos";
import { communitiesForCity, getNewHomeCity, newHomeCommunities, newHomeRegions } from "@/lib/data/newHomes";

export const metadata: Metadata = buildMetadata({
  title: "New Homes in Greater Houston",
  description:
    "New homes across Greater Houston: Conroe, Katy, Fulshear, Missouri City, Manvel, and Sugar Land. Tour with Natalie before the builder registers you.",
  path: "/new-homes",
  image: "/new-homes/bridgeland/hero.webp",
});

const mosaicSlugs = ["bridgeland", "artavia", "the-highlands", "fairwater"] as const;

export default function NewHomesPage() {
  const mosaic = mosaicSlugs
    .map((slug) => {
      const gallery = getCommunityGallery(slug);
      const community = newHomeCommunities.find((item) => item.slug === slug);
      const photo = gallery?.photos[0];
      if (!gallery || !community || !photo) return null;
      return { community, gallery, photo };
    })
    .filter((item) => item !== null);

  return (
    <>
      <BreadcrumbBar items={[{ name: "New Homes", path: "/new-homes" }]} />
      <section className="relative isolate min-h-[82vh] overflow-hidden bg-blue text-cream">
        <div className="absolute inset-0 grid grid-cols-2">
          {mosaic.map((item) => (
            <div key={item.community.slug} className="relative min-h-[40vh]">
              <Image
                src={item.photo.src}
                alt={item.photo.alt}
                fill
                preload={item.community.slug === "bridgeland"}
                sizes="50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a33] via-[#0a1a33]/88 to-[#0a1a33]/35" />
        <Container className="relative z-10 flex min-h-[82vh] flex-col justify-end py-3xl">
          <Eyebrow tone="on-dark" className="mb-5">New construction</Eyebrow>
          <h1 className="mb-5 max-w-[16ch] font-serif font-normal text-cream text-[clamp(2.5rem,1.6rem+2.8vw,4.25rem)] leading-[1.06]">New homes across Greater Houston</h1>
          <p className="mb-8 max-w-[38rem] text-base leading-relaxed text-cream/90">
            North, northwest, Katy and Fulshear, Fort Bend, Manvel, and the east side. Photographs and builder facts come from each community website. Tour with Natalie before a model home registers an agent.
          </p>
          <div className="mb-md flex flex-wrap gap-sm">
            <Button href="#cities" variant="on-blue">See the communities</Button>
            <Button href={siteConfig.bookingUrl} external variant="on-blue">Book a tour call</Button>
          </div>
          <p className="mb-0 text-xs text-cream/85">
            Photos:{" "}
            {mosaic.map((item, index) => (
              <span key={item.community.slug}>
                {index > 0 ? ", " : ""}
                <a href={item.gallery.creditUrl} target="_blank" rel="noopener noreferrer" className="text-cream underline underline-offset-4 hover:text-white">
                  {item.gallery.creditName}
                </a>
              </span>
            ))}
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <h2>Builders</h2>
          <p className="max-w-[46rem] text-gray-dark">
            Toll Brothers and Perry Homes each have a page with the Houston offer checked December 10, 2026, and a link to every community on this site where that builder is listed.
          </p>
          <div className="flex flex-wrap gap-sm">
            <Button href="/new-homes/builders/toll-brothers">Toll Brothers</Button>
            <Button href="/new-homes/builders/perry-homes" variant="secondary">Perry Homes</Button>
          </div>
        </Container>
      </Section>

      <Section id="cities">
        <Container>
          <h2>Pick a community</h2>
          <p className="mb-xl max-w-[46rem] text-gray-dark">
            Register your own agent on the first visit to a model. Builders ask who represents you when you sign in.
            Natalie represents buyers at no cost to them in most cases, because the builder pays the buyer&apos;s agent
            compensation. Call or text {siteConfig.phone}.
          </p>
          <div className="flex flex-col gap-3xl">
            {newHomeRegions.map((region) => {
              const cities = region.citySlugs
                .map((slug) => getNewHomeCity(slug))
                .filter((city) => city !== undefined);
              if (cities.length === 0) return null;
              return (
                <div key={region.name} className="flex flex-col gap-3xl">
                  <p className="mb-0 border-b border-gray-light pb-3 text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-slate">{region.name}</p>
                  {cities.map((city) => {
                    const { primary } = communitiesForCity(city.slug);
                    return (
                      <div key={city.slug}>
                        <div className="mb-lg flex flex-wrap items-end justify-between gap-sm">
                          <div>
                            <p className="mb-xs text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate">{city.headline}</p>
                            <h3 className="mb-0 mt-0 text-3xl">
                              <Link href={`/new-homes/${city.slug}`} className="text-navy hover:text-blue">
                                {city.name}
                              </Link>
                            </h3>
                          </div>
                          <Link href={`/new-homes/${city.slug}`} className="text-sm font-semibold text-blue">
                            {city.name} overview
                          </Link>
                        </div>
                        {primary.length > 0 ? (
                          <div className="grid grid-cols-3 gap-lg max-lg:grid-cols-2 max-sm:grid-cols-1">
                            {primary.map((community) => (
                              <CommunityPhotoCard key={community.slug} community={community} headingLevel={4} />
                            ))}
                          </div>
                        ) : (
                          <p className="mb-0 max-w-[46rem] text-gray-dark">
                            {city.summary}{" "}
                            {city.emptyCommunityLink ? (
                              <Link href={city.emptyCommunityLink.href} className="font-semibold text-blue">
                                {city.emptyCommunityLink.label}.
                              </Link>
                            ) : null}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container className="max-w-[48rem]">
          <h2>What these pages will and will not tell you</h2>
          <p className="text-gray-dark">
            Each community page lists the developer, the builders named on the community site, published price language,
            amenities, and the school information that source actually printed. A &quot;from the $300s&quot; line is the
            builder&apos;s advertising price, not a quote. School zones change when districts redraw maps.
          </p>
          <p className="text-gray-dark">
            Photographs are downloaded from the community site named in the photo credit. If that site had no usable
            photograph, the card says so. Natalie also has a shorter{" "}
            <Link href="/buyers/new-construction" className="font-semibold text-blue">
              new construction buying guide
            </Link>
            .
          </p>
          <PhotoCredit name="Bridgeland" url="https://www.bridgeland.com/" />
          <div className="mt-lg">
            <Button href={siteConfig.bookingUrl} external>
              Book a call with Natalie
            </Button>
          </div>
        </Container>
      </Section>
      <div className="h-28" aria-hidden />
      <TourWithNatalieBar href="#cities" label="Tour a new home with Natalie" />
    </>
  );
}
