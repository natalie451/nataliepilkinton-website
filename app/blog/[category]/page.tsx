import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { categoryLabels, blogCategories, type BlogCategory } from "@/lib/content/blog";
import { buildMetadata } from "@/lib/seo/metadata";
import { getArticles } from "@/lib/sanity/client";
import { mergeWithFilePosts, type ArticleListItem } from "@/lib/content/blogFiles";

export async function generateStaticParams() {
  return blogCategories.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const label = categoryLabels[category as BlogCategory] || "Articles";
  return buildMetadata({
    title: `${label} in Spring, TX`,
    description: `${label} articles from Natalie Pilkinton, a Spring, TX REALTOR with HomeRock Realty serving Greater Houston.`,
    path: `/blog/${category}`,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const articles = await getArticles();
  const typedArticles = mergeWithFilePosts(articles);
  const categoryArticles = typedArticles?.filter((article: ArticleListItem) => article.category === category) || [];

  return (
    <>
      <BreadcrumbBar
        items={[
          { name: "Blog", path: "/blog" },
          { name: categoryLabels[category as BlogCategory] || "Articles", path: `/blog/${category}` },
        ]}
      />
      <Hero
        title={categoryLabels[category as BlogCategory] || "Articles"}
        subheading={`Explore our ${categoryLabels[category as BlogCategory]?.toLowerCase()} guides and resources`}
        align="left"
      />
      <Section>
        <Container>
          <div className="mb-2xl">
            <Link
              href="/blog"
              className="text-navy hover:underline text-sm font-semibold"
            >
              ← Back to All Articles
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
            {categoryArticles.map((article: ArticleListItem) => (
              <Link
                key={article._id}
                href={`/blog/${article.category}/${article.slug.current}`}
                className="group border border-gray-light border-t-2 border-t-blue bg-white p-lg hover:border-blue transition-colors"
              >
                <div className="mb-sm">
                  <span className="text-[0.6875rem] font-medium tracking-[0.18em] text-slate uppercase">
                    {categoryLabels[article.category as keyof typeof categoryLabels]}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-normal leading-snug mb-sm text-blue transition-colors">
                  {article.title}
                </h2>
                <p className="text-sm text-gray-dark mb-md">{article.excerpt}</p>
                <div className="flex justify-between items-center text-xs text-slate">
                  <span>{article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : null}</span>
                  <span>{article.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}