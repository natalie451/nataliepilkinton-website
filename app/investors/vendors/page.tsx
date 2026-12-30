import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { FeaturedLenderCallout } from "@/components/investors/FeaturedLenderCallout";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Investor-Friendly Vendors",
  description:
    "Investor-friendly vendors for Natalie Pilkinton's Spring and Woodlands investor community, including contractors, flooring, HVAC, and business services.",
  path: "/investors/vendors",
});

export default function VendorDirectoryPage() {
  const vendors = [
    {
      category: "🔨 Contractors",
      vendor: "Bang It Services",
      contact: "Mike Villacis",
      website: "www.bangitservices.net",
      color: "from-blue-500 to-blue-600",
    },
    {
      category: "💼 CPA/Business",
      vendor: "Douglas Business Solutions",
      contact: "Lisa Morton, Katie Shelton",
      website: "www.DouglasBs.com",
      color: "from-purple-500 to-purple-600",
    },
    {
      category: "🏠 Flooring",
      vendor: "Fantastic Floors",
      contact: "Kim Maden",
      website: "houstonfantasticfloors.com",
      color: "from-orange-500 to-orange-600",
    },
    {
      category: "🌡️ HVAC/Roofing",
      vendor: "Texas True Comfort",
      contact: "Chris Evans",
      website: "www.txtrue.com",
      color: "from-green-500 to-green-600",
    },
    {
      category: "🏦 Mortgage",
      vendor: "HomeRock Mortgage",
      contact: "Brian Lupton",
      website: "www.homerockmortgage.com",
      color: "from-red-500 to-red-600",
    },
    {
      category: "🏡 Realtor",
      vendor: "John Emberton",
      contact: "John Emberton",
      website: null,
      color: "from-indigo-500 to-indigo-600",
    },
    {
      category: "🏡 HomeRock Realty",
      vendor: "Natalie Pilkinton",
      contact: "Natalie Pilkinton",
      website: "natalie.homerockrealty.com",
      color: "from-blue to-blue-hover",
    },
  ];

  return (
    <div className="min-h-screen bg-cream text-ink">
      <BreadcrumbBar
        items={[
          { name: "Investors", path: "/investors" },
          { name: "Vendors", path: "/investors/vendors" },
        ]}
      />
      {/* Hero Section */}
      <section className="border-b border-gray-light bg-cream px-4 pt-16 pb-12 max-md:pt-12 max-md:pb-9">
        <div className="mx-auto max-w-6xl">
          <Link href="/vendor-sponsorship" className="mb-6 inline-block border-b border-slate/45 pb-1 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-blue transition-colors hover:border-blue">
            ← Back to Sponsorship
          </Link>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <h1 className="font-serif font-normal text-blue text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em] flex-1">
              Investor-Friendly Vendors
            </h1>
            <p className="text-lg text-gray-dark leading-relaxed flex-1">
              Vetted service providers for Natalie&apos;s investor community. Natalie is a REALTOR, not a lender. You are free to work with whatever lender or vendor you choose. Paid placements are labeled Sponsored.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 pt-10">
        <div className="mx-auto max-w-6xl">
          <FeaturedLenderCallout />
        </div>
      </section>

      <div>
        {/* Vendor Cards Grid */}
        <section className="px-4 py-20 sm:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="mb-16">
              <h2 className="text-2xl sm:text-3xl font-normal text-blue mb-2">Featured Vendors</h2>
              <div className="h-px w-20 bg-slate/55"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
              {vendors.map((vendor) => (
                <div
                  key={vendor.vendor}
                  className="overflow-hidden rounded-none transition-colors duration-200 bg-white border border-gray-light hover:border-blue group"
                >
                  {/* Category Header */}
                  <div className="border-b border-gray-light bg-beige px-4 py-3 sm:px-6">
                    <p className="m-0 text-[0.6875rem] font-medium tracking-[0.18em] uppercase text-slate">{vendor.category}</p>
                  </div>

                  {/* Card Content */}
                  <div className="p-4 sm:p-6 md:p-8">
                    <h3 className="font-serif text-2xl font-normal text-blue mb-2 transition-colors">
                      {vendor.vendor}
                    </h3>
                    <p className="text-gray-dark mb-6 text-sm">{vendor.contact}</p>

                    {/* Website Button */}
                    {vendor.website ? (
                      <a
                        href={`https://${vendor.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-center inline-flex items-center justify-center px-6 py-3.5 min-h-12 text-[0.75rem] font-medium uppercase tracking-[0.14em] rounded-none bg-blue text-cream border border-blue transition-colors hover:bg-blue-hover hover:text-cream"
                      >
                        Visit Website →
                      </a>
                    ) : (
                      <button
                        disabled
                        className="w-full px-6 py-3 min-h-12 text-[0.75rem] font-medium uppercase tracking-[0.14em] bg-transparent text-slate border border-gray-medium rounded-none cursor-not-allowed"
                      >
                        Contact for Info
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* More Vendors CTA */}
        <section className="border-y border-gray-light px-4 py-16 sm:py-20 md:py-24 bg-beige">
          <div className="mx-auto max-w-4xl">
            <div className="text-center space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-blue mb-3 sm:mb-4">
                  Looking for More Vendors?
                </h2>
                <p className="text-base sm:text-lg text-gray-dark leading-relaxed px-2">
                  Browse our complete directory of investor-friendly service providers with detailed information and reviews
                </p>
              </div>
              <a
                href="https://docs.google.com/spreadsheets/d/1IB5gUZedMSpQXZAzZ5vXkkC5SDU2y2Pm8VAD5wHJmG8/edit?gid=1504742877#gid=1504742877"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center inline-flex items-center justify-center px-6 py-3.5 min-h-12 text-[0.75rem] font-medium uppercase tracking-[0.14em] rounded-none bg-blue text-cream border border-blue transition-colors hover:bg-blue-hover hover:text-cream"
              >
                View Complete Directory (Google Sheet) →
              </a>
            </div>
          </div>
        </section>

        {/* Interested in Becoming a Vendor */}
        <section className="px-4 py-16 sm:py-20 md:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="text-center space-y-6 sm:space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-blue mb-3 sm:mb-4">
                  Interested in Becoming a Vendor?
                </h2>
                <p className="text-base sm:text-lg text-gray-dark leading-relaxed px-2">
                  List your business on the vendor directory, on DSCR and investor pages, or at a meetup. Natalie will tell you what is open.
                </p>
              </div>
              <a
                href="/vendor-sponsorship/advertise-to-investors"
                className="w-full sm:w-auto text-center inline-flex items-center justify-center px-6 py-3.5 min-h-12 text-[0.75rem] font-medium uppercase tracking-[0.14em] rounded-none bg-blue text-cream border border-blue transition-colors hover:bg-blue-hover hover:text-cream"
              >
                Advertise to investors
              </a>
              <p className="text-sm text-gray-dark mb-0">
                <Link href="/vendor-sponsorship" className="underline underline-offset-2">
                  See published sponsorship packages
                </Link>
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
