import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { PlaceholderNotice } from "@/components/ui/PlaceholderNotice";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Website Terms of Service",
  description: "HomeRock Realty terms of service.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <>
      <BreadcrumbBar items={[{ name: "Terms of Service", path: "/terms-of-service" }]} />
      <Hero title="Terms of Service" align="left" />
      <Section>
        <Container className="max-w-[48rem]">
          <PlaceholderNotice note="Legal copy must be supplied or reviewed by counsel before publishing." />
        </Container>
      </Section>
    </>
  );
}
