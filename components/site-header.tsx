import { Suspense } from "react";
import Link from "next/link";

import { SiteNav, SiteNavWithPathname } from "@/components/site-nav";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/55">
      <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span
            aria-hidden="true"
            className="orb-fallback size-5 rounded-full shadow-[0_0_14px_2px_var(--glow-violet)]"
          />
          {siteConfig.name}
        </Link>
        {/*
          Under Cache Components, usePathname suspends on routes whose params
          aren't known at build time (e.g. a future /work/[slug]). The fallback
          is the same nav without the current-page highlight, so the build
          never fails and the header is always in the static shell.
        */}
        <Suspense fallback={<SiteNav pathname={null} />}>
          <SiteNavWithPathname />
        </Suspense>
      </div>
    </header>
  );
}
