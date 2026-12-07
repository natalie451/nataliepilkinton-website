"use client";

import Link from "next/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { CallOrTextChoice } from "@/components/cta/CallOrTextChoice";
import { Button } from "@/components/ui/Button";
import { primaryNav, siteConfig, type NavChild, type NavItem } from "@/lib/data/navigation";
import { cn } from "@/lib/utils/cn";

type NavigationProps = {
  mobileOpen: boolean;
  openSubmenu: string | null;
  onToggleSubmenu: (href: string) => void;
  onNavigate: () => void;
};

function pathOnly(href: string) {
  return href.split("#")[0] || "/";
}

function hrefMatches(pathname: string, href: string) {
  if (href.includes("#")) return false;
  const path = pathOnly(href);
  if (path === "/") return pathname === "/";
  return pathname === path || pathname.startsWith(`${path}/`);
}

function matchScore(pathname: string, item: NavItem) {
  let score = hrefMatches(pathname, item.href) ? pathOnly(item.href).length : 0;
  for (const child of item.children ?? []) {
    if (!hrefMatches(pathname, child.href)) continue;
    score = Math.max(score, pathOnly(child.href).length);
  }
  return score;
}

function isActive(pathname: string, item: NavItem) {
  const score = matchScore(pathname, item);
  if (score === 0) return false;
  return primaryNav.every((other) => other === item || matchScore(pathname, other) <= score);
}

function ChildLink({
  child,
  showGroup,
  current,
  onNavigate,
}: {
  child: NavChild;
  showGroup: boolean;
  current: boolean;
  onNavigate: () => void;
}) {
  return (
    <Fragment>
      {showGroup ? (
        <li className="px-md pt-sm pb-xs text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-navy/70">
          {child.group}
        </li>
      ) : null}
      <li>
        <Link
          href={child.href}
          aria-current={current ? "page" : undefined}
          className={cn(
            "block whitespace-nowrap px-md py-sm text-sm transition-colors",
            current ? "text-blue font-semibold bg-cream" : "text-navy hover:text-blue hover:bg-cream",
          )}
          onClick={onNavigate}
        >
          {child.label}
        </Link>
      </li>
    </Fragment>
  );
}

export function Navigation({ mobileOpen, openSubmenu, onToggleSubmenu, onNavigate }: NavigationProps) {
  const pathname = usePathname();

  return (
    <ul
      id="primary-navigation"
      className={cn(
        "hidden lg:flex lg:flex-nowrap lg:items-center lg:gap-1 xl:gap-1.5 2xl:gap-3 list-none",
        mobileOpen &&
          "max-lg:flex max-lg:flex-col max-lg:fixed max-lg:top-[4.25rem] max-lg:left-0 max-lg:right-0 max-lg:bg-white max-lg:border-b max-lg:border-gray-light max-lg:px-lg max-lg:pt-lg max-lg:pb-md max-lg:gap-xs max-lg:z-[999] max-lg:shadow-brand-md max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:animate-[fade-in_0.15s_ease-out] max-md:bottom-[calc(9.5rem+env(safe-area-inset-bottom))] md:max-lg:bottom-24",
      )}
    >
      <li className="lg:hidden w-full pb-sm">
        <Button
          href={siteConfig.bookingUrl}
          external
          variant="primary"
          size="small"
          className="w-full"
          onClick={onNavigate}
        >
          Book a call
        </Button>
      </li>
      {primaryNav.map((item: NavItem) => {
        const active = isActive(pathname, item);
        const open = openSubmenu === item.href;

        return (
          <li
            key={item.href}
            className={cn(
              "relative group max-lg:w-full max-lg:border-b max-lg:border-gray-light max-lg:last:border-b-0",
              item.children && "lg:after:absolute lg:after:top-full lg:after:inset-x-0 lg:after:h-3 lg:after:content-['']",
            )}
          >
            {item.children ? (
              <>
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={open}
                  className={cn(
                    "flex w-full items-center justify-between gap-0.5 whitespace-nowrap text-xs xl:text-[0.8125rem] 2xl:text-sm font-medium py-md lg:py-1.5 transition-colors cursor-pointer bg-transparent border-0",
                    active ? "text-navy font-semibold" : "text-navy/90 hover:text-blue",
                  )}
                  onClick={() => onToggleSubmenu(item.href)}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={cn(
                      "text-xs transition-transform duration-200",
                      "lg:group-hover:rotate-180 lg:group-focus-within:rotate-180",
                      open && "rotate-180",
                    )}
                  >
                    ▾
                  </span>
                </button>
                <ul
                  className={cn(
                    "lg:absolute lg:top-full lg:mt-xs lg:min-w-[17rem] lg:max-h-[70vh] lg:overflow-y-auto lg:bg-white lg:border lg:border-gray-light lg:shadow-brand-lg lg:rounded-xs lg:py-sm",
                    item.alignMenu === "end" ? "lg:right-0 lg:left-auto" : "lg:left-0",
                    "lg:opacity-0 lg:invisible lg:-translate-y-1",
                    "lg:group-hover:opacity-100 lg:group-hover:visible lg:group-hover:translate-y-0",
                    "lg:group-focus-within:opacity-100 lg:group-focus-within:visible lg:group-focus-within:translate-y-0",
                    "lg:transition-all lg:duration-150 lg:ease-out",
                    "max-lg:pl-md max-lg:pb-sm list-none",
                    open ? "max-lg:block lg:opacity-100 lg:visible lg:translate-y-0" : "max-lg:hidden",
                  )}
                >
                  {!item.hideOverview && (
                    <li>
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        className="block whitespace-nowrap px-md py-sm text-sm text-navy hover:text-blue hover:bg-cream transition-colors font-semibold border-b border-gray-light mb-xs"
                        onClick={onNavigate}
                      >
                        {item.label} overview
                      </Link>
                    </li>
                  )}
                  {item.children.map((child, index) => (
                    <ChildLink
                      key={child.href}
                      child={child}
                      showGroup={Boolean(child.group) && child.group !== item.children?.[index - 1]?.group}
                      current={pathname === pathOnly(child.href) && !child.href.includes("#")}
                      onNavigate={onNavigate}
                    />
                  ))}
                </ul>
              </>
            ) : (
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block whitespace-nowrap text-xs xl:text-[0.8125rem] 2xl:text-sm font-medium py-md lg:py-1.5 transition-colors relative",
                  "after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-blue after:transition-[width] after:duration-200",
                  active ? "text-navy font-semibold after:w-full" : "text-navy/90 hover:text-blue after:w-0 hover:after:w-full",
                )}
                onClick={onNavigate}
              >
                {item.label}
              </Link>
            )}
          </li>
        );
      })}
      <li className="lg:hidden w-full pt-md">
        <CallOrTextChoice variant="primary" size="small" className="w-full" />
      </li>
    </ul>
  );
}
