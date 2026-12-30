import { type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Editorial";
import { cn } from "@/lib/utils/cn";

type HeroProps = {
  title: string;
  subheading?: ReactNode;
  /** Small uppercase label above the headline (e.g. a role/positioning line). Centered heroes only. */
  eyebrow?: string;
  children?: ReactNode;
  /** "centered" matches the legacy homepage hero; "left" matches inner academy-page heroes. */
  align?: "centered" | "left";
  /**
   * Reserved for the homepage showcase. The homepage now uses HomeHero, so this
   * flag is kept only so existing callers keep compiling.
   */
  cinematic?: boolean;
};

/**
 * Inner-page header in the clean editorial style: cream ground, hairline
 * eyebrow, light Newsreader headline, and a hairline rule underneath.
 * Buttons and links passed as children should use the on-light tones.
 */
export function Hero({ title, subheading, eyebrow, children, align = "centered" }: HeroProps) {
  const centered = align === "centered";

  return (
    <section className="border-b border-gray-light bg-cream pt-16 pb-12 max-md:pt-12 max-md:pb-9">
      <Container>
        <div className={cn(centered ? "mx-auto max-w-4xl text-center" : "max-w-[54rem]")}>
          {eyebrow && (
            <Eyebrow centered={centered} className="mb-5">
              {eyebrow}
            </Eyebrow>
          )}

          <h1 className="mb-5 font-serif font-normal text-blue text-[clamp(2.25rem,1.5rem+2.5vw,3.5rem)] leading-[1.1] tracking-[-0.02em]">
            {title}
          </h1>

          {subheading && (
            <p
              className={cn(
                "text-pretty text-lg font-normal leading-relaxed text-gray-dark max-md:text-base",
                centered ? "mx-auto max-w-[42rem]" : "max-w-[42rem]",
                children ? "mb-8" : "mb-0",
              )}
            >
              {subheading}
            </p>
          )}

          {children && (
            <div
              className={cn(
                "flex flex-wrap items-center gap-md max-md:flex-col max-md:items-stretch",
                centered ? "justify-center" : "justify-start",
              )}
            >
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
