import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow, TextActionLink } from "@/components/ui/Editorial";
import { HomeHero } from "@/components/home/HomeHero";
import { EmailAddress } from "@/components/cta/EmailAddress";
import { EndCta } from "@/components/cta/EndCta";
import { RealtorVideos } from "@/components/sections/RealtorVideos";
import { PodcastHomeBand } from "@/components/podcast/PodcastHomeBand";
import { TestimonialGrid } from "@/components/sections/Testimonial";
import { bookingTestimonials } from "@/lib/data/testimonials";
import { homeStats } from "@/lib/data/stats";
import { newHomeCities } from "@/lib/data/newHomes";
import { realtorChannelUrl } from "@/lib/data/videos";
import { formatCityList, serviceAreas, serviceRegion, siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Spring TX REALTOR | Natalie Pilkinton | Buy, Sell, or Invest",
  absoluteTitle: true,
  description:
    "Buy, sell, or invest in Spring, TX with REALTOR Natalie Pilkinton, HomeRock Realty. She serves Greater Houston north of I-10. Call or text (832) 981-5271.",
  path: "/",
});

const featuredCities = [
  {
    name: "Spring",
    sublabel: "Explore Harmony & more",
    href: "/new-homes/spring",
    image: "/new-homes/harmony/hero.webp",
    alt: "Splash pad at Harmony in Spring, TX",
  },
  {
    name: "Conroe",
    sublabel: "Explore ARTAVIA & more",
    href: "/new-homes/conroe",
    image: "/new-homes/artavia/hero.webp",
    alt: "Pine trail at ARTAVIA in Conroe, TX",
  },
  {
    name: "Tomball",
    sublabel: "Explore Amira & more",
    href: "/new-homes/tomball",
    image: "/new-homes/amira/hero.webp",
    alt: "Resort pool and clubhouse at Amira in Tomball, TX",
  },
  {
    name: "Magnolia",
    sublabel: "Explore new homes",
    href: "/new-homes/magnolia",
    image: "/new-homes/colton/hero.webp",
    alt: "Historic white building at COLTON in Magnolia, TX",
  },
];

const paths: {
  eyebrow: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  secondary: { href: string; label: string };
  extra?: { href: string; label: string };
}[] = [
  {
    eyebrow: "Buyers",
    title: "Buy a home",
    body: "First-time buyers, move-up buyers, and people relocating into Spring and Greater Houston. Financing, offers, and closing, explained before you shop.",
    href: "/buyers",
    cta: "Start the buyer path",
    secondary: { href: "/listings", label: "See current listings" },
    extra: { href: "/new-homes", label: "New homes by city" },
  },
  {
    eyebrow: "Sellers",
    title: "Sell a home",
    body: "Pricing, marketing, and a plan built around your timeline. Start with what the home may be worth, then map the steps to list.",
    href: "/sellers",
    cta: "Start the seller path",
    secondary: { href: "/sellers/home-value", label: "What's my home worth?" },
  },
  {
    eyebrow: "Investors",
    title: "Invest in property",
    body: "Rentals, financing, and strategy from a REALTOR who invests herself. Useful if you are buying your first rental or reviewing a deal.",
    href: "/investors",
    cta: "Start the investor path",
    secondary: { href: "/investors/beginner", label: "How to start investing" },
  },
  {
    eyebrow: "Agents",
    title: "Join my team",
    body: "For licensed agents and people working toward a license. Start with a free commission audit and a conversation about joining Natalie.",
    href: "/join-my-team",
    cta: "See how to join",
    secondary: { href: "/referral-agent", label: "Refer a client" },
  },
];

const featuredReview = bookingTestimonials.find((item) => item.author.startsWith("Sonja")) ?? bookingTestimonials[0];
const featuredPullQuote =
  "Natalie went above and beyond to make sure we found a home that we absolutely love!";

