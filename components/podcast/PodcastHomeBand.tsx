import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow, TextActionLink } from "@/components/ui/Editorial";
import { podcastShow } from "@/lib/data/podcast";

/** Homepage band for the show. Visually separate from the real estate video grid. */
export function PodcastHomeBand() {
  return (
    <section className="bg-beige text-blue border-y border-gray-light">
      <Container className="py-24 max-md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_auto] items-end gap-8">
          <div>
            <Eyebrow>Podcast</Eyebrow>
            <h2 className="text-blue mb-4 max-w-[20ch]">
              Sugar, Spice &amp; <em className="italic">Spirits</em>
            </h2>
            <p className="max-w-[40rem] text-gray-dark mb-0">
              Hosted by Natalie Pilkinton, Mindy Price, and Kelly Williams. Conversations on business, life, and real
              estate. New episodes drop Wednesdays on YouTube.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Button href={podcastShow.subscribeUrl} external variant="primary">
              Watch on YouTube
            </Button>
            <TextActionLink href="/podcast" arrow="up-right">
              See the latest episodes
            </TextActionLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
