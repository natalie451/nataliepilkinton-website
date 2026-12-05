import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/data/navigation";

const allowAll = {
  allow: "/",
  disallow: "/api/",
};

/** Named crawlers, in addition to the * rule that already allows everyone else. */
const namedBots = [
  "Googlebot",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", ...allowAll },
      ...namedBots.map((userAgent) => ({ userAgent, ...allowAll })),
    ],
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
    host: "www.nataliepilkinton.com",
  };
}