export default function HomePage() {
  const cityCount = newHomeCities.length;

  return (
    <>
      <HomeHero />

      {/* Explore new home communities */}
      <Section id="communities" tone="default">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <Eyebrow>New Construction</Eyebrow>
              <h2 className="mb-0 text-blue">
                Explore new home <em className="italic">communities</em>
              </h2>
            </div>
            <TextActionLink href="/new-homes" arrow="up-right">
              View all communities
            </TextActionLink>
          </div>

          <div className="grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-5">
            {featuredCities.map((city) => (
              <Link
                key={city.name}
                href={city.href}
                className="group relative block aspect-[4/5] overflow-hidden bg-blue"
              >
                <Image
                  src={city.image}
                  alt={city.alt}
                  fill
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a33]/85 via-[#0a1a33]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="m-0 font-serif text-[1.65rem] font-normal leading-tight text-cream">
                      {city.name}
                    </p>
                    <p className="mt-1 mb-0 text-xs text-cream/80">{city.sublabel}</p>
                  </div>
                  <span
                    aria-hidden
                    className="text-sm text-cream/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start gap-6">
            <TextActionLink href="/new-homes" arrow="right">
              Browse all {cityCount} cities
            </TextActionLink>
            <div className="flex flex-wrap items-center gap-6">
              <Button href="/new-homes" variant="primary" size="base">
                Get Homes &amp; Builder Incentives
              </Button>
              <TextActionLink href="/buyers" arrow="up-right">
                Read the buying guide
              </TextActionLink>
            </div>
          </div>
        </Container>
      </Section>

      {/* Meet Natalie band */}
      <Section tone="beige">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] items-center gap-12 lg:gap-20">
            <div className="w-full max-w-[22rem] max-lg:mx-auto bg-white">
              <Image
                src={siteConfig.headshotUrl}
                alt="Natalie Pilkinton, Houston REALTOR® with HomeRock Realty"
                width={800}
                height={800}
                quality={75}
                sizes="(min-width: 1024px) 22rem, 80vw"
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="max-w-[36rem]">
              <Eyebrow>Meet Your REALTOR®</Eyebrow>
              <h2 className="mb-6 text-blue">
                Hi, I&apos;m <em className="italic">Natalie.</em>
              </h2>
              <p className="text-[1.03125rem] leading-[1.75] text-gray-dark mb-5">
                Spring is home for me. I&apos;ve spent more than 20 years in real estate helping buyers, sellers and
                investors across Spring, The Woodlands, Conroe and Greater Houston.
              </p>
              <p className="text-[1.03125rem] leading-[1.75] text-gray-dark mb-7">
                I also invest in real estate. Whether you are comparing new construction builders, planning a move,
                listing your home or running the numbers on a rental, I will walk you through the details that matter.
              </p>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mb-8">
                <TextActionLink href="/about" arrow="up-right">
                  More about me
                </TextActionLink>
                <p className="m-0 text-sm text-gray-dark">
                  Natalie:{" "}
                  <a href={siteConfig.phoneHref} className="font-medium text-blue underline underline-offset-4">
                    {siteConfig.phone}
                  </a>
                </p>
                <EmailAddress className="text-sm" />
              </div>

              <dl className="m-0 grid grid-cols-4 max-sm:grid-cols-2 gap-6 border-t border-gray-light pt-6">
                {homeStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-serif text-2xl font-normal text-blue leading-tight">{stat.value}</dt>
                    <dd className="m-0 mt-1 text-xs text-slate">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </Section>

      {/* For Sellers band */}
      <Section tone="default">
        <Container>
          <div className="max-w-[44rem]">
            <Eyebrow>For Sellers</Eyebrow>
            <h2 className="mb-4 text-blue">
              What could your home <em className="italic">sell for?</em>
            </h2>
            <p className="text-[1.03125rem] text-gray-dark mb-8 max-w-[38rem]">
              I prepare a custom home value from recent HAR neighborhood sales and walk you through a pricing strategy
              that fits your timeline.
            </p>
            <Button href="/sellers/home-value" variant="primary" size="base">
              Request My Home Value Report
            </Button>
          </div>
        </Container>
      </Section>

      {/* Featured Client Story (Navy Band) */}
      <Section tone="accent" className="py-28 max-md:py-20">
        <Container>
          <div className="max-w-[48rem] mx-auto text-center">
            <Eyebrow tone="on-dark" centered className="mb-8">
              Client Stories
            </Eyebrow>
            <blockquote className="m-0 font-serif text-[clamp(1.75rem,1.2rem+1.8vw,2.65rem)] font-normal leading-[1.3] text-cream mb-8">
              &ldquo;{featuredPullQuote}&rdquo;
            </blockquote>
            <p className="text-sm text-cream/80 mb-7">
              {featuredReview.author} · {featuredReview.role}
            </p>
            <TextActionLink href="#google-reviews" arrow="up-right" tone="on-dark">
              Read more reviews
            </TextActionLink>
          </div>
        </Container>
      </Section>

      {/* Beyond the Closing Table */}
      <Section tone="default">
        <Container>
          <Eyebrow>Beyond the Closing Table</Eyebrow>
          <h2 className="mb-4 text-blue">
            Get to know <em className="italic">Greater Houston.</em>
          </h2>
          <p className="text-[1.03125rem] text-gray-dark mb-8 max-w-[38rem]">
            Compare neighborhoods, plan your move or run the numbers on your first rental.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <TextActionLink href="/buyers/relocation/guide" arrow="up-right">
              Relocation Guide
            </TextActionLink>
            <TextActionLink href="/investors/dscr-calculator" arrow="up-right">
              Rental Calculator
            </TextActionLink>
            <TextActionLink href="/market-updates" arrow="up-right">
              Market Updates
            </TextActionLink>
            <TextActionLink href="/podcast" arrow="up-right">
              Podcast
            </TextActionLink>
          </div>
        </Container>
      </Section>

      {/* Ways to work together (preserved existing paths) */}
      <Section id="paths" tone="beige">
        <Container>
          <Eyebrow>How I Can Help</Eyebrow>
          <h2 className="mb-4 text-blue">
            Choose your <em className="italic">path</em>
          </h2>
          <p className="max-w-[40rem] text-gray-dark mb-12">
            Buyers, sellers, investors, and agents each have a next step. Pick the one that matches what you are doing
            right now.
          </p>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-x-12 gap-y-12">
            {paths.map((path) => (
              <article
                key={path.href}
                className="flex flex-col border-t border-blue/25 pt-7"
              >
                <p className="text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate mb-3">
                  {path.eyebrow}
                </p>
                <h3 className="mt-0 mb-3 text-3xl text-blue">{path.title}</h3>
                <p className="text-gray-dark flex-1 mb-6">{path.body}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Button href={path.href} variant="primary" size="small">
                    {path.cta}
                  </Button>
                  <TextActionLink href={path.secondary.href} arrow="up-right">
                    {path.secondary.label}
                  </TextActionLink>
                  {path.extra && (
                    <TextActionLink href={path.extra.href} arrow="up-right">
                      {path.extra.label}
                    </TextActionLink>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Full Google Reviews */}
      <Section id="google-reviews" tone="default">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <Eyebrow>Google Reviews</Eyebrow>
              <h2 className="mb-2 text-blue">
                What clients <em className="italic">say</em>
              </h2>
              <p className="max-w-[38rem] text-gray-dark mb-0">
                These reviews are shown as written on Natalie&rsquo;s Google Business Profile.
              </p>
            </div>
            <TextActionLink href={siteConfig.googleReviewUrl} external arrow="up-right">
              Leave a Google review
            </TextActionLink>
          </div>
          <TestimonialGrid items={bookingTestimonials} onWhite />
        </Container>
      </Section>

      {/* Videos from Natalie */}
      <Section tone="light">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <Eyebrow>YouTube</Eyebrow>
              <h2 className="mb-2 text-blue">
                Videos from <em className="italic">Natalie</em>
              </h2>
              <p className="max-w-[40rem] text-gray-dark mb-0">
                Recent videos from her real estate channel: client stories and what is happening around Greater Houston.
              </p>
            </div>
            <TextActionLink href={realtorChannelUrl} external arrow="up-right">
              Watch on YouTube
            </TextActionLink>
          </div>
          <RealtorVideos />
        </Container>
      </Section>

      {/* Podcast */}
      <PodcastHomeBand />

      {/* Service Areas */}
      <Section tone="default">
        <Container>
          <Eyebrow>Service Area</Eyebrow>
          <h2 className="mb-4 text-blue">
            Real estate in Spring and <em className="italic">Greater Houston</em>
          </h2>
          <p className="max-w-[44rem] text-gray-dark mb-8">
            Natalie is based at {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.region}{" "}
            {siteConfig.address.postalCode}. Spring is home base. She serves {serviceRegion}, including{" "}
            {formatCityList(serviceAreas.slice(1))}.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 list-none p-0 mb-9 border-y border-gray-light py-5">
            {serviceAreas.map((market) => (
              <li key={market} className="font-serif text-lg text-blue">
                {market}, TX
              </li>
            ))}
          </ul>
          <TextActionLink href="/market-updates" arrow="up-right">
            Read the latest market update
          </TextActionLink>
        </Container>
      </Section>

      <EndCta audience="general" label="Book a Call" />
    </>
  );
}
