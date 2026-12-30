import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactActions } from "@/components/cta/ContactActions";
import { EmailAddress } from "@/components/cta/EmailAddress";
import { CallOrTextChoice } from "@/components/cta/CallOrTextChoice";
import { formatCityList, serviceAreas, serviceRegion, siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact Natalie Pilkinton, Spring TX REALTOR",
  description:
    "Call or text (832) 981-5271, email natalie@nataliepilkinton.com, or book a time. Natalie Pilkinton is based in Spring and serves Greater Houston, especially north of I-10 up to Huntsville.",
  path: "/contact",
});

const socialLinks = [
  { label: "Facebook", href: siteConfig.social.facebook },
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "LinkedIn", href: siteConfig.social.linkedin },
  { label: "YouTube", href: siteConfig.social.youtube },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbBar items={[{ name: "Contact", path: "/contact" }]} />
      <Hero
        title="Contact Natalie"
        subheading={
          <>
            Call or text {siteConfig.phone}, email{" "}
            <a href={siteConfig.emailHref} className="font-semibold text-blue underline underline-offset-4 break-all hover:text-blue-hover">
              {siteConfig.email}
            </a>
            , or book a time. Based in Spring, serving {serviceRegion}, including {formatCityList(serviceAreas)}.
          </>
        }
      >
        <ContactActions tone="on-light" showReview bookHref={siteConfig.bookingUrl} />
      </Hero>

      <Section>
        <Container>
          <div className="grid grid-cols-2 max-md:grid-cols-1 gap-3xl items-start">
            <div>
              <h2>Contact Information</h2>

              <div className="mb-2xl">
                <h3 className="mb-md font-serif text-2xl font-normal leading-snug text-blue">Office Location</h3>
                <p className="mb-0">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                  <br />
                  {siteConfig.address.line3}
                </p>
              </div>

              <div className="mb-2xl">
                <h3 className="mb-md font-serif text-2xl font-normal leading-snug text-blue">Phone and text</h3>
                <CallOrTextChoice variant="primary" size="small" />
              </div>

              <div className="mb-2xl">
                <h3 className="mb-md font-serif text-2xl font-normal leading-snug text-blue">Email</h3>
                <div className="mb-0">
                  <EmailAddress />
                </div>
              </div>

              <div className="mb-2xl">
                <h3 className="mb-md font-serif text-2xl font-normal leading-snug text-blue">Book a time</h3>
                <p className="mb-sm">Pick a time on Natalie&rsquo;s calendar.</p>
                <Button href={siteConfig.bookingUrl} external>
                  Book a time
                </Button>
              </div>

              <div>
                <h3 className="mb-md font-serif text-2xl font-normal leading-snug text-blue">Follow Us</h3>
                <div className="flex gap-md flex-wrap">
                  {socialLinks.map((link) => (
                    <Button key={link.label} href={link.href} external variant="secondary" size="small">
                      {link.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h2>Send Us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
