import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow, TextActionLink } from "@/components/ui/Editorial";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { EndCta } from "@/components/cta/EndCta";
import { MarkdownBody } from "@/components/blog/MarkdownBody";
import { categoryLabels } from "@/lib/content/blog";
import { getAllBlogFilePosts, getBlogFilePost, bodyToMarkdown } from "@/lib/content/blogFiles";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleSchema, jsonLdScriptProps } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/data/navigation";

type Params = Promise<{ category: string; slug: string }>;

export function generateStaticParams() {
  return getAllBlogFilePosts().map((post) => ({ category: post.category, slug: post.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category, slug } = await params;
  const post = getBlogFilePost(slug);

  if (!post || post.category !== category) {
    return buildMetadata({ title: "Article Not Found", description: "This article could not be found.", path: "/blog" });
  }

  return buildMetadata({
    title: post.seoTitle ?? post.title,
    absoluteTitle: Boolean(post.seoTitle),
    description: post.excerpt,
    path: `/blog/${post.category}/${post.slug}`,
    image: post.image,
  });
}

function formatDate(iso?: string) {
  if (!iso) return null;
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default async function ArticlePage({ params }: { params: Params }) {
  const { category, slug } = await params;
  const post = getBlogFilePost(slug);
  if (!post || post.category !== category) notFound();

  const label = categoryLabels[post.category as keyof typeof categoryLabels] ?? "Articles";
  const path = `/blog/${post.category}/${post.slug}`;
  const published = formatDate(post.date);

  return (
    <>
      {post.date && (
        <script
          {...jsonLdScriptProps(
            articleSchema({
              headline: post.title,
              description: post.excerpt,
              path,
              datePublished: post.date,
              image: post.image,
            }),
          )}
        />
      )}

      <BreadcrumbBar
        items={[
          { name: "Blog", path: "/blog" },
          { name: label, path: `/blog/${post.category}` },
          { name: post.title, path },
        ]}
      />

      {/* Editorial Article Header */}
      <header className="bg-cream pt-16 pb-10 max-md:pt-12 max-md:pb-8 border-b border-gray-light">
        <Container>
          <div className="max-w-[52rem]">
            <Eyebrow className="mb-5">{label}</Eyebrow>
            <h1 className="mb-6 font-serif font-normal text-blue text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate">
              <span>
                By{" "}
                <Link href="/about" className="font-medium text-blue underline underline-offset-4 hover:text-blue-hover">
                  Natalie Pilkinton
                </Link>
                , REALTOR® &amp; Real Estate Investor
              </span>
              {published && (
                <time dateTime={post.date} className="before:content-['·'] before:mr-5 before:text-gray-medium">
                  {published}
                </time>
              )}
              <span className="before:content-['·'] before:mr-5 before:text-gray-medium">
                {post.readTime} min read
              </span>
            </div>
          </div>
        </Container>
      </header>

      {post.image && (
        <div className="bg-beige py-10 border-b border-gray-light">
          <Container>
            <div className="max-w-[56rem]">
              <Image
                src={post.image}
                alt={post.title}
                width={post.imageWidth ?? 1200}
                height={post.imageHeight ?? 630}
                priority
                sizes="(min-width: 1024px) 56rem, 100vw"
                className="w-full h-auto"
              />
            </div>
          </Container>
        </div>
      )}

      <Section tone="default">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-8 max-w-[46rem]">
              <article className="mb-14">
                {post.excerpt && (
                  <p className="font-serif text-[1.35rem] italic leading-[1.55] text-blue border-l-2 border-blue pl-6 mb-10">
                    {post.excerpt}
                  </p>
                )}
                <MarkdownBody markdown={bodyToMarkdown(post.body)} />
              </article>

              <div className="pt-8 border-t border-gray-light">
                <TextActionLink href={`/blog/${post.category}`} arrow="none">
                  ← Back to {label}
                </TextActionLink>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="bg-beige border border-gray-light p-8 lg:sticky lg:top-24">
                <Eyebrow className="mb-5">About the Author</Eyebrow>
                <div className="w-28 bg-white mb-5">
                  <Image
                    src={siteConfig.headshotUrl}
                    alt="Natalie Pilkinton"
                    width={224}
                    height={224}
                    className="w-28 h-28 object-cover"
                  />
                </div>
                <h3 className="mt-0 mb-1 text-2xl text-blue">
                  <Link href="/about" className="hover:underline underline-offset-4">
                    Natalie Pilkinton
                  </Link>
                </h3>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate mb-4">
                  REALTOR® · Investor · Educator
                </p>
                <p className="text-sm text-gray-dark leading-relaxed mb-6">
                  20+ years helping buyers, sellers and investors from Spring across Greater Houston, especially north
                  of I-10 up to Huntsville, with {siteConfig.brand}.
                </p>
                <Button href="/booking" variant="primary" size="small" className="w-full mb-4">
                  Book a Call
                </Button>
                <p className="m-0 text-sm text-gray-dark">
                  Natalie:{" "}
                  <a href={siteConfig.phoneHref} className="font-medium text-blue underline underline-offset-4">
                    {siteConfig.phone}
                  </a>
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <EndCta audience="general" label="Book a Call" />
    </>
  );
}
