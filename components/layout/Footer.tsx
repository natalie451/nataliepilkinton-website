import Image from "next/image";
import Link from "next/link";
import { CallOrTextChoice } from "@/components/cta/CallOrTextChoice";
import { EmailAddress } from "@/components/cta/EmailAddress";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { footerNav, formatCityList, serviceAreas, serviceRegion, siteConfig } from "@/lib/data/navigation";
import { SocialIcons } from "@/components/layout/SocialIcons";
import { Newsletter } from "@/components/forms/Newsletter";

const columns = [footerNav.learning, footerNav.resources, footerNav.company, footerNav.connect];

export function Footer() {
  return (
    <footer className="bg-blue text-cream mt-3xl">
      <Container>
        {/* Brand + newsletter band */}
        <div className="grid grid-cols-[1.4fr_1fr] max-lg:grid-cols-1 gap-2xl py-2xl border-b border-white/10">
          <div>
            <Link href="/" className="inline-flex items-center mb-md bg-white rounded-xs px-sm py-xs">
              <Image
                src={siteConfig.logoUrl}
                alt={siteConfig.logoAlt}
                width={140}
                height={140}
                className="h-8 w-8"
              />
            </Link>
            <p className="text-cream/80 text-sm max-w-[24rem] mb-md">
              Spring, TX REALTOR with HomeRock Realty. Serving {serviceRegion}, including{" "}
              {formatCityList(serviceAreas)}.
            </p>
            <div className="flex flex-wrap items-center gap-sm mb-md">
              <CallOrTextChoice variant="on-blue" size="small" />
              <Button href="/booking" variant="on-blue" size="small">
                Book a time
              </Button>
            </div>
            <ul className="list-none space-y-xs mb-lg text-sm">
              <li>
                <EmailAddress tone="on-dark" />
              </li>
              <li>
                <a href={siteConfig.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="text-cream hover:text-white">
                  Leave a Google review
                </a>
              </li>
            </ul>
            <SocialIcons className="flex gap-sm" />
          </div>

          <div className="lg:justify-self-end w-full max-w-[24rem]">
            <p className="font-serif text-2xl font-semibold leading-[1.25] text-white mb-sm">Stay in the Loop</p>
            <p className="text-cream/70 text-sm mb-md">
              Market updates and real estate education, straight to your inbox.
            </p>
            <Newsletter />
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-4 max-md:grid-cols-2 gap-2xl py-2xl">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="font-serif text-sm font-semibold uppercase tracking-[0.08em] leading-snug text-white mb-lg">{column.title}</p>
              <ul className="list-none space-y-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-cream/85 text-sm hover:text-white transition-colors"
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Name, address, phone and brokerage disclosures — kept identical to schema and external profiles */}
        <div className="border-t border-white/10 pt-lg text-sm text-cream/80 max-md:text-center">
          <p className="mb-xs text-cream/80">
            <span className="text-cream font-semibold">{siteConfig.name}</span>, REALTOR® · {siteConfig.brand} ·{" "}
            {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode} ·{" "}
            <a href={siteConfig.phoneHref} className="text-cream underline hover:text-white transition-colors">
              {siteConfig.phone}
            </a>
          </p>
          <p className="text-cream/80">
            TREC License #{siteConfig.licenseNumber} ·{" "}
            <a href={siteConfig.brokerage.iabsUrl} target="_blank" rel="noopener noreferrer" className="text-cream underline hover:text-white transition-colors">
              Information About Brokerage Services
            </a>{" "}
            ·{" "}
            <a href={siteConfig.brokerage.consumerProtectionUrl} target="_blank" rel="noopener noreferrer" className="text-cream underline hover:text-white transition-colors">
              TREC Consumer Protection Notice
            </a>
          </p>
        </div>

        <div className="pt-lg pb-lg flex justify-between items-center text-sm text-cream/70 max-md:flex-col max-md:gap-md max-md:text-center">
          <div>&copy; {new Date().getFullYear()} Natalie Pilkinton | HomeRock Realty. All rights reserved.</div>
          <div className="flex gap-lg">
            <Link href="/privacy-policy" className="text-cream/70 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-cream/70 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
