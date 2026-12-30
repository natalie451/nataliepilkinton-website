import { type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type CardProps = {
  children: ReactNode;
  featured?: boolean;
  className?: string;
};

// One hover treatment (lift, shadow, and blue border) shared by every card.
// variant in the site (Resource/Video/Webinar/plain), so no card ever feels
// like it belongs to a different component library.
export function Card({ children, featured, className }: CardProps) {
  return (
    <div
      className={cn(
        "h-full flex flex-col bg-white border border-gray-light rounded-none p-lg",
        "transition-colors duration-200 ease-out",
        "hover:border-blue",
        featured && "border-t-2 border-t-blue",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardCategory({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("text-[0.6875rem] uppercase tracking-[0.18em] text-slate font-medium mb-sm", className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h3 className={cn("font-serif text-2xl font-normal leading-snug text-blue mb-sm mt-0", className)}>{children}</h3>
  );
}

export function CardDescription({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-sm leading-relaxed text-gray-dark mb-md flex-1", className)}>{children}</p>
  );
}
