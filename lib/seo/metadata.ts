import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/navigation";
import { isPlaceholderPath } from "@/lib/seo/placeholders";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Alt text for the Open Graph and Twitter image. */
  imageAlt?: string;
  /** Keep the page out of search results (e.g. a placeholder awaiting real content). */
  noindex?: boolean;
  /**
   * Keep this title when it is already 50 to 60 characters.
   * Titles outside that window are still fitted.
   */
  absoluteTitle?: boolean;
};

const TITLE_MIN = 50;
const TITLE_MAX = 60;
const NAME_SUFFIX = " | Natalie Pilkinton";
const REALTOR_SUFFIX = " | Natalie Pilkinton, REALTOR";

const DESCRIPTION_TAILS = [
  " Call or text Natalie Pilkinton at (832) 981-5271.",
  " Natalie Pilkinton is a Spring, TX REALTOR with HomeRock Realty.",
  " She serves Spring and Greater Houston, north of I-10.",
];

/** Short true closers used only when a description is still under 140 characters. */
const DESCRIPTION_PADS = [
  " Her Texas real estate license is TREC 744998.",
  " She holds Texas license TREC 744998.",
  " She works at HomeRock Realty.",
  " Call or text (832) 981-5271.",
  " She is based in Spring, TX.",
  " Call (832) 981-5271.",
  " She is a REALTOR.",
  " Call Natalie.",
];

function trimWords(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const space = slice.lastIndexOf(" ");
  const cut = space >= 24 ? slice.slice(0, space) : slice;
  return cut.replace(/[\s,;:|–—-]+$/u, "");
}

function stripBrand(title: string): string {
  return title
    .replace(/\s*\|\s*Natalie Pilkinton,\s*REALTOR$/i, "")
    .replace(/\s*\|\s*Natalie Pilkinton\s*[-|]\s*HomeRock Realty$/i, "")
    .replace(/\s*\|\s*HomeRock Realty$/i, "")
    .replace(/\s*\|\s*Natalie Pilkinton$/i, "")
    .replace(/\s*\|\s*Natalie$/i, "")
    .trim();
}

function extendBranded(topic: string): string {
  let next = topic;
  if (!/Spring|Houston/i.test(next)) {
    const withPlace = `${next}, Spring TX`;
    if (withPlace.length <= TITLE_MAX) next = withPlace;
  }
  if (next.length < TITLE_MIN && !/REALTOR/i.test(next)) {
    const withRealtor = `${next}, REALTOR`;
    if (withRealtor.length <= TITLE_MAX) next = withRealtor;
  }
  if (next.length < TITLE_MIN && !/HomeRock/i.test(next)) {
    const withBrokerage = `${next} | HomeRock`;
    if (withBrokerage.length <= TITLE_MAX) next = withBrokerage;
  }
  return next.length <= TITLE_MAX ? next : trimWords(next, TITLE_MAX);
}

/**
 * Fits a page title to about 50-60 characters and keeps Natalie in the title
 * when there is room. Does not invent a new topic.
 */
export function fitTitle(raw: string, absolute = false): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (absolute && clean.length >= TITLE_MIN && clean.length <= TITLE_MAX) return clean;

  const topic = stripBrand(clean);
  if (/Natalie Pilkinton/i.test(topic)) {
    if (topic.length > TITLE_MAX) return trimWords(topic, TITLE_MAX);
    if (topic.length >= TITLE_MIN) return topic;
    return extendBranded(topic);
  }

  if (topic.length >= TITLE_MIN && topic.length <= TITLE_MAX) return topic;

  if (topic.length > TITLE_MAX - NAME_SUFFIX.length) {
    if (topic.length <= TITLE_MAX) return `${topic} | Natalie`.length <= TITLE_MAX ? `${topic} | Natalie` : topic;
    return `${trimWords(topic, TITLE_MAX - NAME_SUFFIX.length)}${NAME_SUFFIX}`;
  }

  const named = `${topic}${NAME_SUFFIX}`;
  if (named.length >= TITLE_MIN && named.length <= TITLE_MAX) return named;
  if (named.length < TITLE_MIN) {
    const longer = `${topic}${REALTOR_SUFFIX}`;
    if (longer.length <= TITLE_MAX) return longer;
    return named;
  }
  return `${trimWords(topic, TITLE_MAX - NAME_SUFFIX.length)}${NAME_SUFFIX}`;
}

function tidyDescription(text: string): string {
  return text
    .replace(/\.{2,}/g, ".")
    .replace(/\s+\./g, ".")
    .replace(/[\s,;:]+$/g, "")
    .trim();
}

