import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Editorial";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PodcastYoutubeActions } from "@/components/podcast/PodcastYoutubeActions";
import { podcastShow } from "@/lib/data/podcast";
import { episodeLabel, getPodcastEpisodeIndex } from "@/lib/content/podcastEpisodes";
import { buildMetadata } from "@/lib/seo/metadata";
import { jsonLdScriptProps } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/data/navigation";

export const metadata: Metadata = buildMetadata({
  title: "Sugar, Spice & Spirits",
  description:
    "Where Happy Hour Meets Hustle. Real conversations about entrepreneurship, business, real estate and navigating life as Gen X. Hosted by Natalie Pilkinton, Mindy Price and Kelly Williams.",
  path: "/podcast",
});

export default function PodcastPage() {
  const episodes = getPodcastEpisodeIndex();
  const latest = episodes[0];
  const showUrl = `${siteConfig.siteUrl}/podcast`;

  const podcastSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "PodcastSeries",
        name: podcastShow.name,
        url: showUrl,
        description:
          "Where Happy Hour Meets Hustle. Real conversations about entrepreneurship, business, real estate and navigating life as Gen X. Hosted by Natalie Pilkinton, Mindy Price and Kelly Williams.",
        webFeed: podcastShow.rssUrl,
        image: siteConfig.headshotUrl,
        author: { "@type": "Person", name: siteConfig.name, url: siteConfig.siteUrl },
        sameAs: [podcastShow.channelUrl, podcastShow.spotifyUrl, podcastShow.appleUrl, podcastShow.podbeanUrl],
      },
      {
        "@type": "ItemList",
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        numberOfItems: episodes.length,
        itemListElement: episodes.map((episode, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: episode.title,
          url: `${showUrl}/${episode.slug}`,
        })),
      },
    ],
  };

  return (
    <>
      <script {...jsonLdScriptProps(podcastSchema)} />
      <BreadcrumbBar items={[{ name: "Podcast", path: "/podcast" }]} />

      <section className="border-b border-gray-light bg-cream text-blue" aria-labelledby="podcast-title">
        <Container className="pb-md pt-sm md:py-2xl">
          <h1 id="podcast-title" className="mb-1 max-w-[12em] font-serif font-normal text-[1.65rem] leading-tight text-blue sm:mb-xs sm:max-w-none sm:text-5xl">
            Sugar, Spice & Spirits
          </h1>
          <p className="mb-2 font-serif italic text-base leading-snug text-blue sm:mb-sm sm:text-lg md:text-2xl">Where Happy Hour Meets Hustle</p>
          <p className="mb-1 max-w-[40rem] text-sm leading-snug text-gray-dark sm:mb-xs sm:text-base md:text-lg">
            Real conversations about entrepreneurship, business, real estate and navigating life as Gen X.
          </p>
          <p className="mb-sm max-w-[40rem] text-sm leading-snug text-gray-dark sm:text-base">
            Hosted by Natalie Pilkinton, Mindy Price and Kelly Williams.
          </p>
          <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 md:grid-cols-4 md:gap-sm">
            {(
              [
                { href: podcastShow.channelUrl, label: "Watch on YouTube" },
                { href: podcastShow.spotifyUrl, label: "Listen on Spotify" },
                { href: podcastShow.appleUrl, label: "Apple Podcasts" },
                { href: podcastShow.podbeanUrl, label: "Listen on Podbean" },
              ] as const
            ).map((link) => (
              <li key={link.label} className="flex min-w-0">
                <Button
                  href={link.href}
                  external
                  variant="secondary"
                  size="small"
                  className="h-full w-full whitespace-nowrap px-2 text-center text-[13px] leading-none sm:px-sm sm:text-sm"
                >
                  {link.label}
                </Button>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-gray-light bg-cream text-blue" aria-labelledby="latest-episode">
        <Container className="py-lg md:py-2xl">
          {latest ? (
            <>
              <Eyebrow className="mb-4">Latest Episode</Eyebrow>
              <h2 id="latest-episode" className="mb-xs max-w-[28ch] text-2xl text-blue md:text-3xl">
                {latest.title}
              </h2>
              <p className="mb-md text-sm font-semibold leading-snug text-blue">
                {[episodeLabel(latest.episodeNumber), latest.publishedLabel].filter(Boolean).join(" · ")}
              </p>
              {latest.youtubeId ? (
                <div className="relative mb-md aspect-video w-full max-w-[48rem] overflow-hidden rounded-xs bg-blue">
                  <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${latest.youtubeId}`}
                    title={latest.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              ) : null}
              <p className="mb-0">
                <Link href={`/podcast/${latest.slug}`} className="font-semibold text-blue underline underline-offset-2">
                  Read this episode
                </Link>
              </p>
            </>
          ) : null}
        </Container>
      </section>

      <section className="border-y border-gray-light bg-beige text-blue">
        <Container className="py-md md:py-lg">
          <p className="mb-0 font-serif text-lg italic leading-snug text-blue md:text-xl">
            New Episodes Every Wednesday. Subscribe so you never miss an episode.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <h2>Episodes</h2>
          <p className="max-w-[42rem] text-gray-dark mb-xl">
            Newest first. Each page has a short summary and the full transcript. When the episode is on YouTube, the player is at the top.
          </p>
          <ul className="list-none p-0 m-0 divide-y divide-gray-light border-y border-gray-light">
            {episodes.map((episode, index) => {
              const label = episodeLabel(episode.episodeNumber);
              return (
                <li key={episode.slug}>
                  <Link
                    href={`/podcast/${episode.slug}`}
                    className="group flex flex-col gap-md py-md text-navy hover:text-blue sm:flex-row sm:items-start"
                  >
                    {episode.youtubeId ? (
                      <span className="relative block aspect-video w-full shrink-0 overflow-hidden rounded-xs bg-blue sm:w-40">
                        <Image
                          src={`https://i.ytimg.com/vi/${episode.youtubeId}/hqdefault.jpg`}
                          alt={`Video thumbnail: ${episode.title}`}
                          fill
                          sizes="(min-width: 640px) 160px, 100vw"
                          preload={index === 0}
                          className="object-cover"
                        />
                      </span>
                    ) : (
                      <span className="hidden sm:flex aspect-video w-40 shrink-0 items-center justify-center rounded-xs bg-cream text-xs font-semibold uppercase tracking-[0.08em] text-navy">
                        Transcript
                      </span>
                    )}
                    <span className="flex min-w-0 flex-col">
                      <span className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate">
                        {[label, episode.publishedLabel].filter(Boolean).join(" · ")}
                      </span>
                      <span className="mt-xs font-serif text-xl font-normal text-blue group-hover:underline underline-offset-4">{episode.title}</span>
                      <span className="mt-xs text-sm leading-relaxed text-gray-dark">{episode.summary}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <section className="bg-blue text-cream">
        <Container className="py-2xl">
          <h2 className="text-cream">Watch the show on YouTube</h2>
          <p className="max-w-[40rem] text-cream mb-lg">
            New episodes of Sugar Spice and Spirits are posted on the YouTube channel. Subscribe there so you do not miss one.
          </p>
          <PodcastYoutubeActions watchVariant="on-blue" subscribeVariant="on-blue" />
        </Container>
      </section>
    </>
  );
}
