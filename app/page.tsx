import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { EmailAddress } from "@/components/cta/EmailAddress";
import { EndCta } from "@/components/cta/EndCta";
import { RealtorVideos } from "@/components/sections/RealtorVideos";
import { PodcastHomeBand } from "@/components/podcast/PodcastHomeBand";
import { TestimonialGrid } from "@/components/sections/Testimonial";
import { bookingTestimonials } from "@/lib/data/testimonials";
import { homeStats } from "@/lib/data/stats";
import { realtorChannelUrl } from "@/lib/data/videos";
import { formatCityList, serviceAreas, serviceRegion, siteConfig } from "@/lib/data/navigation";
import { heroHomeImage } from "@/lib/data/heroHome";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Spring TX REALTOR | Natalie Pilkinton | Buy, Sell, or Invest",
  absoluteTitle: true,
  description:
    "Buy, sell, or invest in Spring, TX with REALTOR Natalie Pilkinton, HomeRock Realty. She serves Greater Houston north of I-10. Call or text (832) 981-5271.",
  path: "/",
});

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

export default function HomePage() {
  return (
    <>
      <section className="overflow-x-hidden bg-blue text-cream" aria-labelledby="home-hero-heading">
        <div className="relative">
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <Image
              src={heroHomeImage.src}
              alt={heroHomeImage.alt}
              fill
              preload
              quality={75}
              sizes="100vw"
              className="object-cover object-[center_30%]"
            />
            <div className="absolute inset-0 bg-blue/88" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue via-blue/90 to-blue/65" />
          </div>
          <Container className="relative pt-2 pb-lg lg:pt-2xl lg:pb-0">
            <div className="grid grid-cols-1 gap-md lg:grid-cols-[minmax(0,1.25fr)_minmax(15rem,22rem)] lg:items-center lg:gap-x-xl lg:gap-y-lg">
              <div className="lg:col-start-1 lg:row-start-1">
                <p className="mb-sm text-xs font-semibold uppercase tracking-[0.16em] text-cream">
                  Natalie Pilkinton | HomeRock Realty
                </p>
                <h1
                  id="home-hero-heading"
                  className="mb-sm text-balance text-[clamp(2.05rem,1rem+2.4vw,3.2rem)] leading-[1.08] text-cream lg:max-w-[12em]"
                >
                  More Than a Realtor. Your Real Estate Strategist.
                </h1>
                <p className="mb-0 max-w-[36rem] text-lg font-medium leading-snug text-cream">
                  Buy smarter. Sell strategically. Invest with confidence.
                </p>
              </div>

              <div className="mx-auto w-full max-w-[11rem] md:max-w-[18rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:max-w-none lg:justify-self-end">
                <div className="bg-cream p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.35)]">
                  <Image
                    src={siteConfig.headshotUrl}
                    alt="Natalie Pilkinton, Houston REALTOR® with HomeRock Realty"
                    width={800}
                    height={800}
                    preload
                    quality={75}
                    sizes="(min-width: 1024px) 22rem, (min-width: 768px) 18rem, 11rem"
                    className="h-auto w-full"
                  />
                </div>
              </div>

              <div className="lg:col-span-2 lg:row-start-3">
                <div className="relative left-1/2 w-screen -translate-x-1/2 bg-cream py-md lg:py-lg">
                  <Container>
                    <ul className="m-0 grid list-none grid-cols-4 gap-xs p-0 sm:gap-md lg:gap-lg">
                      {homeStats.map((stat) => (
                        <li key={stat.label} className="text-center">
                          <p className="mb-xs font-serif text-xl font-semibold text-blue sm:text-3xl">{stat.value}</p>
                          <p className="mb-0 text-[0.7rem] leading-tight text-gray-dark sm:text-sm">{stat.label}</p>
                        </li>
                      ))}
                    </ul>
                  </Container>
                </div>
              </div>

              <div className="flex flex-col gap-md lg:col-start-1 lg:row-start-2 lg:block">
                <p className="order-2 mb-0 max-w-[40rem] text-base leading-relaxed text-cream max-lg:mt-10 max-lg:pr-[7.75rem] lg:mb-md">
                  Over 20 years of real estate experience helping families and investors navigate North Houston and surrounding communities.
                </p>
                <p className="order-3 mb-0 text-xs font-semibold uppercase tracking-[0.14em] text-cream max-lg:pr-[7.75rem] lg:mb-md">
                  REALTOR® • INVESTOR • EDUCATOR
                </p>
                <div className="order-1 flex w-[calc(100%-8rem)] flex-col gap-3 max-lg:mt-1 lg:mt-0 lg:w-auto lg:flex-row lg:flex-wrap lg:gap-sm">
                  <Button
                    href="/listings"
                    variant="on-blue"
                    size="large"
                    className="w-full whitespace-nowrap max-lg:!h-8 max-lg:!min-h-0 max-lg:!px-2 max-lg:!py-0 max-lg:text-[0.8125rem] max-lg:leading-none lg:w-auto"
                  >
                    Find My Next Home
                  </Button>
                  <Button
                    href="/sellers/home-value"
                    variant="on-blue"
                    size="large"
                    className="w-full whitespace-nowrap max-lg:!h-8 max-lg:!min-h-0 max-lg:!px-2 max-lg:!py-0 max-lg:text-[0.8125rem] max-lg:leading-none lg:w-auto"
                  >
                    What&apos;s My Home Worth?
                  </Button>
                </div>
                <div className="order-4 mt-0 flex flex-col items-start gap-sm max-lg:pb-28 lg:mt-md">
                  <p className="mb-0 text-sm text-cream">
                    <a
                      href={siteConfig.phoneHref}
                      className="font-semibold text-cream underline underline-offset-2 hover:text-white"
                    >
                      Call
                    </a>
                    {" or "}
                    <a
                      href={siteConfig.smsHref}
                      className="font-semibold text-cream underline underline-offset-2 hover:text-white"
                    >
                      text
                    </a>{" "}
                    <a
                      href={siteConfig.phoneHref}
                      className="font-semibold text-cream underline underline-offset-2 hover:text-white"
                    >
                      {siteConfig.phone}
                    </a>
                  </p>
                  <EmailAddress tone="on-dark" />
                </div>
              </div>
            </div>
          </Container>
        </div>
      </section>

      <Section>
        <Container>
          <h2 id="paths" className="mb-sm">
            Choose your path
          </h2>
          <p className="max-w-[42rem] text-gray-dark mb-xl">
            Buyers, sellers, investors, and agents each have a next step. Pick the one that matches what you are doing right now.
          </p>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-lg">
            {paths.map((path) => (
              <article
                key={path.href}
                className="flex flex-col border border-gray-light border-t-4 border-t-blue rounded-xs p-lg bg-white shadow-brand-sm"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-blue mb-sm">{path.eyebrow}</p>
                <h3 className="mt-0 mb-sm text-2xl">{path.title}</h3>
                <p className="text-gray-dark flex-1">{path.body}</p>
                <div className="flex flex-col items-start gap-sm mt-md">
                  <Button href={path.href}>{path.cta}</Button>
                  <Link href={path.secondary.href} className="text-sm font-semibold text-blue underline underline-offset-2">
                    {path.secondary.label}
                  </Link>
                  {path.extra && (
                    <Link href={path.extra.href} className="text-sm font-semibold text-blue underline underline-offset-2">
                      {path.extra.label}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="google-reviews" tone="light">
        <Container>
          <h2 className="text-center">Google reviews</h2>
          <p className="text-center max-w-[40rem] mx-auto text-gray-dark mb-lg">
            These reviews are shown as written on Natalie&rsquo;s Google Business Profile.
          </p>
          <div className="flex justify-center mb-xl">
            <Button href={siteConfig.googleReviewUrl} external>
              Leave a Google review
            </Button>
          </div>
          <TestimonialGrid items={bookingTestimonials} onWhite />
        </Container>
      </Section>

      <Section tone="light">
        <Container>
          <h2>Videos from Natalie</h2>
          <p className="max-w-[42rem] text-gray-dark mb-xl">
            Recent videos from her real estate channel: client stories and what is happening around north Houston.
          </p>
          <RealtorVideos />
          <div className="mt-lg">
            <Button href={realtorChannelUrl} external variant="secondary">
              Watch on YouTube
            </Button>
          </div>
        </Container>
      </Section>

      <PodcastHomeBand />

      <Section tone="light">
        <Container>
          <h2>Real estate in Spring and Greater Houston</h2>
          <p className="max-w-[44rem] text-gray-dark">
            Natalie is based at {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.region}{" "}
            {siteConfig.address.postalCode}. Spring is home base. She serves {serviceRegion}, including{" "}
            {formatCityList(serviceAreas.slice(1))}.
          </p>
          <ul className="flex flex-wrap gap-sm list-none p-0 mt-lg mb-lg">
            {serviceAreas.map((market) => (
              <li key={market} className="px-md py-xs rounded-full border border-gray-light bg-white text-navy text-sm font-semibold">
                {market}, TX
              </li>
            ))}
          </ul>
          <Button href="/market-updates" variant="secondary">
            Read the latest market update
          </Button>
        </Container>
      </Section>

      <EndCta audience="general" />
    </>
  );
}
