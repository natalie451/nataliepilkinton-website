"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow, TextActionLink } from "@/components/ui/Editorial";
import { heroHomeImage } from "@/lib/data/heroHome";

type HeroSlide = {
  src: string;
  alt: string;
  caption: string;
};

const slides: HeroSlide[] = [
  {
    src: heroHomeImage.src,
    alt: heroHomeImage.alt,
    caption: "Elyson, Katy",
  },
  {
    src: "/new-homes/artavia/hero.webp",
    alt: "Pine trail at ARTAVIA in Conroe, TX",
    caption: "ARTAVIA, Conroe",
  },
  {
    src: "/new-homes/bridgeland/hero.webp",
    alt: "Boardwalk over Josey Lake in Bridgeland, Cypress, TX",
    caption: "Bridgeland, Cypress",
  },
  {
    src: "/new-homes/amira/hero.webp",
    alt: "Resort pool and clubhouse at Amira in Tomball, TX",
    caption: "Amira, Tomball",
  },
];

export function HomeHero() {
  const [index, setIndex] = useState(0);

  const prev = useCallback(() => {
    setIndex((cur) => (cur - 1 + slides.length) % slides.length);
  }, []);

  const next = useCallback(() => {
    setIndex((cur) => (cur + 1) % slides.length);
  }, []);

  const active = slides[index];

  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate flex min-h-[38rem] lg:min-h-[43rem] items-center overflow-hidden bg-blue text-cream"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={
              i === index
                ? "absolute inset-0 opacity-100 transition-opacity duration-500 motion-reduce:transition-none"
                : "absolute inset-0 opacity-0 transition-opacity duration-500 motion-reduce:transition-none"
            }
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              quality={75}
              sizes="100vw"
              className="object-cover object-[center_35%]"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a1a33]/90 via-[#0a1a33]/65 to-[#0a1a33]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a33]/65 via-transparent to-[#0a1a33]/25" />
      </div>

      <Container className="relative z-10 py-24 max-md:py-16">
        <div className="max-w-[48rem]">
          <Eyebrow tone="on-dark" className="mb-6">
            Greater Houston Real Estate
          </Eyebrow>
          <h1
            id="home-hero-heading"
            className="mb-6 font-serif font-normal text-cream text-[clamp(2.75rem,1.8rem+3.2vw,4.5rem)] leading-[1.04] tracking-[-0.02em]"
          >
            Find your place
            <br />
            in <em className="italic">Greater Houston.</em>
          </h1>
          <p className="mb-9 max-w-[28rem] text-[1.0625rem] leading-relaxed text-cream/90">
            From your first showing to your final walk-through, I&apos;ll help you buy, sell or build a home that fits
            your life.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Button href="/listings" variant="on-blue" size="base">
              View Listings
            </Button>
            <Button href="/sellers/home-value" variant="ghost-on-dark" size="base">
              What&apos;s My Home Worth?
            </Button>
            <TextActionLink href="#communities" arrow="down" tone="on-dark" className="ml-1 max-sm:ml-0">
              New Construction
            </TextActionLink>
          </div>
        </div>

        <div className="mt-14 lg:mt-0 lg:absolute lg:bottom-8 lg:right-8 flex items-center justify-end gap-4">
          <p
            aria-live="polite"
            className="m-0 font-serif text-sm italic tracking-[0.01em] text-cream/90"
          >
            {active.caption}
          </p>
          <div className="flex items-center gap-2" role="group" aria-label="Featured neighborhood photographs">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous neighborhood photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/55 bg-[#0a1a33]/35 text-cream transition-colors hover:border-cream hover:bg-[#0a1a33]/70 cursor-pointer"
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next neighborhood photo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/55 bg-[#0a1a33]/35 text-cream transition-colors hover:border-cream hover:bg-[#0a1a33]/70 cursor-pointer"
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
