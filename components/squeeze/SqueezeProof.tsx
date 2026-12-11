import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Testimonial } from "@/components/sections/Testimonial";
import { bookingTestimonials } from "@/lib/data/testimonials";
import { siteConfig } from "@/lib/data/navigation";
import { natalieBio, testimonialPlaylistUrl } from "@/lib/content/squeeze";

const reviewAuthors = ["Eric Adams", "John E"] as const;

export function SqueezeProof() {
  const reviews = reviewAuthors
    .map((author) => bookingTestimonials.find((item) => item.author === author))
    .filter((item) => item !== undefined);

  return (
    <>
      <Section tone="light" className="py-2xl">
        <Container>
          <h2 className="text-3xl">What clients say</h2>
          <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-lg">
            {reviews.map((review) => (
              <Testimonial key={review.author} {...review} onWhite />
            ))}
          </div>
          <p className="mb-lg">
            <a
              href={siteConfig.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue underline underline-offset-2"
            >
              Read Google reviews
            </a>
          </p>
          <h3 className="text-2xl">Client stories on YouTube</h3>
          <p className="mt-md mb-0">
            <a
              href={testimonialPlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue underline underline-offset-2"
            >
              Watch the Testimonials playlist on YouTube
            </a>
          </p>
        </Container>
      </Section>

      <Section className="py-2xl">
        <Container>
          <div className="grid grid-cols-[12rem_1fr] max-sm:grid-cols-1 items-center gap-lg">
            <Image
              src={siteConfig.headshotUrl}
              alt="Natalie Pilkinton, Houston REALTOR® with HomeRock Realty"
              width={480}
              height={480}
              sizes="12rem"
              className="h-auto w-full max-w-[12rem] rounded-sm"
            />
            <div>
              <h2 className="mt-0 text-3xl">Meet Natalie</h2>
              <p className="text-sm font-semibold uppercase tracking-[0.08em] text-gray-dark mb-xs">Natalie</p>
              <p className="mb-xs">
                <a href={siteConfig.phoneHref} className="font-serif text-3xl font-semibold text-blue">
                  {siteConfig.phone}
                </a>
              </p>
              <p className="mb-md">
                <a href={siteConfig.smsHref} className="font-semibold text-blue underline underline-offset-2">
                  Text {siteConfig.phone}
                </a>
              </p>
              <p className="mb-0 max-w-[40rem] text-gray-dark">{natalieBio}</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
