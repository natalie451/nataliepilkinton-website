import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Editorial";
import { VendorSponsorForm } from "@/components/investors/VendorSponsorForm";
import { siteConfig } from "@/lib/data/navigation";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema, jsonLdScriptProps } from "@/lib/seo/schema";

const title = "Advertise to Texas Investors: Vendor Sponsor Inquiry";
const description =
  "DSCR lenders, hard money, insurance, title, and contractors: advertise to North Houston and Texas investors. Apply for a vendor listing or sponsorship.";

const faqs = [
  {
    question: "Who is this sponsorship page for?",
    answer:
      "DSCR and investor lenders, hard money and private lenders, insurance brokers, title companies, contractors, property managers, CPAs, and other businesses that serve Texas real estate investors.",
  },
  {
    question: "Where can a sponsor show up?",
    answer:
      "Options include the website vendor directory, DSCR and investor pages, podcast or meetup events, and Natalie's investor list. What is open depends on the category. The form is how you ask.",
  },
  {
    question: "Does a sponsorship mean Natalie endorses my loans or rates?",
    answer:
      "No. Natalie Pilkinton is a REALTOR, not a lender. A paid placement is advertising and is labeled Sponsored. She does not quote rates, approve loans, or rank sponsors.",
  },
  {
    question: "Do I have to pick a package before I inquire?",
    answer:
      "No. Choose Tell me what's open if you want Natalie to say which listings, pages, or events are available. Current package descriptions are on the vendor sponsorship page.",
  },
  {
    question: "How do investors find the vendor list?",
    answer:
      "The public directory is at /investors/vendors. DSCR pages on this site point investors there and tell them they are free to work with any lender they choose.",
  },
];

export const metadata: Metadata = buildMetadata({
  title,
  absoluteTitle: true,
  description,
  path: "/vendor-sponsorship/advertise-to-investors",
});

const audiences = [
  "DSCR and investor lenders",
  "Hard money and private lenders",
  "Insurance brokers",
  "Title and closing companies",
  "Contractors and rehab crews",
  "Property managers, CPAs, and other investor pros",
];

export default function AdvertiseToInvestorsPage() {
  return (
    <>
      <script {...jsonLdScriptProps(faqSchema(faqs))} />
      <BreadcrumbBar
        items={[
          { name: "Vendor sponsorship", path: "/vendor-sponsorship" },
          { name: "Advertise to investors", path: "/vendor-sponsorship/advertise-to-investors" },
        ]}
      />
      <section className="border-b border-gray-light bg-cream">
        <Container className="grid items-start gap-xl py-xl lg:grid-cols-2">
          <div>
            <Eyebrow className="mb-5">Vendor sponsorship</Eyebrow>
            <h1 className="font-serif font-normal text-blue text-4xl sm:text-5xl leading-[1.1] tracking-[-0.02em]">Advertise to North Houston and Texas investors</h1>
            <p className="text-gray-dark text-lg">
              Tell Natalie if you want to reach investors who are already reading her DSCR and investing pages, coming to the meetup, or using the vendor directory.
            </p>
            <p className="text-gray-dark">
              This is for DSCR lenders, private and hard money lenders, insurance brokers, title companies, contractors, and other investor-friendly vendors.
            </p>
            <p className="text-sm text-gray-dark">
              Natalie is a REALTOR, not a lender. Advertising is not an endorsement of a rate, a loan program, or a result. Investors are told they may work with any lender they choose. Paid placements are labeled Sponsored.
            </p>
            <p className="text-blue mb-0">
              <a className="text-blue underline underline-offset-4" href={siteConfig.phoneHref}>
                Natalie · {siteConfig.phone}
              </a>
            </p>
          </div>
          <VendorSponsorForm />
        </Container>
      </section>

      <section className="bg-cream py-3xl">
        <Container className="max-w-[52rem]">
          <h2>Where a sponsor can show up</h2>
          <ul className="list-disc pl-xl space-y-xs">
            <li>
              The website{" "}
              <Link href="/investors/vendors" className="underline underline-offset-2">
                vendor directory
              </Link>
              .
            </li>
            <li>DSCR and other investor pages that send readers to that directory.</li>
            <li>Podcast mentions and meetup or event sponsorship, when a slot is open.</li>
            <li>Natalie&apos;s investor list, only in the way she actually uses a sponsor. She does not sell the list as a data dump.</li>
          </ul>
          <p>
            Package names and prices that are already published live on the{" "}
            <Link href="/vendor-sponsorship" className="underline underline-offset-2">
              vendor sponsorship page
            </Link>
            . If you are not sure which one fits, choose &quot;Tell me what&apos;s open&quot; on the form.
          </p>

          <h2>Who this is for</h2>
          <ul className="list-disc pl-xl space-y-xs">
            {audiences.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>What happens after you send the form</h2>
          <p>
            Natalie follows up about what is open in your category. She does not promise a start date, an audience size, or a number of leads. If your category already has the exclusive spots filled, she will say so.
          </p>
          <p>
            Investors who want to compare pros, including DSCR lenders, are sent to the{" "}
            <Link href="/investors/vendors" className="underline underline-offset-2">
              vendor list
            </Link>
            . That list tells them a paid placement is labeled Sponsored.
          </p>

          <h2>Frequently asked questions</h2>
          {faqs.map((faq) => (
            <div key={faq.question} className="border-b border-gray-light py-lg">
              <h3 className="text-lg mb-sm">{faq.question}</h3>
              <p className="mb-0">{faq.answer}</p>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
