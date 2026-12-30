import type { Testimonial as TestimonialType } from "@/lib/data/testimonials";
import { cn } from "@/lib/utils/cn";

export function Testimonial({ text, author, role, onWhite }: TestimonialType & { onWhite?: boolean }) {
  return (
    <figure
      className={cn(
        "m-0 flex flex-col justify-between border-t pt-6 pb-2",
        onWhite ? "border-blue/25 text-ink" : "border-cream/25 text-cream",
      )}
    >
      <blockquote
        className={cn(
          "m-0 font-serif text-[1.125rem] leading-[1.6] mb-6",
          onWhite ? "text-ink" : "text-cream",
        )}
      >
        &ldquo;{text}&rdquo;
      </blockquote>
      <figcaption className="flex flex-col gap-0.5">
        <span className={cn("text-sm font-medium", onWhite ? "text-blue" : "text-cream")}>{author}</span>
        <span className={cn("text-xs uppercase tracking-[0.12em]", onWhite ? "text-slate" : "text-cream/75")}>
          {role}
        </span>
      </figcaption>
    </figure>
  );
}

export function TestimonialGrid({ items, onWhite }: { items: TestimonialType[]; onWhite?: boolean }) {
  return (
    <div className="grid grid-cols-2 max-md:grid-cols-1 gap-x-12 gap-y-10">
      {items.map((item) => (
        <Testimonial key={item.author} {...item} onWhite={onWhite} />
      ))}
    </div>
  );
}
