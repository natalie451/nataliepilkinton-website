import { CTA } from "@/components/sections/CTA";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/data/navigation";
import { bookingTestimonials } from "@/lib/data/testimonials";

export type EndCtaAudience = "buyer" | "seller" | "investor" | "join" | "general";

const review = bookingTestimonials.find((item) => item.author === "Eric Adams");

const copy: Record<
  EndCtaAudience,
  { title: string; description: string; label: string; href: string; external?: boolean }
> = {
  buyer: {
    title: "Ready to talk about buying?",
    description: "Book a Call with Natalie. She works with buyers in Spring and Greater Houston.",
    label: "Book a Call",
    href: siteConfig.bookingUrl,
    external: true,
  },
  seller: {
    title: "What's my home worth?",
    description: "Natalie prepares a custom home value from recent HAR comps. It is not an automated estimate.",
    label: "Get your home value",
    href: "/sellers/home-value",
  },
  investor: {
    title: "Talk with Natalie about a deal",
    description:
      "Book a Call if you want to fund a real estate deal or partner on one. This is not an offer or a guarantee.",
    label: "Book a Call",
    href: siteConfig.bookingUrl,
    external: true,
  },
  join: {
    title: "Talk with Natalie about joining",
    description: "Tell Natalie you are interested in the team. You can also call or text.",
    label: "Join my team",
    href: "/join-my-team#join-interest",
  },
  general: {
    title: "Talk with Natalie",
    description: "Book a Call. She works with buyers, sellers, and investors in Spring and Greater Houston.",
    label: "Book a Call",
    href: siteConfig.bookingUrl,
    external: true,
  },
};

/** One primary action at the end of a page, plus a call or text link. */
export function EndCta({
  audience,
  title,
  description,
  label,
}: {
  audience: EndCtaAudience;
  title?: string;
  description?: string;
  label?: string;
}) {
  const primary = copy[audience];
  const heading = title ?? primary.title;
  const text = description ?? primary.description;
  const buttonLabel = label ?? primary.label;

  return (
    <CTA title={heading} description={text}>
      {review ? (
        <figure className="w-full max-w-[38rem] border-y border-cream/20 py-5 m-0 text-center">
          <blockquote className="font-serif text-cream/95 text-lg italic leading-relaxed m-0">
            &ldquo;{review.text}&rdquo;
          </blockquote>
          <figcaption className="text-xs uppercase tracking-[0.14em] text-cream/75 mt-3 mb-0">
            {review.author} · Google review
          </figcaption>
        </figure>
      ) : (
        <a
          href={siteConfig.googleReviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-cream underline underline-offset-4"
        >
          Read my Google reviews
        </a>
      )}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button href={primary.href} external={primary.external} variant="on-blue">
          {buttonLabel}
        </Button>
      </div>
      <p className="text-cream/85 text-sm mb-0">
        Natalie:{" "}
        <a href={siteConfig.phoneHref} className="font-medium text-cream underline underline-offset-4 hover:text-white">
          Call
        </a>
        {" or "}
        <a href={siteConfig.smsHref} className="font-medium text-cream underline underline-offset-4 hover:text-white">
          text
        </a>{" "}
        <a href={siteConfig.phoneHref} className="font-medium text-cream underline underline-offset-4 hover:text-white">
          {siteConfig.phone}
        </a>
      </p>
    </CTA>
  );
}
