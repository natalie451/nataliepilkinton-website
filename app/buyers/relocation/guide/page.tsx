import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { RelocationGuideGate } from "@/components/relocation/RelocationGuideGate";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import {
  guideOutline,
  guideSections,
  relocationCities,
  relocationCorporatePath,
  relocationGuideMeta,
  relocationGuidePath,
  relocationHubPath,
} from "@/lib/content/relocation";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: relocationGuideMeta.title,
  description: relocationGuideMeta.description,
  path: relocationGuidePath,
});

export default function RelocationGuidePage() {
  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Home Buyers", path: "/buyers" },
          { name: "Relocation", path: relocationHubPath },
          { name: "Free Relocation Guide", path: relocationGuidePath },
        ]}
      />
      <Section tone="hero">
        <Container>
          <p className="mb-sm text-xs font-semibold uppercase tracking-[0.16em] text-cream">Free guide</p>
          <h1 className="mb-sm max-w-[18ch] text-cream">Free North Houston Relocation Guide</h1>
          <p className="mb-lg max-w-[40rem] text-lg text-cream">
            A web guide from Natalie Pilkinton for people moving to north Houston. Call or text Natalie at{" "}
            {siteConfig.phone}. She is a REALTOR, not a lender.
          </p>
          <Button href="#guide" variant="on-blue">
            Get the guide
          </Button>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-[48rem]">
          <h2>What you get</h2>
          <p className="text-gray-dark">
            There is no PDF. Submit the form and the full guide opens on this page. Before you send it, this is what
            it covers:
          </p>
          <ul className="text-gray-dark">
            {guideOutline.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-gray-dark">
            City pages live on the{" "}
            <Link href={relocationHubPath} className="font-semibold text-blue underline underline-offset-2">
              relocation hub
            </Link>
            . Corporate moves have their own{" "}
            <Link href={relocationCorporatePath} className="font-semibold text-blue underline underline-offset-2">
              corporate relocation page
            </Link>
            .
          </p>
        </Container>
      </Section>

      <Section id="guide" tone="light">
        <Container className="max-w-[48rem]">
          <RelocationGuideGate>
            {guideSections.map((section) => (
              <div key={section.title}>
                <h2>{section.title}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-gray-dark">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
            <div>
              <h2>City pages</h2>
              <ul className="text-gray-dark">
                {relocationCities.map((city) => (
                  <li key={city.slug}>
                    <Link href={city.path} className="font-semibold text-blue underline underline-offset-2">
                      Moving to {city.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-sm">
              <Button href={siteConfig.phoneHref}>Call or text Natalie</Button>
              <Button href="/booking" variant="secondary">
                Book a time
              </Button>
              <Button href="/buyers/financing" variant="secondary">
                Financing guide
              </Button>
            </div>
          </RelocationGuideGate>
        </Container>
      </Section>
    </>
  );
}
