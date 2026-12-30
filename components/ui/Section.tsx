import { type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Tone = "default" | "beige" | "light" | "accent" | "hero";

const toneClasses: Record<Tone, string> = {
  default: "bg-cream",
  beige: "bg-beige",
  light: "bg-white",
  accent: "bg-blue text-cream [&_h2]:text-cream [&_h3]:text-cream [&_p]:text-cream/90",
  hero: "bg-blue text-cream pt-[calc(var(--spacing-3xl)*1.35)] pb-[calc(var(--spacing-3xl)*1.35)] [&_h1]:text-cream [&_h2]:text-cream [&_p]:text-cream/90",
};

type SectionProps = {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
};

export function Section({ children, tone = "default", className, id }: SectionProps) {
  return (
    <section id={id} className={cn("py-3xl", toneClasses[tone], className)}>
      {children}
    </section>
  );
}
