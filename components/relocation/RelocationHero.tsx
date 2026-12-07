import Image from "next/image";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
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
      <section className="bg-blue py-3xl text-cream">
        <Container>
          <p className="mb-sm text-xs font-semibold uppercase tracking-[0.16em] text-cream">{eyebrow}</p>
          <h1 className="mb-sm max-w-[18ch] text-cream">{title}</h1>
          <p className="mb-lg max-w-[40rem] text-lg text-cream">{subheading}</p>
          {children}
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
        <p className="mb-sm text-xs font-semibold uppercase tracking-[0.16em] text-cream">{eyebrow}</p>
        <h1 className="mb-sm max-w-[16ch] text-cream max-md:text-4xl">{title}</h1>
        <p className="mb-lg max-w-[40rem] text-lg text-cream max-md:text-base">{subheading}</p>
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
