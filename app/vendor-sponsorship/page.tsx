import type { Metadata } from "next";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { EmailAddress } from "@/components/cta/EmailAddress";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, jsonLdScriptProps } from "@/lib/seo/schema";

export const metadata: Metadata = buildMetadata({
  title: "Vendor Sponsorship: Investor Meetup",
  description:
    "Sponsor Natalie Pilkinton's Spring and Woodlands meetup. Listed vendor, event sponsor, and exclusive category packages for investor-friendly businesses.",
  path: "/vendor-sponsorship",
});

export default function VendorSponsorshipPage() {
  const packages = [
    {
      name: "Listed Vendor",
      price: "$29/month",
      description:
        "A simple, affordable way to keep your business visible to our investor community throughout the year.",
      benefits: [
        "Ongoing directory listing",
        "Company name/category",
        "Contact info",
        "Website link",
        "Service description",
        "Optional special offer",
      ],
      button: "Get Listed",
      buttonClass: "bg-blue text-white hover:bg-blue-hover",
    },
    {
      name: "Annual Listed Vendor",
      price: "$299/year",
      description:
        "Same ongoing vendor-directory exposure, paid annually at a discounted rate.",
      benefits: [
        "Everything in Listed Vendor",
        "One full year",
        "Save 2 months",
        "Annual commitment",
        "Stability",
      ],
      button: "Save with Annual",
      badge: "BEST VALUE",
      featured: true,
      buttonClass: "bg-blue text-white hover:bg-blue-hover",
    },
    {
      name: "Event Sponsor",
      price: "$200/event",
      description:
        "Get your business directly in front of attendees at a live Meetup. Limited to 2 sponsors per event.",
      benefits: [
        "5 minutes speaking time",
        "Host introduction",
        "Table/display space",
        "Marketing materials",
        "Logo on event page",
        "Social media recognition",
        "Networking",
      ],
      button: "Sponsor an Event",
      badge: "Limited 2/event",
      buttonClass: "bg-blue text-white hover:bg-blue-hover",
    },
    {
      name: "Premier Category Sponsor",
      price: "$1,000/year",
      description:
        "Exclusive top-tier sponsorship. Only 2 per category for 12 months.",
      benefits: [
        "Exclusive designation",
        "Only 2 per category",
        "Logo in directory header",
        "Official category sponsor",
        "Top placement",
        "2/year speaking opportunities",
        "Table/display at events",
        "Social media promotion",
        "Exclusive offers",
      ],
      button: "Claim Your Category",
      badge: "RECOMMENDED - EXCLUSIVE",
      featured: true,
      premier: true,
      buttonClass: "bg-cream text-blue hover:bg-white",
    },
  ];

  const steps = ["Choose Your Level", "Apply", "Get Active", "Engage", "Grow"];

  const faqs = [
    {
      question: "What if my category already has a Premier Sponsor?",
      answer:
        "You can still choose another sponsorship level, or select a different available category for Premier sponsorship.",
    },
    {
      question: "How often are events held?",
      answer:
        "Our live Meetups are held throughout the year, giving sponsors regular opportunities to connect with the investor community.",
    },
    {
      question: "Do I need to attend events?",
      answer:
        "Event attendance is not required for directory listings. Event Sponsors receive the most value by attending their sponsored Meetup.",
    },
    {
      question: "Can I switch sponsorship levels?",
      answer:
        "Yes. Contact us to discuss changing your sponsorship level based on your goals and availability.",
    },
    {
      question: "What do attendees see in the directory?",
      answer:
        "Attendees see your company name, category, contact information, website link, service description, and optional special offer.",
    },
    {
      question: "How do I get attendee contact information?",
      answer:
        "Sponsors build connections directly through events and networking. Attendee contact information is shared only with permission.",
    },
  ];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-7xl px-4 pt-8">
        <BreadcrumbBar items={[{ name: "Vendor sponsorship", path: "/vendor-sponsorship" }]} />
      </div>
      <section className="border-b border-gray-light bg-cream px-4 pt-16 pb-12 max-md:pt-12 max-md:pb-9">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-4xl font-normal tracking-[-0.02em] leading-[1.1] text-blue sm:text-5xl">
            Partner With Our Investor Network
          </h1>
          <p className="mt-5 max-w-5xl text-base text-gray-dark sm:text-xl">
            Connect with active real estate investors and professionals
          </p>
        </div>
      </section>

      <div>
        <section className="bg-cream px-4 py-12 sm:py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-blue">
              Sponsorship Packages
            </h2>
            <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 md:grid-cols-2">
              {packages.map((sponsorshipPackage) => (
                <article
                  key={sponsorshipPackage.name}
                  className={`relative flex h-full flex-col rounded-none border border-gray-light bg-white p-5 sm:p-6 md:p-8 ${
                    sponsorshipPackage.premier || sponsorshipPackage.featured ? "border-t-2 border-t-blue" : ""
                  } ${
                    sponsorshipPackage.premier
                      ? "bg-beige"
                      : sponsorshipPackage.featured
                        ? ""
                        : ""
                  }`}
                >
                  {sponsorshipPackage.badge && (
                    <span
                      className={`absolute right-4 sm:right-6 top-5 sm:top-6 rounded-none border border-blue/30 px-2 sm:px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.14em] ${
                        sponsorshipPackage.premier
                          ? "bg-white text-blue"
                          : "bg-blue-soft text-blue"
                      }`}
                    >
                      {sponsorshipPackage.badge}
                    </span>
                  )}
                  <h3 className="pr-16 sm:pr-20 text-xl sm:text-2xl font-normal text-blue">
                    {sponsorshipPackage.name}
                  </h3>
                  <p className="mt-3 sm:mt-4 font-serif text-2xl sm:text-3xl font-normal text-blue">
                    {sponsorshipPackage.price}
                  </p>
                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-dark">
                    {sponsorshipPackage.description}
                  </p>
                  <ul className="mt-4 sm:mt-6 flex-1 space-y-2 sm:space-y-3 border-t border-gray-light pt-4 sm:pt-6">
                    {sponsorshipPackage.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-2 sm:gap-3 text-xs sm:text-sm text-gray-dark">
                        <span
                          className="font-bold text-blue flex-shrink-0"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#apply"
                    className={`mt-6 sm:mt-8 w-full inline-flex items-center justify-center rounded-none border px-5 py-3 min-h-12 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors ${sponsorshipPackage.premier ? "border-blue bg-blue text-cream hover:bg-blue-hover" : "border-blue bg-blue text-cream hover:bg-blue-hover"}`}
                  >
                    {sponsorshipPackage.button}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-normal text-blue">
              How It Works
            </h2>
            <div className="mt-8 sm:mt-10 grid gap-4 sm:gap-6 lg:gap-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {steps.map((step, index) => (
                <div key={step} className="text-center">
                  <div className="mx-auto flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-none border border-blue font-serif text-sm sm:text-lg font-normal text-blue">
                    {index + 1}
                  </div>
                  <h3 className="mt-2 sm:mt-4 font-sans text-xs sm:text-sm font-medium text-ink">{step}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 pb-12 sm:pb-14 md:pb-20">
          <div className="mx-auto max-w-6xl border-l-2 border-blue bg-beige p-5 sm:p-6 md:p-8">
            <h2 className="text-xl sm:text-2xl font-normal text-blue">
              Category Exclusivity
            </h2>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-dark">
              Only 2 Premier Sponsors are available per category for each
              12-month period. Claim your category early to secure exclusive
              visibility and recognition within our investor network.
            </p>
          </div>
        </section>

        <section className="bg-cream px-4 py-12 sm:py-14 md:py-20">
          <div className="mx-auto max-w-4xl">
            <script {...jsonLdScriptProps(faqSchema(faqs))} />
            <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-normal text-blue">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 sm:mt-10 space-y-3 sm:space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="rounded-none border border-gray-light bg-white p-4 sm:p-5"
                >
                  <summary className="cursor-pointer font-serif text-lg sm:text-xl font-normal text-blue">
                    {faq.question}
                  </summary>
                  <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-dark">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section
          id="apply"
          className="bg-blue px-4 py-12 sm:py-16 md:py-20 text-center text-cream"
        >
          <div className="mx-auto max-w-4xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-cream">
              Ready to Connect With Our Investors?
            </h2>
            <a
              href="/vendor-sponsorship/advertise-to-investors"
              className="mt-6 sm:mt-8 inline-flex items-center rounded-none border border-cream bg-cream px-6 py-3.5 min-h-12 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-blue transition-colors hover:bg-white"
            >
              Advertise to investors
            </a>
            <p className="mt-4 text-sm text-cream/80">
              <a
                href="https://investsponsorship.nataliepilkinton.com/home--vendor--sponsorship-opportunities"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream underline underline-offset-2"
              >
                Or use the existing sponsorship application
              </a>
            </p>
          </div>
        </section>
      </div>

      <footer className="px-4 py-10 sm:py-12 text-center">
        <h2 className="text-xl sm:text-2xl font-normal text-blue">
          Questions? Let&apos;s Talk!
        </h2>
        <p className="mt-3 sm:mt-4 text-sm sm:text-base font-semibold">Natalie Pilkinton</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-xs text-xs sm:text-sm text-gray-dark">
          <a className="hover:text-blue-600" href="tel:+18329815271">
            (832) 981-5271
          </a>
          <span aria-hidden="true">•</span>
          <EmailAddress />
        </div>
      </footer>

      {/* Vendor Directory CTA Section - Horizontal Layout */}
      <section className="border-t border-gray-light px-4 py-12 sm:py-14 md:py-20 bg-beige">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 sm:gap-8">
            <div className="flex-1">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-blue mb-3 sm:mb-4">
                Need Trusted Vendors?
              </h2>
              <p className="text-base sm:text-lg text-gray-dark">
                Browse our vetted directory of investor-friendly service providers in one place
              </p>
            </div>
            <div className="flex-shrink-0 w-full sm:w-auto">
              <a
                href="/investors/vendors"
                className="block sm:inline-block w-full sm:w-auto text-center inline-flex items-center justify-center px-6 py-3.5 min-h-12 text-[0.75rem] font-medium uppercase tracking-[0.14em] rounded-none transition-colors bg-blue text-cream border border-blue hover:bg-blue-hover hover:text-cream"
              >
                View Vendor Directory →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
