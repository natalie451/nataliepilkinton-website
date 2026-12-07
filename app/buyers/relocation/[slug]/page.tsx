import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MovingToCity } from "@/components/relocation/MovingToCity";
import { getRelocationCity, relocationCities } from "@/lib/content/relocation";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = { slug: string };

export function generateStaticParams() {
  return relocationCities.map((city) => ({ slug: city.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const city = getRelocationCity(slug);
  if (!city) {
    return buildMetadata({
      title: "Moving to north Houston",
      description:
        "Relocation city pages from Natalie Pilkinton for Spring, The Woodlands, Conroe, and nearby north Houston. Call or text Natalie at (832) 981-5271.",
      path: "/buyers/relocation",
    });
  }

  return buildMetadata({
    title: city.metaTitle,
    description: city.metaDescription,
    path: city.path,
    image: city.photo?.src,
    imageAlt: city.photo?.alt,
  });
}

export default async function MovingToCityPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const city = getRelocationCity(slug);
  if (!city) notFound();
  return <MovingToCity city={city} />;
}
