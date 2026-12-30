import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { RelocationGuideOffer } from "@/components/relocation/RelocationGuideOffer";
import { RelocationHero } from "@/components/relocation/RelocationHero";
import { NewHomesTrust } from "@/components/new-homes/NewHomesTrust";
import { TourCommunityForm } from "@/components/new-homes/TourCommunityForm";
import { WaysToMakeItWork } from "@/components/new-homes/WaysToMakeItWork";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import type { RelocationCity } from "@/lib/content/relocation";
import { relocationCities, relocationCorporatePath, relocationHubPath } from "@/lib/content/relocation";
import { siteConfig } from "@/lib/data/navigation";

export function MovingToCity({ city }: { city: RelocationCity }) {
  const others = relocationCities.filter((item) => item.slug !== city.slug);

  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Home Buyers", path: "/buyers" },
          { name: "Relocation", path: relocationHubPath },
          { name: `Moving to ${city.name}`, path: city.path },
        ]}
      />
      <RelocationHero
        eyebrow={`${city.name}, TX`}
        title={`Moving to ${city.name}`}
        subheading={`Natalie Pilkinton helps people move to ${city.name}. Call or text Natalie at ${siteConfig.phone}. She is a REALTOR, not a lender.`}
        photo={city.photo}
      >
        <div className="mb-md flex flex-wrap gap-sm">
          <Button href={siteConfig.phoneHref} variant="on-blue" size="small">
            Call or text Natalie
          </Button>
          <Button href="#relocation-guide" variant="on-blue" size="small">
            Free relocation guide
          </Button>
          <Button href="#tour" variant="on-blue" size="small">
            Tour with Natalie
          </Button>
        </div>
      </RelocationHero>

      <Section>
        <Container className="max-w-[48rem]">
          <h2>Overview</h2>
          {city.overview.map((paragraph) => (
            <p key={paragraph} className="text-gray-dark">
              {paragraph}
            </p>
          ))}
          <h2>Commute notes</h2>
          {city.commute.map((paragraph) => (
            <p key={paragraph} className="text-gray-dark">
              {paragraph}
            </p>
          ))}
          <h2>Lifestyle</h2>
          {city.lifestyle.map((paragraph) => (
            <p key={paragraph} className="text-gray-dark">
              {paragraph}
            </p>
          ))}
          <h2>School districts</h2>
          {city.districts.length > 0 ? (
            <ul className="text-gray-dark">
              {city.districts.map((district) => (
                <li key={district}>{district}</li>
              ))}
            </ul>
          ) : null}
          {city.schools.map((paragraph) => (
            <p key={paragraph} className="text-gray-dark">
              {paragraph}
            </p>
          ))}
          <h2>New construction</h2>
          {city.newHomesPath ? (
            <>
              <p className="text-gray-dark">
                New homes that {city.name} buyers ask about are on the {city.name} new-construction page. Prices,
                incentives, and school zones on those pages can change. Confirm them before you sign a builder contract.
              </p>
              <div className="flex flex-wrap gap-sm">
                <Button href={city.newHomesPath}>New homes in {city.name}</Button>
                <Button href="/new-homes" variant="secondary">
                  All new homes
                </Button>
              </div>
              {city.communityLinks && city.communityLinks.length > 0 ? (
                <ul className="text-gray-dark">
                  {city.communityLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="font-semibold text-blue underline underline-offset-2">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </>
          ) : (
            <>
              <p className="text-gray-dark">
                This site does not have a new-construction page named The Woodlands. Nearby pages cover Spring and
                Conroe. The Woodlands Hills is a Howard Hughes community in Conroe. It is not The Woodlands.
              </p>
              <ul className="text-gray-dark">
                <li>
                  <Link href="/new-homes/spring" className="font-semibold text-blue underline underline-offset-2">
                    New homes in Spring
                  </Link>
                </li>
                <li>
                  <Link href="/new-homes/conroe" className="font-semibold text-blue underline underline-offset-2">
                    New homes in Conroe
                  </Link>
                </li>
                <li>
                  <Link href="/new-homes/conroe/the-woodlands-hills" className="font-semibold text-blue underline underline-offset-2">
                    The Woodlands Hills, a Conroe community
                  </Link>
                </li>
                <li>
                  <Link href="/new-homes" className="font-semibold text-blue underline underline-offset-2">
                    All new homes
                  </Link>
                </li>
              </ul>
              <p className="text-gray-dark">Ask Natalie which communities match a Woodlands search.</p>
            </>
          )}
        </Container>
      </Section>

      <RelocationGuideOffer sourcePath={city.path} />

      <WaysToMakeItWork variant="short" ctaHref="#tour" />

      <NewHomesTrust />

      <Section id="tour" tone="accent" className="scroll-mt-28">
        <Container>
          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-xl items-start">
            <div>
              <h2>Tour homes in {city.name} with Natalie</h2>
              <p>
                Tell her which neighborhoods you want to see, or ask her to choose a first set from a virtual tour.
                She works with the lender you choose.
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
            <div className="border border-gray-light bg-white text-navy rounded-none p-lg [&_h3]:text-navy [&_p]:text-navy">
              <h3 className="mt-0 text-navy">Ask Natalie to schedule the tour</h3>
              <TourCommunityForm communityName={`homes in ${city.name}`} resource={`relocation-${city.slug}`} />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <h2>More relocation pages</h2>
          <ul className="flex flex-wrap gap-sm list-none p-0">
            <li>
              <Link
                href={relocationHubPath}
                className="inline-block border-b border-slate/45 pb-1 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-blue hover:border-blue"
              >
                Relocation hub
              </Link>
            </li>
            <li>
              <Link
                href={relocationCorporatePath}
                className="inline-block border-b border-slate/45 pb-1 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-blue hover:border-blue"
              >
                Corporate relocation
              </Link>
            </li>
            {others.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.path}
                  className="inline-block border-b border-slate/45 pb-1 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-blue hover:border-blue"
                >
                  Moving to {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
