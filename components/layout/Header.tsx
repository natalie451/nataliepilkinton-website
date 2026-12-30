"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Navigation } from "@/components/layout/Navigation";
import { MobileMenuToggle } from "@/components/layout/MobileMenuToggle";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/data/navigation";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenSubmenu(null);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        closeAll();
      }
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 1024) closeAll();
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-[1000] border-b transition-[background-color,border-color] duration-200",
        scrolled ? "bg-cream/95 border-gray-light backdrop-blur-xs" : "bg-cream border-gray-light/80",
      )}
    >
      <nav
        ref={navRef}
        aria-label="Primary"
        className="max-w-[80rem] mx-auto px-lg py-4 flex justify-between items-center gap-md max-sm:px-sm"
      >
        <Link
          href="/"
          onClick={closeAll}
          className="shrink-0 flex flex-col py-0.5 text-left"
          aria-label="Natalie Pilkinton, HomeRock Realty home"
        >
          <span className="font-serif text-[1.45rem] font-normal tracking-[-0.015em] text-blue leading-none max-sm:text-[1.25rem]">
            Natalie Pilkinton
          </span>
          <span className="mt-1.5 text-[0.625rem] font-medium uppercase tracking-[0.22em] text-slate leading-none">
            HomeRock Realty
          </span>
        </Link>

        {mobileOpen ? (
          <div
            aria-hidden
            className="lg:hidden fixed top-[4.5rem] inset-x-0 z-[998] bg-cream max-md:bottom-[calc(3.5rem+env(safe-area-inset-bottom))] md:bottom-0"
          />
        ) : null}

        <Navigation
          mobileOpen={mobileOpen}
          openSubmenu={openSubmenu}
          onToggleSubmenu={(href) => setOpenSubmenu((cur) => (cur === href ? null : href))}
          onNavigate={closeAll}
        />

        <div className="flex items-center gap-3 shrink-0">
          <Button
            href={siteConfig.bookingUrl}
            external
            variant="primary"
            size="small"
            className="whitespace-nowrap px-6 py-2.5 max-sm:px-4"
          >
            Book a Call
          </Button>
          <MobileMenuToggle active={mobileOpen} onClick={() => setMobileOpen((open) => !open)} />
        </div>
      </nav>
    </header>
  );
}
