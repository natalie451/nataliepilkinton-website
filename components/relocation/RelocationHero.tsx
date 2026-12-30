import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Editorial";
import type { RelocationPhoto } from "@/lib/content/relocation";

export function RelocationHero({
  eyebrow,
  title,
  subheading,
  photo,
  children,
}: {
  eyebrow: string;
  title: string;
  subheading: string;
  photo?: RelocationPhoto;
  children?: ReactNode;
}) {
  if (!photo) {
    return (
      <section className="border-b border-gray-light bg-cream pt-16 pb-12 max-md:pt-12 max-md:pb-9">
        <Container>
          <div className="max-w-[54rem]">
          <Eyebrow className="mb-5">{eyebrow}</Eyebrow>
          <h1 className="mb-5 font-serif font-normal text-blue text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">{title}</h1>
          <p className="mb-8 max-w-[42rem] text-lg leading-relaxed text-gray-dark max-md:text-base">{subheading}</p>
          {children}
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section className="relative isolate flex min-h-[70vh] max-md:min-h-0 items-end overflow-hidden bg-blue text-cream">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1a33] via-[#0a1a33]/75 to-[#0a1a33]/25" />
      <Container className="relative z-10 py-3xl max-md:py-xl max-md:pb-16">
        <Eyebrow tone="on-dark" className="mb-5">{eyebrow}</Eyebrow>
        <h1 className="mb-4 max-w-[16ch] font-serif font-normal text-cream text-[clamp(2.5rem,1.6rem+2.8vw,4.25rem)] leading-[1.06] max-md:text-4xl">{title}</h1>
        <p className="mb-8 max-w-[40rem] text-base leading-relaxed text-cream/90">{subheading}</p>
        {children}
        <p className="mt-md mb-0 text-xs text-cream">
          Photo:{" "}
          <a
            href={photo.creditUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cream underline underline-offset-2"
          >
            {photo.creditName}
          </a>
        </p>
      </Container>
    </section>
  );
}
