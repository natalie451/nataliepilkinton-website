"use client";

import { useState } from "react";
import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Eyebrow, TextActionLink } from "@/components/ui/Editorial";
import { Testimonial } from "@/components/sections/Testimonial";
import { bookingTestimonials } from "@/lib/data/testimonials";
import { siteConfig } from "@/lib/data/navigation";

const reviewAuthors = ["Eric Adams", "Jean Hurt", "John E"] as const;

/**
 * Verified on YouTube, Nov 4, 2026. Playlist title: Testimonials.
 * Description: Hear directly from clients about their experience working with Natalie Pilkinton.
 * Channel: youtube.com/@NataliePilkintonRealtor
 */
const testimonialPlaylistId = "PLBcxeEVvk8jM";
const testimonialVideoId = "77n8w4QVrio";
const testimonialPlaylistUrl = `https://www.youtube.com/playlist?list=${testimonialPlaylistId}`;

const bio =
  "Natalie Pilkinton is a Houston-area REALTOR® with HomeRock Realty, a real estate investor and an educator with more than 20 years of experience helping buyers, sellers and investors across Spring, Houston and The Woodlands.";

export function NewHomesTrust() {
  const reviews = reviewAuthors
    .map((author) => bookingTestimonials.find((item) => item.author === author))
    .filter((item) => item !== undefined);

  return (
    <>
      <Section tone="beige">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <Eyebrow>Client Stories</Eyebrow>
              <h2 className="mb-0 text-blue">
                Google <em className="italic">reviews</em>
              </h2>
            </div>
            <TextActionLink href={siteConfig.googleReviewUrl} external arrow="up-right">
              Read all reviews
            </TextActionLink>
          </div>
          <div className="grid grid-cols-3 max-lg:grid-cols-1 gap-10">
            {reviews.map((review) => (
              <Testimonial key={review.author} {...review} onWhite />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="default">
        <Container>
          <Eyebrow>Video Stories</Eyebrow>
          <h2 className="mb-3 text-blue">
            YouTube <em className="italic">testimonials</em>
          </h2>
          <p className="max-w-[42rem] text-gray-dark mb-8">
            Testimonials from Natalie Pilkinton&apos;s YouTube channel. The video loads when you press play.
          </p>
          <TestimonialPlaylist />
          <div className="mt-6">
            <TextActionLink href={testimonialPlaylistUrl} external arrow="up-right">
              Watch the Testimonials playlist on YouTube
            </TextActionLink>
          </div>
        </Container>
      </Section>

      <Section tone="beige">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] items-center gap-12 lg:gap-20">
            <div className="w-full max-w-[22rem] max-lg:mx-auto bg-white">
              <Image
                src={siteConfig.headshotUrl}
                alt="Natalie Pilkinton, Houston REALTOR® with HomeRock Realty"
                width={640}
                height={640}
                sizes="(max-width: 768px) 80vw, 22rem"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="max-w-[36rem]">
              <Eyebrow>Meet Your REALTOR®</Eyebrow>
              <h2 className="mt-0 mb-5 text-blue">
                Meet <em className="italic">Natalie</em>
              </h2>
              <p className="text-[1.03125rem] leading-[1.75] text-gray-dark mb-7">{bio}</p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <TextActionLink href="/about" arrow="up-right">
                  About Natalie
                </TextActionLink>
                <p className="m-0 text-sm text-gray-dark">
                  Natalie:{" "}
                  <a href={siteConfig.phoneHref} className="font-medium text-blue underline underline-offset-4">
                    {siteConfig.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function TestimonialPlaylist() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video max-w-[48rem] overflow-hidden bg-blue">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${testimonialVideoId}?list=${testimonialPlaylistId}&autoplay=1`}
          title="Testimonials playlist from Natalie Pilkinton"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 cursor-pointer border-0 bg-[#0a1a33] p-0 text-left"
        >
          <span className="absolute left-1/2 top-1/2 flex max-w-[18rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 text-center">
            <span className="bg-cream px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-blue">
              Play testimonials
            </span>
            <span className="text-sm text-cream/85">YouTube playlist from Natalie Pilkinton</span>
          </span>
        </button>
      )}
    </div>
  );
}
