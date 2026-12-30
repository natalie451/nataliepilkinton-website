import Link from "next/link";
import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "secondary" | "outline" | "outline-light" | "on-blue" | "ghost-on-dark";
type Size = "small" | "base" | "large";

export const buttonVariantClasses: Record<Variant, string> = {
  primary: "bg-blue text-cream border border-blue hover:bg-blue-hover hover:border-blue-hover",
  secondary: "bg-transparent text-blue border border-blue hover:bg-blue hover:text-cream",
  outline: "bg-transparent text-blue border border-blue hover:bg-blue hover:text-cream",
  "outline-light": "bg-cream text-blue border border-cream hover:bg-white hover:border-white",
  "on-blue": "bg-cream text-blue border border-cream hover:bg-white hover:border-white",
  "ghost-on-dark": "bg-transparent text-cream border border-cream/70 hover:bg-cream hover:text-blue hover:border-cream",
};

export const buttonSizeClasses: Record<Size, string> = {
  small: "px-5 py-2.5 text-[0.75rem] uppercase tracking-[0.14em] min-h-11",
  base: "px-6 py-3.5 text-[0.75rem] uppercase tracking-[0.14em] min-h-12",
  large: "px-7 py-4 text-[0.8125rem] uppercase tracking-[0.14em] min-h-13",
};

export const buttonBaseClasses =
  "inline-flex items-center justify-center gap-xs rounded-none font-medium text-center " +
  "transition-colors duration-200 ease-out cursor-pointer";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button({ variant = "primary", size = "base", className, ...props }: ButtonProps) {
  const classes = cn(buttonBaseClasses, buttonVariantClasses[variant], buttonSizeClasses[size], className);

  if ("href" in props && props.href) {
    const { href, external, children, ...rest } = props;
    const nativeProtocol = /^(tel:|sms:|mailto:)/.test(href);
    if (external || nativeProtocol) {
      return (
        <a
          href={href}
          {...rest}
          {...(external && !nativeProtocol ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} {...rest} className={classes}>
        {children}
      </Link>
    );
  }

  const { children, ...rest } = props as Omit<ButtonAsButton, keyof CommonProps>;
  return (
    <button {...rest} className={classes}>
      {children}
    </button>
  );
}
