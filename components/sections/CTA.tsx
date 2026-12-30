import { type ReactNode } from "react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";

type CTAProps = {
  title: string;
  description?: ReactNode;
  children: ReactNode;
};

/** The recurring navy CTA band used at the bottom of pages. */
export function CTA({ title, description, children }: CTAProps) {
  return (
    <Section tone="accent" className="border-b border-white/15">
      <Container>
        <div className="text-center max-w-[46rem] mx-auto flex flex-col items-center gap-6">
          <h2 className="text-cream mb-0 font-normal">{title}</h2>
          {description && <p className="text-cream/85 text-lg mb-0 max-w-[38rem]">{description}</p>}
          <div className="flex w-full flex-col items-center gap-5">{children}</div>
        </div>
      </Container>
    </Section>
  );
}
