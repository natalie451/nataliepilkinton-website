import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SearchBar } from "@/components/forms/SearchBar";
import { categoryLabels, blogCategories } from "@/lib/content/blog";
import { buildMetadata } from "@/lib/seo/metadata";
import { getArticles } from "@/lib/sanity/client";
import { mergeWithFilePosts, type ArticleListItem } from "@/lib/content/blogFiles";

export const revalidate = 0;

export const metadata: Metadata = buildMetadata({
  title: "Spring TX Real Estate Blog",
  description: "Real estate education articles for Texas home buyers, sellers, investors, and realtors.",
  path: "/blog",
});

export default async function BlogPage() {
  const articles = await getArticles();
  const typedArticles = mergeWithFilePosts(articles);
  const [featured, ...rest] = typedArticles;

  return (
    <>
      <BreadcrumbBar items={[{ name: "Blog", path: "/blog" }]} />
      <div className="w-full border-b border-gray-light bg-cream pt-16 pb-12 max-md:pt-12 max-md:pb-9">
        <Container>
          <div className="text-left max-w-[48rem]">
            <h1 className="text-balance font-serif font-normal text-blue text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em] mb-5">
              Natalie&apos;s Real Estate Insights
            </h1>
            <p
              className="text-sm md:text-base font-medium uppercase tracking-[0.16em] text-slate"
              style={{ display: "block", whiteSpace: "normal", width: "100%" }}
            >
              Real Estate • Market Trends • Home Buying • Selling • Investing
            </p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="mb-2xl max-w-[36rem]">
            <SearchBar placeholder="Search articles..." />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3xl">
            {/* Main column */}
            <div className="lg:col-span-3">
              {/* Featured article */}
              {featured && (
                <Link
                  href={`/blog/${featured.category}/${featured.slug.current}`}
                  className="group block mb-3xl border border-gray-light border-t-2 border-t-blue bg-beige"
                >
                  <div className="p-xl md:p-2xl">
                    <span className="inline-block mb-md text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate">
                      {categoryLabels[featured.category as keyof typeof categoryLabels]}
                    </span>
                    <h2 className="font-serif font-normal text-blue text-3xl md:text-4xl leading-tight mb-md group-hover:underline underline-offset-4">
                      {featured.title}
                    </h2>
                    <p className="text-gray-dark text-base leading-relaxed mb-lg">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-lg text-xs mb-lg text-slate">
                      <span>{featured.publishedAt ? new Date(featured.publishedAt).toLocaleDateString() : null}</span>
                      <span>{featured.readTime}</span>
                    </div>
                    <span className="inline-flex items-center border-b border-slate/45 pb-1 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-blue">
                      Read Article →
                    </span>
                  </div>
                </Link>
              )}

              {/* Article list — minimal, divided rows */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-2xl">
                {rest.map((article: ArticleListItem) => (
                  <Link
                    key={article._id}
                    href={`/blog/${article.category}/${article.slug.current}`}
                    className="group block py-lg border-b border-gray-light"
                  >
                    <span className="block text-[0.6875rem] font-medium uppercase tracking-[0.18em] mb-xs text-slate">
                      {categoryLabels[article.category as keyof typeof categoryLabels]}
                    </span>
                    <h3 className="font-serif text-xl font-normal leading-snug mb-xs text-blue group-hover:underline underline-offset-4" style={{ display: "block" }}>
                      {article.title}
                    </h3>
                    <p className="text-xs text-gray-dark mb-sm">
                      {article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : null} · {article.readTime}
                    </p>
                    <p
                      className="text-sm text-gray-dark leading-relaxed"
                      style={{ display: "block", whiteSpace: "normal", maxWidth: "100%" }}
                    >
                      {article.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="mb-2xl">
                <h3 className="font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-slate mb-md pb-sm border-b border-gray-light">
                  Browse by Topic
                </h3>
                <ul className="flex flex-col gap-sm">
                  {blogCategories.map((category) => (
                    <li key={category}>
                      <Link
                        href={`/blog/${category}`}
                        className="text-sm font-semibold text-ink hover:text-blue transition-colors"
                      >
                        {categoryLabels[category]}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-gray-light bg-beige p-lg sticky top-lg">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 mb-md flex items-center justify-center font-serif text-3xl font-normal bg-blue text-cream">
                    NP
                  </div>
                  <h3 className="text-xl font-normal mb-sm text-blue">Natalie Pilkinton</h3>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate mb-md">REALTOR®</p>
                  <p className="text-xs text-gray-dark mb-lg leading-relaxed">
                    Helping buyers, sellers, and investors across Greater Houston, especially north of I-10 up to Huntsville.
                  </p>
                  <Link href="/booking" className="w-full inline-flex min-h-11 items-center justify-center px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-center bg-blue text-cream border border-blue hover:bg-blue-hover hover:text-cream">
                    Book a time
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}