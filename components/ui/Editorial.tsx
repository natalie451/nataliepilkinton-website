import Link from "next/link";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type EyebrowProps = {
  children: ReactNode;
  tone?: "default" | "on-dark";
  centered?: boolean;
  className?: string;
};

/** Small uppercase editorial label with a restrained slate or cream hairline. */
export function Eyebrow({ children, tone = "default", centered = false, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "mb-4 flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.2em] leading-none",
        centered && "justify-center",
        tone === "on-dark" ? "text-cream/80" : "text-slate",
        className,
      )}
    >
      {!centered && (
        <span
          aria-hidden
          className={cn("inline-block h-px w-6 shrink-0", tone === "on-dark" ? "bg-cream/55" : "bg-slate/55")}
        />
      )}
      <span>{children}</span>
    </p>
  );
}

type TextActionLinkProps = {
  href: string;
  children: ReactNode;
  arrow?: "up-right" | "right" | "down" | "none";
  tone?: "default" | "on-dark";
  external?: boolean;
  className?: string;
};

const arrowChar: Record<NonNullable<TextActionLinkProps["arrow"]>, string> = {
  "up-right": "↗",
  right: "→",
  down: "↓",
  none: "",
};

/** Restrained uppercase editorial text link with a thin bottom rule. */
export function TextActionLink({
  href,
  children,
  arrow = "up-right",
  tone = "default",
  external = false,
  className,
}: TextActionLinkProps) {
  const classes = cn(
    "inline-flex items-center gap-1.5 border-b pb-1 text-[0.75rem] font-medium uppercase tracking-[0.14em] transition-colors",
    tone === "on-dark"
      ? "border-cream/45 text-cream hover:border-cream hover:text-white"
      : "border-slate/45 text-blue hover:border-blue hover:text-blue-hover",
    className,
  );

  const symbol = arrowChar[arrow];

  if (external || /^(tel:|sms:|mailto:)/.test(href)) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span>{children}</span>
        {symbol ? <span aria-hidden className="text-[0.8em] leading-none">{symbol}</span> : null}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      <span>{children}</span>
      {symbol ? <span aria-hidden className="text-[0.8em] leading-none">{symbol}</span> : null}
    </Link>
  );
}
