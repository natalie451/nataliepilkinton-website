import Image from "next/image";
import Link from "next/link";
import { PhotoCredit } from "@/components/new-homes/PhotoCredit";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Editorial";
import { builderHomePhoto } from "@/lib/data/builderHomePhotos";
import { builderPagePath } from "@/lib/data/builderPages";
import { siteConfig } from "@/lib/data/navigation";
import type { NewHomeCommunity } from "@/lib/data/newHomes";
import {
  lastCheckedLabel,
  promoDisclaimer,
  promosForBuilder,
  promosForCommunity,
  unmatchedPromos,
  type BuilderPromo,
} from "@/lib/data/builderPromotions";

export function incentivesAvailable(slug: string) {
  return promosForCommunity(slug).length > 0;
}

function IncentiveBlock({ promo }: { promo: BuilderPromo }) {
  return (
    <div className="mt-5 border-l-2 border-blue bg-beige p-5">
      <p className="mb-2 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-slate">Current incentive</p>
      <p className="mb-2 text-blue leading-relaxed">{promo.text}</p>
      {promo.expires && <p className="mb-2 text-sm font-medium text-blue">Ends: {promo.expires}</p>}
      <a
        href={promo.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs font-medium uppercase tracking-[0.12em] text-blue underline underline-offset-4 hover:text-blue-hover"
      >
        {promo.sourceLabel}
      </a>
    </div>
  );
}

/** Builder cards with that builder's current incentive inside the card. */
export function BuildersInCommunity({ community }: { community: NewHomeCommunity }) {
  const extras = unmatchedPromos(
    community.slug,
    community.builders.map((builder) => builder.name),
  );
  const hasPromos = incentivesAvailable(community.slug);

  return (
    <section className="bg-cream py-3xl">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <Eyebrow>Home Builders</Eyebrow>
            <h2 className="mt-0 mb-0 text-blue">
              Builders in <em className="italic">{community.name}</em>
            </h2>
          </div>
          <p className="m-0 text-xs font-medium uppercase tracking-[0.14em] text-slate">
            Last checked: {lastCheckedLabel(community.slug)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 max-md:grid-cols-1">
          {community.builders.map((builder) => {
            const promos = promosForBuilder(community.slug, builder.name);
            const photo = builderHomePhoto(community.slug, builder.name);
            const builderHref = builderPagePath(builder.name);
            return (
              <article
                key={builder.name}
                id={builder.id}
                className="flex flex-col border border-gray-light bg-white"
              >
                {photo ? (
                  <figure className="m-0">
                    <div className="relative w-full bg-beige" style={{ aspectRatio: "3 / 2" }}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 767px) 100vw, 48vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-6 pt-3">
                      <PhotoCredit name={photo.creditName} url={photo.creditUrl} />
                    </figcaption>
                  </figure>
                ) : null}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="mb-3 mt-0 text-2xl text-blue">
                    {builderHref ? (
                      <Link href={builderHref} className="underline underline-offset-4 hover:text-blue-hover">
                        {builder.name}
                      </Link>
                    ) : (
                      builder.name
                    )}
                  </h3>
                  <p className="mb-0 text-gray-dark leading-relaxed">{builder.detail}</p>
                  {promos.map((promo) => (
                    <IncentiveBlock key={promo.text.slice(0, 40)} promo={promo} />
                  ))}
                </div>
              </article>
            );
          })}
          {extras.map((promo) => (
            <article key={promo.text.slice(0, 40)} className="border border-gray-light bg-white p-6">
              <h3 className="mb-3 mt-0 text-2xl text-blue">{promo.builder}</h3>
              <p className="mb-0 text-gray-dark">
                Published incentive for this community. This name is not one of the home-builder cards above.
              </p>
              <IncentiveBlock promo={promo} />
            </article>
          ))}
        </div>

        {!hasPromos && (
          <div className="mt-10 max-w-[42rem] border-l-2 border-blue bg-beige p-7">
            <p className="font-serif text-2xl text-blue mb-2">Ask Natalie about current incentives</p>
            <p className="text-gray-dark mb-5">
              No current promotion was printed on an official builder page for {community.name} when this list was checked.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="#tour" size="small">Tour with Natalie</Button>
              <Button href={siteConfig.phoneHref} variant="secondary" size="small">
                Natalie: {siteConfig.phone}
              </Button>
            </div>
          </div>
        )}
        <p className="mt-10 mb-0 max-w-[48rem] text-sm text-slate">{promoDisclaimer}</p>
      </Container>
    </section>
  );
}
