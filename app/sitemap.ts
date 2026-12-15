import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/navigation";
import { blogCategories } from "@/lib/content/blog";
import { getAllBlogFilePosts } from "@/lib/content/blogFiles";
import { marketUpdates } from "@/lib/content/market-updates";
import { getListingSlugs } from "@/lib/listings";
import { getPodcastEpisodeIndex } from "@/lib/content/podcastEpisodes";
import { isPlaceholderPath } from "@/lib/seo/placeholders";
import { builderPages } from "@/lib/data/builderPages";
import { newHomeLastModified, newHomePaths } from "@/lib/data/newHomes";
import { joinTeamContentDate } from "@/lib/content/joinTeam";
import { relocationPublicPaths } from "@/lib/content/relocation";

const staticPaths = [
  "/",
  "/about",
  "/booking",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/webinar",

  "/buyers",
  "/buyers/free-home-list",
  "/buyers/first-time-buyers",
  "/buyers/how-much-money-to-buy-a-house-houston",
  "/buyers/closing-costs-texas",
  "/buyers/credit",
  "/buyers/financing",
  "/buyers/new-construction",
  "/buyers/relocation",
  ...relocationPublicPaths,
  "/buyers/process",
  "/buyers/faq",
  "/buyers/resources",

  "/sellers",
  "/sellers/process",
  "/sellers/pricing",
  "/sellers/marketing",
  "/sellers/home-value",
  "/sellers/staging",
  "/sellers/faq",

  "/investors",
  "/investors/beginner",
  "/investors/passive",
  "/investors/multifamily",
  "/investors/brrrr",
  "/investors/private-lending",
  "/investors/dscr-loans-texas",
  "/investors/dscr-calculator",
  "/investors/dscr-lenders-texas",
  "/investors/case-studies",
  "/investors/vendors",
  "/lenders/brian-lupton",
  "/lenders/brian-lupton/get-started",
  "/vendor-sponsorship",
  "/vendor-sponsorship/advertise-to-investors",

  "/join-my-team",
  "/referral-agent",
  "/podcast",
  "/realtors",
  "/realtors/join",
  "/realtors/agent-attraction",
  "/realtors/coaching",
  "/realtors/training",

  "/market-updates",

  "/resources",
  "/resources/guides",
  "/resources/calculators",
  "/resources/downloads",
  "/resources/checklists",
  "/resources/checklists/home-buyer-checklist",
  "/resources/checklists/pre-sale-checklist",
  "/resources/templates",

  "/blog",
  "/listings",
];

/** "August 5, 2026" → Date, or undefined when the text isn't a date. */
function parseDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const isoDate = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const isoInstant = /^\d{4}-\d{2}-\d{2}T/.test(value);
  const ms = Date.parse(isoDate ? `${value}T12:00:00Z` : isoInstant ? value : `${value} 12:00 UTC`);
  return Number.isNaN(ms) ? undefined : new Date(ms);
}

type Entry = { path: string; lastModified?: Date };

export default function sitemap(): MetadataRoute.Sitemap {
  // lastModified is only set where a real content date exists; a build timestamp
  // on every URL tells search engines nothing and gets ignored.
  const staticContentDates: Record<string, string> = {
    "/join-my-team": joinTeamContentDate,
    "/investors/dscr-loans-texas": "2026-12-12",
    "/investors/dscr-calculator": "2026-12-12",
    "/investors/dscr-lenders-texas": "2026-12-12",
    "/vendor-sponsorship/advertise-to-investors": "2026-12-11",
    "/lenders/brian-lupton": "2026-12-12",
    "/lenders/brian-lupton/get-started": "2026-12-12",
  };

  const entries: Entry[] = [
    ...staticPaths.map((path) => ({ path, lastModified: parseDate(staticContentDates[path]) })),
    ...newHomePaths().map((path) => ({ path, lastModified: parseDate(newHomeLastModified(path)) })),
    ...builderPages.map((builder) => ({
      path: `/new-homes/builders/${builder.slug}`,
      lastModified: parseDate(builder.lastChecked === "Dec 15, 2026" ? "2026-12-15" : newHomeLastModified(`/new-homes/builders/${builder.slug}`)),
    })),
    ...blogCategories.map((category) => ({ path: `/blog/${category}` })),
    ...getAllBlogFilePosts().map((post) => ({
      path: `/blog/${post.category}/${post.slug}`,
      lastModified: parseDate(post.date),
    })),
    ...marketUpdates.map((update) => ({
      path: `/market-updates/${update.slug}`,
      lastModified: parseDate(update.date),
    })),
    ...getListingSlugs().map((slug) => ({ path: `/listings/${slug}` })),
    ...getPodcastEpisodeIndex().map((episode) => ({
      path: `/podcast/${episode.slug}`,
      lastModified: parseDate(episode.published ?? undefined),
    })),
  ];

  return entries
    .filter((entry) => !isPlaceholderPath(entry.path))
    .map((entry) => ({
      url: `${siteConfig.siteUrl}${entry.path}`,
      ...(entry.lastModified ? { lastModified: entry.lastModified } : {}),
    }));
}
