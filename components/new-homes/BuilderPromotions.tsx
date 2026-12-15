import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { PhotoCredit } from "@/components/new-homes/PhotoCredit";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { builderHomePhoto } from "@/lib/data/builderHomePhotos";
import { builderLinkNames, builderPagePath } from "@/lib/data/builderPages";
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

function linkBuilderDetail(detail: string) {
  const names = builderLinkNames().filter((name) => detail.includes(name));
  if (names.length === 0) return detail;
  const pattern = new RegExp(names.map(escapeRegExp).join("|"), "g");
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of detail.matchAll(pattern)) {
    const name = match[0];
    const index = match.index ?? 0;
    const before = detail[index - 1];
    const after = detail[index + name.length];
    if (isNameChar(before) || isNameChar(after)) continue;
    const href = builderPagePath(name);
    if (!href) continue;
    if (index > cursor) parts.push(detail.slice(cursor, index));
    parts.push(
      <Link key={`${name}-${index}`} href={href} className="font-semibold text-blue">
        {name}
      </Link>,
    );
    cursor = index + name.length;
  }
  if (cursor === 0) return detail;
  if (cursor < detail.length) parts.push(detail.slice(cursor));
  return parts;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isNameChar(value: string | undefined) {
  return Boolean(value && /[A-Za-z0-9]/.test(value));
}

export function incentivesAvailable(slug: string) {
  return promosForCommunity(slug).length > 0;
}

function IncentiveBlock({ promo }: { promo: BuilderPromo }) {
  return (
    <div className="mt-md rounded-xs bg-cream p-md">
      <p className="mb-xs text-xs font-semibold uppercase tracking-[0.12em] text-blue">Current incentive</p>
      <p className="mb-sm text-navy">{promo.text}</p>
      {promo.expires && <p className="mb-sm text-sm font-semibold text-navy">Ends: {promo.expires}</p>}
      <a href={promo.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-blue">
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
    <section className="bg-white py-3xl">
      <Container>
        <h2 className="mt-0">Builders in {community.name}</h2>
        <p className="text-sm font-semibold text-navy">Last checked: {lastCheckedLabel(community.slug)}</p>
        <div className="grid grid-cols-2 gap-md max-md:grid-cols-1">
          {community.builders.map((builder) => {
            const promos = promosForBuilder(community.slug, builder.name);
            const photo = builderHomePhoto(community.slug, builder.name);
            const builderHref = builderPagePath(builder.name);
            return (
              <article
                key={builder.name}
                id={builder.id}
                className={
                  photo
                    ? "overflow-hidden rounded-xs border border-gray-light bg-white"
                    : "rounded-xs border border-gray-light bg-white p-lg"
                }
              >
                {photo ? (
                  <figure className="m-0">
                    <div className="relative w-full bg-cream" style={{ aspectRatio: "3 / 2" }}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 767px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="px-lg pt-sm">
                      <PhotoCredit name={photo.creditName} url={photo.creditUrl} />
                    </figcaption>
                  </figure>
                ) : null}
                <div className={photo ? "px-lg pb-lg" : undefined}>
                  <h3 className={photo ? "mb-sm mt-sm text-xl" : "mb-sm mt-0 text-xl"}>
                    {builderHref ? (
                      <Link href={builderHref} className="underline underline-offset-4">
                        {builder.name}
                      </Link>
                    ) : (
                      builder.name
                    )}
                  </h3>
                  <p className="mb-0 text-gray-dark">{linkBuilderDetail(builder.detail)}</p>
                  {promos.map((promo) => (
                    <IncentiveBlock key={promo.text.slice(0, 40)} promo={promo} />
                  ))}
                </div>
              </article>
            );
          })}
          {extras.map((promo) => (
            <article key={promo.text.slice(0, 40)} className="rounded-xs border border-gray-light bg-white p-lg">
              <h3 className="mb-sm mt-0 text-xl">{promo.builder}</h3>
              <p className="mb-0 text-gray-dark">Published incentive for this community. This name is not one of the home-builder cards above.</p>
              <IncentiveBlock promo={promo} />
            </article>
          ))}
        </div>
        {!hasPromos && (
          <div className="mt-lg max-w-[40rem] rounded-xs border border-blue bg-cream p-lg">
            <p className="text-lg font-semibold text-navy">Ask Natalie about current incentives</p>
            <p className="text-gray-dark">
              No current promotion was printed on an official builder page for {community.name} when this list was checked.
            </p>
            <div className="flex flex-wrap gap-sm">
              <Button href="#tour">Tour with Natalie</Button>
              <Button href={siteConfig.phoneHref} variant="secondary">
                Call or text
              </Button>
            </div>
          </div>
        )}
        <p className="mt-lg mb-0 max-w-[46rem] text-sm text-gray-dark">{promoDisclaimer}</p>
      </Container>
    </section>
  );
}