function trimDescription(clean: string): string {
  const sentences = clean.split(/(?<=[.!?])\s+/);
  let built = "";
  for (const sentence of sentences) {
    const next = built ? `${built} ${sentence}` : sentence;
    if (next.length > 160) break;
    built = next;
  }
  if (built.length >= 140 && built.length <= 160) return tidyDescription(built);

  const slice = clean.slice(0, 157);
  const breakAt = Math.max(slice.lastIndexOf(", "), slice.lastIndexOf("; "), slice.lastIndexOf(": "));
  const space = slice.lastIndexOf(" ");
  const cutAt = breakAt >= 90 ? breakAt : space >= 80 ? space : slice.length;
  let cut = tidyDescription(slice.slice(0, cutAt));
  if (cut.length >= 25 && !/[.!?]$/.test(cut)) cut = `${cut}.`;
  return cut.length > 160 ? tidyDescription(cut.slice(0, 160)) : cut;
}

function descriptionScore(text: string): number {
  if (text.length > 160 || text.length < 25) return -1;
  if (text.length >= 140) return 1000 + text.length;
  return text.length;
}

/** Keep meta descriptions inside 140 to 160 characters when the words already on the page allow it. */
export function fitMetaDescription(text: string): string {
  const clean = tidyDescription(text.replace(/\s+/g, " ").trim());
  const base = clean.length > 160 ? trimDescription(clean) : clean;
  if (base.length >= 140 && base.length <= 160) return base;

  const hasPhone = base.includes("(832) 981-5271");
  const hasName = /Natalie Pilkinton/i.test(base);
  let best = base;
  for (const tail of DESCRIPTION_TAILS) {
    if (hasPhone && tail.includes("(832)")) continue;
    if (hasName && tail.includes("Natalie Pilkinton")) continue;
    const next = `${best}${tail}`.replace(/\s+/g, " ").trim();
    if (next.length > 160) continue;
    if (descriptionScore(next) > descriptionScore(best)) best = next;
  }
  if (best.length < 140) {
    for (const tail of DESCRIPTION_TAILS) {
      if (best.includes(tail.trim())) continue;
      if (best.includes("(832) 981-5271") && tail.includes("(832)")) continue;
      const next = `${best}${tail}`.replace(/\s+/g, " ").trim();
      if (descriptionScore(next) > descriptionScore(best)) best = next;
    }
  }
  if (best.length < 140) {
    const hasPhone = best.includes("(832) 981-5271");
    let chosen = best;
    let chosenDistance = Math.abs(150 - best.length);
    for (const pad of DESCRIPTION_PADS) {
      if (hasPhone && pad.includes("(832)")) continue;
      if (best.includes("744998") && pad.includes("744998")) continue;
      if (/HomeRock/i.test(best) && /HomeRock/i.test(pad)) continue;
      if (/Spring/i.test(best) && /Spring/i.test(pad)) continue;
      if (/REALTOR/i.test(best) && /REALTOR/i.test(pad)) continue;
      const next = tidyDescription(`${best}${pad}`);
      if (next.length > 160 || next.length < 25) continue;
      const distance = next.length >= 140 ? Math.abs(150 - next.length) : 1000 + (140 - next.length);
      if (distance < chosenDistance) {
        chosen = next;
        chosenDistance = distance;
      }
    }
    best = chosen;
  }
  return best.length > 160 ? trimDescription(best) : tidyDescription(best);
}

function canonicalPath(path: string) {
  const withLead = path.startsWith("/") ? path : `/${path}`;
  if (withLead.length > 1 && withLead.endsWith("/")) return withLead.slice(0, -1);
  return withLead;
}

/** Builds consistent per-page title, description, canonical, Open Graph, and Twitter metadata. */
export function buildMetadata({
  title,
  description,
  path,
  image,
  imageAlt,
  noindex = false,
  absoluteTitle = false,
}: PageMetadataInput): Metadata {
  const url = `${siteConfig.siteUrl}${canonicalPath(path)}`;
  const hidden = noindex || isPlaceholderPath(path);
  const ogImage = image ?? siteConfig.headshotUrl;
  const summary = fitMetaDescription(description);
  const fittedTitle = fitTitle(title, absoluteTitle);
  const alt = imageAlt ?? `${siteConfig.name}, Spring TX REALTOR with ${siteConfig.brand}`;

  return {
    title: { absolute: fittedTitle },
    description: summary,
    alternates: { canonical: url },
    robots: {
      index: !hidden,
      follow: true,
      googleBot: { index: !hidden, follow: true },
    },
    openGraph: {
      title: fittedTitle,
      description: summary,
      url,
      siteName: `${siteConfig.name} | ${siteConfig.brand}`,
      images: [{ url: ogImage, alt }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fittedTitle,
      description: summary,
      images: [ogImage],
    },
  };
}
