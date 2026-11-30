"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, XIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

function isCurrent(pathname: string | null, href: string): boolean {
  if (pathname === null) return false;
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * Main navigation: inline links from `md` up, a ☰ menu below it.
 *
 * `pathname` is null in the Suspense fallback (see site-header.tsx), which
 * renders the same markup without the "current page" highlight.
 */
export function SiteNav({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  // Close the menu when the page changes (covers back/forward too).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* Desktop */}
      <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
        <ul className="flex items-center gap-6 text-sm">
          {siteConfig.mainNav.map((item) => {
            const current = isCurrent(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={
                    current
                      ? "font-medium text-foreground"
                      : "text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href={siteConfig.bookCall.href}
          className={buttonVariants({ className: "btn-glow rounded-full px-4" })}
        >
          Book a call
        </Link>
      </nav>

      {/* Mobile */}
      <button
        type="button"
        className={buttonVariants({
          variant: "ghost",
          size: "icon-lg",
          className: "-mr-2 md:hidden",
        })}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
      </button>

      <nav
        id={menuId}
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b bg-background/95 shadow-lg backdrop-blur-xl md:hidden"
      >
        <ul className="mx-auto flex max-w-5xl flex-col px-4 py-2">
          {siteConfig.mainNav.map((item) => {
            const current = isCurrent(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-base ${
                    current ? "font-medium text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          <li className="pt-2 pb-3">
            <Link
              href={siteConfig.bookCall.href}
              onClick={() => setOpen(false)}
              className={buttonVariants({
                size: "lg",
                className: "btn-glow h-11 w-full rounded-full",
              })}
            >
              {siteConfig.bookCall.label}
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}

/** Reads the current URL. Kept as a small leaf so it can sit inside Suspense. */
export function SiteNavWithPathname() {
  return <SiteNav pathname={usePathname()} />;
}
