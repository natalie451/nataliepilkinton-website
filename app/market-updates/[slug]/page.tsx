import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { marketUpdates } from "@/lib/content/market-updates";
import { buildMetadata } from "@/lib/seo/metadata";
import {
  StatsGrid,
  Pullquote,
  NeighborhoodSpotlight,
  BuyerSellerCompare,
  Takeaways,
} from "@/components/blog/BlogBlocks";

export function generateStaticParams() {
  return marketUpdates.map((update) => ({ slug: update.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const update = marketUpdates.find((item) => item.slug === slug);
  if (!update) return buildMetadata({ title: "Market Update Not Found", description: "This market update could not be found.", path: "/market-updates" });
  return buildMetadata({ title: update.title, description: update.summary, path: `/market-updates/${update.slug}` });
}

export default async function MarketUpdatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const update = marketUpdates.find((item) => item.slug === slug);

  if (!update) notFound();

  const otherUpdates = marketUpdates.filter((item) => item.slug !== slug).slice(0, 3);

  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Market Updates", path: "/market-updates" },
          { name: update.title, path: `/market-updates/${update.slug}` },
        ]}
      />

      <div className="w-full border-b border-gray-light bg-cream pt-16 pb-12 max-md:pt-12 max-md:pb-9">
        <Container>
          <div className="relative z-10 max-w-[52rem]">
            <span className="mb-5 flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.2em] leading-none text-slate"><span aria-hidden className="inline-block h-px w-6 shrink-0 bg-slate/55" />
              Market Update
            </span>
            <h1 className="text-balance font-serif font-normal text-blue text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">
              {update.title}
            </h1>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3xl">
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-2xl pb-lg border-b border-gray-light">
                <div className="flex gap-lg text-sm text-slate">
                  <span>📅 {update.date}</span>
                  <span>⏱️ {update.readTime} read</span>
                </div>
              </div>

              <article className="mb-3xl">
                <p className="font-serif text-[1.35rem] italic leading-[1.55] text-blue border-l-2 border-blue pl-6 mb-2xl">
                  {update.summary}
                </p>

                <div className="space-y-lg">
                  {update.content.map((section, sectionIdx) => {
                    switch (section.type) {
                      case "stats":
                        return <StatsGrid key={sectionIdx} items={section.items} />;
                      case "pullquote":
                        return <Pullquote key={sectionIdx} quote={section.quote} />;
                      case "neighborhoods":
                        return <NeighborhoodSpotlight key={sectionIdx} items={section.items} />;
                      case "compare":
                        return <BuyerSellerCompare key={sectionIdx} columns={section.columns} />;
                      case "takeaways":
                        return <Takeaways key={sectionIdx} heading={section.heading} items={section.items} />;
                      default:
                        return (
                          <div key={sectionIdx}>
                            {section.heading && (
                              <h2 className="font-serif text-3xl font-normal leading-[1.2] mt-2xl mb-md text-blue">
                                {section.heading}
                              </h2>
                            )}
                            <div className="space-y-md">
                              {section.paragraphs.map((paragraph, paraIdx) => (
                                <p key={`${sectionIdx}-${paraIdx}`} className="text-base text-gray-dark leading-relaxed">
                                  {paragraph}
                                </p>
                              ))}
                            </div>
                          </div>
                        );
                    }
                  })}
                </div>
              </article>

              <div className="pt-2xl border-t border-gray-light">
                <Link
                  href="/market-updates"
                  className="inline-flex items-center gap-sm font-semibold text-blue transition-colors hover:underline"
                >
                  ← Back to Market Updates
                </Link>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="border border-gray-light bg-beige p-lg mb-2xl sticky top-lg">
                <div className="flex flex-col items-center text-center">
                  <div className="w-24 h-24 mb-md flex items-center justify-center font-serif text-4xl font-normal bg-blue text-cream">
                    NP
                  </div>
                  <p className="font-serif text-xl font-normal leading-snug mb-sm text-blue">Natalie Pilkinton</p>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate mb-md">REALTOR®</p>
                  <p className="text-xs text-gray-dark mb-lg leading-relaxed">
                    Helping buyers, sellers, and investors across Greater Houston, especially north of I-10 up to Huntsville.
                  </p>
                  <Link
                    href="/booking"
                    className="w-full inline-flex min-h-11 items-center justify-center px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-center bg-blue text-cream border border-blue hover:bg-blue-hover hover:text-cream"
                  >
                    Book a time
                  </Link>
                </div>
              </div>

              {otherUpdates.length > 0 && (
                <div className="border border-gray-light bg-white p-lg">
                  <h2 className="font-sans font-medium leading-snug mb-lg text-slate text-[0.6875rem] uppercase tracking-[0.18em]">More Market Updates</h2>
                  <div className="space-y-md">
                    {otherUpdates.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/market-updates/${item.slug}`}
                        className="block group pb-md border-b border-gray-light last:border-b-0"
                      >
                        <p className="font-serif font-normal text-lg leading-snug mb-xs text-blue group-hover:underline underline-offset-4 transition-colors line-clamp-2">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate">{item.date}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
