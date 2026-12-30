import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbBar } from "@/components/layout/BreadcrumbBar";
import { Hero } from "@/components/sections/Hero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { SearchBar } from "@/components/forms/SearchBar";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Free Real Estate Resources",
  description: "Free guides, calculators, downloads, checklists, and templates for buyers, sellers, investors, and realtors.",
  path: "/resources",
});

const categories = [
  { label: "Free Guides", href: "/resources/guides", icon: "📘" },
  { label: "Calculators", href: "/resources/calculators", icon: "🧮" },
  { label: "Downloads", href: "/resources/downloads", icon: "⬇️" },
  { label: "Checklists", href: "/resources/checklists", icon: "✅" },
  { label: "Templates", href: "/resources/templates", icon: "📝" },
];

export default function ResourcesPage() {
  return (
    <>
      <BreadcrumbBar items={[{ name: "Resources", path: "/resources" }]} />
      <Hero title="Resources" subheading="Free guides, calculators, downloads, checklists, and templates" align="left" />

      <Section>
        <Container>
          <div className="mb-2xl">
            <SearchBar placeholder="Search resources..." />
          </div>

          <div className="grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-lg">
            {categories.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="border border-gray-light border-t-2 border-t-blue bg-white p-lg text-center transition-colors hover:border-blue group"
              >
                <div className="text-3xl mb-md">{category.icon}</div>
                <h4 className="font-serif font-normal text-blue mb-0">{category.label}</h4>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
